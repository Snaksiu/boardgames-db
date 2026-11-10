Użycie indeksu tablicy zamiast unikalnego id jako klucza (key) w React jest błędem, ponieważ podczas operacji takich jak usuwanie, dodawanie czy sortowanie elementów, React traci powiązanie między węzłami DOM a stanem komponentów. Może to prowadzić do błędów renderowania, nieprawidłowego zachowania kontrolek oraz spadku wydajności przy ponownym uzgadnianiu (reconciliation) drzewa DOM.

# Dokumentacja Frontend (React)

## Zadanie 1 – Warstwa API
Utworzono plik `src/api.js` z funkcją pobierającą listę gier z endpointu Django. Adres jest pobierany dynamicznie przez `import.meta.env.VITE_API_URL`, a kod zawiera obowiązkowe sprawdzenie `response.ok`.

## Zadanie 2 – Podmiana źródła
Usunięto statyczny plik `data.js`. Komponent karty gry (`GameCard`) został zachowany i przyjmuje dane uniwersalne przez propsy.

## Zadanie 3 i 4 – Stany aplikacji (Ładowanie, Błąd, Pusta lista)
* **Ładowanie**: Wyświetla komunikat po polsku „Ładowanie gry i danych...”.
* **Błąd**: Obsłużony czytelnym komunikatem w języku polskim oraz przyciskiem ponowienia.
* **Pusta lista**: Wyświetla komunikat „Brak gier spełniających kryteria wyszukiwania.” w przypadku braku wyników w bazie lub filtrowania.

## Zadanie 5 – Przycisk ponowienia
Dodano funkcję `loadGames` wyodrębnioną poza `useEffect`, która pozwala na ponowne wysłanie zapytania do serwera bez konieczności odświeżania całej strony.

## Zadanie 6 i 7 – Filtrowanie i zapobieganie wyścigom
Zaimplementowano wyszukiwarkę tekstową oraz filtr kategorii pobieranych dynamicznie z bazy danych.

## Zadanie 8 – Szczegóły z serwera
Obsłużono widok szczegółów po kliknięciu w wybraną kartę gry z możliwością powrotu do listy.