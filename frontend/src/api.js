// Pobieramy adres API z zmiennych środowiskowych Vite (lub domyślny lokalny adres)
const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export async function fetchGames() {
  try {
    const response = await fetch(`${API_URL}/games/`);
    
    // Obowiązkowe sprawdzenie response.ok zgodnie z wytycznymi zadania
    if (!response.ok) {
      throw new Error(`Błąd serwera: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Nie udało się pobrać gier:", error);
    throw error;
  }
}