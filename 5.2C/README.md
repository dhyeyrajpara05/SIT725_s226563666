# SIT725 Task 5.2C – Books Catalogue (MVC + MongoDB)

Extends Task 5.1P: the same MVC layout, but the books are now stored in MongoDB.
The Book schema includes a `price` in AUD stored as **Decimal128**. There is no
hardcoded book data in the app – `seed.js` puts the five books into the database.

## Requirements

- Node.js and npm
- MongoDB running locally on `mongodb://127.0.0.1:27017` (database `booksDB`)

## Run

```bash
cd 5.2C
npm install
npm run seed    # adds the five books to booksDB
npm start
```

Open http://localhost:3000, click **Get all books**, then click a book to see its details.

## API

| Method | URL | Returns |
|--------|-----|---------|
| GET | `/api/books` | All books (from MongoDB) |
| GET | `/api/books/:id` | One book, e.g. `/api/books/b4` (404 if not found) |

## Structure

```
5.2C/
├── server.js                        # app setup + MongoDB connection (URI hardcoded)
├── seed.js                          # inserts the five books
├── models/book.model.js             # Book schema (price: Decimal128)
├── routes/books.routes.js           # URL → controller (no logic)
├── controllers/books.controller.js  # request/response handling
├── services/books.service.js        # database queries
└── public/index.html                # vanilla HTML/CSS/JS client
```
