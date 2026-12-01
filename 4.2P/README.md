# SIT725 Task 4.2P – Add a Database (SecureCards + MongoDB)

This builds on my Task 3.2P SecureCards app. The OWASP Top 10 cards are no longer a
hard-coded array: they are stored in **MongoDB** and read through **Mongoose**. The
"Share a security tip" form now runs on the server too – tips are validated and saved
in their own collection, then shown on the page.

## Requirements

- Node.js and npm
- MongoDB Community Server running locally on `mongodb://127.0.0.1:27017`
  (or set `MONGO_URI` to a MongoDB Atlas connection string)

## How to run

```bash
cd 4.2P
npm install
npm run seed     # adds the 10 risks to the database (run once)
npm start
```

Open http://localhost:3000.

## Database

Database: `securecardsDB`

| Collection | Fields |
|------------|--------|
| `risks` | `code`, `name`, `category`, `summary`, `exampleAttack`, `prevention`, `image`, `referenceUrl` |
| `tips`  | `author`, `riskCode`, `message`, `createdAt`, `updatedAt` |

Both schemas use Mongoose validation (required fields, lengths, formats).

## API

| Method | URL | What it does |
|--------|-----|--------------|
| GET | `/api/risks` | All risks from MongoDB, sorted by code |
| GET | `/api/risks/:code` | One risk, e.g. `/api/risks/A03` (404 if not found) |
| GET | `/api/tips` | The 10 newest tips |
| POST | `/api/tips` | Saves a tip – body `{ "author", "riskCode", "message" }`; returns 201, or 400 with a readable message if validation fails |

## Structure

```
4.2P/
├── server.js        # Express routes (GET risks, GET/POST tips)
├── db.js            # MongoDB connection with Mongoose
├── seed.js          # inserts the 10 risks
├── models/
│   ├── Risk.js      # risk schema + validation
│   └── Tip.js       # tip schema + validation
└── public/          # Materialize UI (index.html, css, js/scripts.js, images)
```
