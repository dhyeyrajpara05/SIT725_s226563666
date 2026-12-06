# SIT725 Task 5.1P – Books Catalogue (MVC)

A read-only Books API and a simple vanilla JS client, built with the MVC layout from the Week 5 prac.

## Run

```bash
cd 5.1P
npm install
npm start
```

Open http://localhost:3000

## API

| Method | URL | Returns |
|--------|-----|---------|
| GET | `/api/books` | All five books |
| GET | `/api/books/:id` | One book, e.g. `/api/books/b2` (404 if not found) |

## Structure

```
5.1P/
├── server.js                     # creates the app and mounts the routes
├── routes/books.routes.js        # URL → controller (no logic)
├── controllers/books.controller.js  # request/response handling
├── services/books.service.js     # in-memory books array + data functions
└── public/index.html             # fetches /api/books and lists title + author
```
