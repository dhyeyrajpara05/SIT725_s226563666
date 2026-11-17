# SIT725 Task 2.2P – Express Web Server and REST API

A small Node.js + Express app that serves a web page from the `public` folder and
exposes a calculator REST API. The main task endpoint adds two numbers on the server
when you call a URL.

## How to run

You need Node.js and npm installed (`node -v`, `npm -v`).

```bash
cd 2.2P
npm install
npm start
```

Then open http://localhost:3000 in your browser.

## Endpoints

| Method | URL | Example | What it does |
|--------|-----|---------|--------------|
| GET | `/add?a=&b=` | `/add?a=5&b=3` | Adds two numbers → `{"result": 8}` |
| GET | `/subtract?a=&b=` | `/subtract?a=10&b=4` | Subtracts b from a |
| GET | `/multiply?a=&b=` | `/multiply?a=6&b=7` | Multiplies two numbers |
| GET | `/divide?a=&b=` | `/divide?a=20&b=5` | Divides a by b (dividing by 0 returns an error) |
| POST | `/api/calculate` | body `{"a":10,"b":4,"operation":"multiply"}` | Does any of the four operations |

If a or b is missing or not a number, the server replies with status 400 and an error message.

### Testing the POST endpoint

PowerShell:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/calculate -ContentType "application/json" -Body '{"a":10,"b":4,"operation":"multiply"}'
```

curl:

```bash
curl -X POST http://localhost:3000/api/calculate -H "Content-Type: application/json" -d '{"a":10,"b":4,"operation":"multiply"}'
```

## Project structure

```
2.2P/
├── package.json
├── server.js          # Express server and API endpoints
├── README.md
└── public/
    ├── index.html     # calculator page
    └── js/app.js      # calls the API with fetch()
```
