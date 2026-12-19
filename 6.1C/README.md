# SIT725 Task 6.1C - Testing Your Code

Option A: builds on the Task 5.1P Books catalogue (MVC, in-memory data, no database needed)
and adds a calculation function, a new REST endpoint and a Mocha + Chai test suite.

## Run

```bash
cd 6.1C
npm install
npm test      # runs every *.test.js file in the test folder
npm start     # optional: http://localhost:3000
```

## What is tested

| Feature | File | Tests |
|---------|------|-------|
| Calculation function `calculateTotal(unitPrice, quantity, discountPercent)` | `utils/priceCalculator.js` | `test/priceCalculator.test.js` (9 tests) |
| REST API `GET /api/books`, `GET /api/books/:id`, `GET /api/books/:id/total?quantity=&discount=` | `routes`, `controllers`, `services` | `test/books.api.test.js` (8 tests) |

Each suite covers valid behaviour, invalid/error behaviour and edge cases
(100% discount, rounding to cents, default quantity, unknown book id).

## Tools

- **Mocha** - test runner (`describe` / `it`)
- **Chai** - assertions (`expect(...).to.equal(...)`)
- **Supertest** - sends real HTTP requests to the Express app without starting a server

`app.js` builds the app and `server.js` only starts it, so the tests can load the app directly.
