import React, { useState, useEffect } from 'react';
import { GameCard } from './components/GameCard';

export default function App() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedGame, setSelectedGame] = useState(null);

  // Funkcja pobierająca dane z backendu (obsługa stanów + przycisk ponowienia)
  const loadGames = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://127.0.0.1:8000/api/games/');
      if (!response.ok) {
        throw new Error(`Błąd serwera: ${response.status}`);
      }
      const data = await response.json();
      setGames(data);
    } catch (err) {
      console.error("Błąd fetch:", err);
      setError("Nie udało się pobrać danych z serwera. Sprawdź, czy backend jest uruchomiony.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGames();
  }, []);

  // 1. Stan ładowania (po polsku)
  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Ładowanie gry i danych...</div>;
  }

  // 2. Stan błędu wraz z przyciskiem ponowienia (Zadanie 5)
  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
        <p>{error}</p>
        <button onClick={loadGames} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Spróbuj ponownie
        </button>
      </div>
    );
  }

  // Widok szczegółów gry (Zadanie 8)
  if (selectedGame) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>{selectedGame.title}</h2>
        <p><strong>Kategoria:</strong> {selectedGame.category}</p>
        <p><strong>Cena:</strong> {selectedGame.price.toFixed(2)} PLN</p>
        <p><strong>Data premiery:</strong> {selectedGame.release_date}</p>
        <p><strong>Liczba graczy:</strong> {selectedGame.players_count}</p>
        <button onClick={() => setSelectedGame(null)} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Powrót do listy
        </button>
      </div>
    );
  }

  // Wyliczenie unikalnych kategorii z pobranych danych z serwera
  const categories = [...new Set(games.map(g => g.category))];

  // Połączone filtrowanie (wyszukiwarka + kategoria)
  const filteredGames = games.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "" || game.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Główny widok listy z filtrami
  return (
    <div style={{ padding: '20px' }}>
      <h1>Katalog Gier Planszowych</h1>

      {/* Wyszukiwarka tekstowa */}
      <div style={{ marginBottom: '15px' }}>
        <input 
          type="text" 
          placeholder="Szukaj gry..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
          style={{ padding: '8px', marginRight: '10px', width: '200px' }}
        />

        {/* Filtr rozwijany kategorii */}
        <select 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="">Wszystkie kategorie</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* 3. Stan pustej listy (po polsku) */}
      {filteredGames.length === 0 && (
        <p style={{ color: 'red' }}>Brak gier spełniających kryteria wyszukiwania.</p>
      )}

      {/* Lista gier renderowana przez map() */}
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {filteredGames.map(game => (
          <GameCard 
            key={game.id} 
            game={game} 
            onSelect={setSelectedGame} 
          />
        ))}
      </div>
    </div>
  );
}
