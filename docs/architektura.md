# Architektura systemu boardgames-db

```text
+-----------------------+       JSON / HTTP        +--------------------------+
|   Klient webowy       | <----------------------> |                          |
|   (React)             |                          |     Backend (Django)     |
+-----------------------+                          |                          |
                                                   |  - /api/games/           |
+-----------------------+       JSON / HTTP        |  - /api/games/?category= |
|   Klient mobilny      | <----------------------> |  - /api/games/{id}/      |
|   (Android / Java)    |                          +--------------------------+
+-----------------------+