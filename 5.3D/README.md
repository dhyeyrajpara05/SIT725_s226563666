# SIT725 Task 5.3D – Books Catalogue with Safe Writes (MVC + MongoDB)

Builds on 5.2C. Same MVC layout and same `booksDB` database, with:

- field-level validation rules in the Mongoose schema (`models/book.model.js`)
- safe-write endpoints: `POST /api/books` and `PUT /api/books/:id`
- unknown fields rejected, `id` immutable, precise HTTP status codes
- `GET /api/integrity-check42` → 204
- `developedBy: "s226563666"` in every JSON response, plus the banner on the page
- `validation-tests.js` (from the mandatory template) with 51 tests

## Run

```bash
cd 5.3D
npm install
npm run seed      # resets booksDB to the five sample books
npm start
```

In a second terminal (server must be running):

```bash
node validation-tests.js
```

## Endpoints

| Method | Path | Success | Errors |
|--------|------|---------|--------|
| GET | /api/books | 200 | 500 |
| GET | /api/books/:id | 200 | 404 |
| POST | /api/books | 201 + created book | 400 validation / unknown field, 409 duplicate id |
| PUT | /api/books/:id | 200 + updated book | 400 validation / unknown field / id in body, 404 not found |
| GET | /api/integrity-check42 | 204 | – |

## Validation rules

| Field | Rules |
|-------|-------|
| id | required, string, `b` + digits, max 20 chars, unique, immutable |
| title | required, string, 1–200 chars (trimmed) |
| author | required, string, 2–100 chars, letters / spaces / . ' - only |
| year | required, whole number, 1450 – current year |
| genre | required, one of the allowed genres |
| summary | required, string, 10–1000 chars (trimmed) |
| price | required, Decimal128, 0.01–1000.00 AUD, max 2 decimal places |
