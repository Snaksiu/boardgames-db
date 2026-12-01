## Zadanie 2 – model

| Odpowiedź JSON z endpointu | Kod klasy modelu (`BoardGame.java`) |
| --- | --- |
| ```json<br>{<br>  "id": 1,<br>  "title": "Catan",<br>  "category": "Strategiczna",<br>  "price": 149.99,<br>  "max_players": 4,<br>  "stock": 5<br>}<br>``` | ```java<br>package com.kavkovskyi.helloapp.model;<br><br>public class BoardGame {<br>    private final int id;<br>    private final String title;<br>    private final String category;<br>    private final double price;<br>    private final int max_players;<br>    private final int stock;<br><br>    public BoardGame(int id, String title, String category, double price, int max_players, int stock) {<br>        this.id = id;<br>        this.title = title;<br>        this.category = category;<br>        this.price = price;<br>        this.max_players = max_players;<br>        this.stock = stock;<br>    }<br><br>    public int getId() { return id; }<br>    public String getTitle() { return title; }<br>    public String getCategory() { return category; }<br>    public double getPrice() { return price; }<br>    public int getMax_players() { return max_players; }<br>    public int getStock() { return stock; }<br>}<br>``` |

Zadanie 5 – dlaczego findViewById jest w konstruktorze ViewHolder
Wywołanie findViewById przeszukuje drzewo widoków pliku XML, co jest operacją kosztowną. Umieszczenie go w konstruktorze ViewHolder sprawia, że referencje do TextView są wyszukiwane tylko raz podczas tworzenia wiersza, a przy przewijaniu listy w onBindViewHolder są już gotowe do natychmiastowego podstawienia danych

## Zadanie 10 – porównanie technologii

| Zadanie / problem | React | Android (Java + Views) |
| --- | --- | --- |
| **Wyświetlenie listy** | Dane z tablicy mapowane są na elementy JSX za pomocą metody `.map()`. | Lista renderowana jest przez `RecyclerView` połączony z adapterem i wzorcem `ViewHolder`. |
| **Reakcja na kliknięcie** | Zdarzenie przypisuje się bezpośrednio do elementu przez atrybut `onClick`. | Listener kliknięcia ustawia się na widoku wiersza wewnątrz `ViewHolder` i przekazuje przez interfejs. |
| **Przejście do szczegółów** | Wybór elementu zmienia stan widoku lub przekazuje obiekt/identyfikator w nawigacji. | Kliknięcie uruchamia nową `Activity` za pomocą `Intent` z przekazanym identyfikatorem przez `putExtra()`. |
| **Formatowanie liczb** | Wartości formatuje się bezpośrednio w wyrażeniach JavaScript wewnątrz JSX. | Liczby formatuje się w kodzie Javy (np. przez `String.format`) przed przypisaniem ich do `TextView`. |
| **Odświeżenie widoku po zmianie danych** | Aktualizacja stanu przez `useState` automatycznie przerenderowuje komponent. | Po zmianie listy w adapterze wywołuje się `notifyDataSetChanged()`, aby odświeżyć widoczne pozycje. |

## Zadanie 1 – połączenie
Użyłem adresu `http://10.0.2.2:8000/` (lub portu, na którym działa serwer), ponieważ na emulatorze Androida `127.0.0.1` / `localhost` oznacza sam emulator, a nie komputer hosta, na którym uruchomiony jest backend.

## Zadanie 3 – klient Retrofit
Obiekt Retrofit tworzymy raz w postaci singletonu, ponieważ jego budowanie inicjalizuje m.in. konfigurację konwerterów, fabryk wywołań i pulę połączeń sieciowych, co byłoby kosztowne i zbędne przy każdym zapytaniu. Wspólna instancja oszczędza pamięć oraz czas wykonania żądań i ułatwia centralne zarządzanie konfiguracją połączenia w całej aplikacji.

## Zadanie 6 – dowody działania
![Ładowanie](screenshots/ladowanie.png)
![Błąd przy wyłączonym backendzie](screenshots/blad.png)