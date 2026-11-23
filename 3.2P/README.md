# SIT725 Task 3.2P – Bootstrapping an Express App (SecureCards)

An Express web app with a Materialize interface that shows the **OWASP Top 10 web
security risks** as cards. It follows the same architecture as the Week 3 practical
(Express server + Materialize UI + a GET REST endpoint used by the client) but with a
new domain, my own data, text and images.

## How to run

```bash
cd 3.2P
npm install
npm start
```

Open http://localhost:3000. The cards are loaded from http://localhost:3000/api/risks.

## API

| Method | URL | Returns |
|--------|-----|---------|
| GET | `/api/risks` | `{ statusCode: 200, data: [ ...10 risk cards... ], message: "Success" }` |

Each card has `code`, `title`, `image`, `link`, `description` and `example`.

## Structure

```
3.2P/
├── server.js          # Express server, card data and GET /api/risks
├── package.json
└── public/
    ├── index.html     # Materialize navbar, intro, card grid, modal form
    ├── css/style.css
    ├── js/scripts.js  # $.get('/api/risks') → builds the cards; modal form
    └── images/        # a01.svg … a10.svg (drawn for this project)
```
