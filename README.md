# Laboration 3 - NoSQL-databaser

Detta repository innehåller ett REST API byggt med Node.js, Express och MongoDB som en lokal databas via MongoDB Community Server. API:et hanterar arbetserfarenheter och stödjer full CRUD-funktionalitet så som Create, Read, Update, Delete.

## Funktion

API:et lagrar arbetserfarenheter med följande fält:

- company (företag)
- title (arbetstitel)
- location (plats)
- startYear (startår)
- endYear (slutår)

Data returneras i JSON-format.

---

## Installation & databas

### Krav
- Node.js
- MongoDB Community Server 
- MongoDB Compass 

### Installation

1. Klona repot
2. Kör:

npm install

3. Starta MongoDB lokalt (via MongoDB Community Server)
4. Starta servern:

node server.js

API:et kopplas automatiskt till:

mongodb://127.0.0.1:27017/workdb

---

## API-endpoints

| Metod | Endpoint          | Beskrivning |
|------|-------------------|-------------|
| GET  | /api/work         | Hämtar alla arbetserfarenheter |
| POST | /api/work         | Skapar ny arbetserfarenhet |
| PUT  | /api/work/:id     | Uppdaterar en arbetserfarenhet |
| DELETE | /api/work/:id   | Tar bort en arbetserfarenhet |

---

API:et har CORS aktiverat för att kunna anropas från en separat frontend-webbplats.

## Tekniker
Node.js
Express
MongoDB
Mongoose
CORS

---
