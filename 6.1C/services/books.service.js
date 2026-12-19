// Service layer: holds the in-memory books array and the data access functions.
// Prices are in AUD (same as Task 5.2C).
const books = [
  {
    id: "b1",
    price: 29.99, // AUD
    title: "The Three-Body Problem",
    author: "Liu Cixin",
    year: 2008,
    genre: "Science Fiction",
    summary:
      "The Three-Body Problem is the first novel in the Remembrance of Earth's Past trilogy. The series portrays a fictional past, present, and future wherein Earth encounters an alien civilization from a nearby system of three Sun-like stars orbiting one another, a representative example of the three-body problem in orbital mechanics."
  },
  {
    id: "b2",
    price: 22.00, // AUD
    title: "Jane Eyre",
    author: "Charlotte Brontë",
    year: 1847,
    genre: "Classic",
    summary:
      "An orphaned governess confronts class, morality, and love at Thornfield Hall, uncovering Mr. Rochester’s secret and forging her own independence."
  },
  {
    id: "b3",
    price: 22.00, // AUD
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: 1813,
    genre: "Classic",
    summary:
      "Elizabeth Bennet and Mr. Darcy navigate pride, misjudgement, and social expectations in a sharp study of manners and marriage."
  },
  {
    id: "b4",
    price: 25.39, // AUD
    title: "The English Patient",
    author: "Michael Ondaatje",
    year: 1992,
    genre: "Historical Fiction",
    summary:
      "In a ruined Italian villa at the end of WWII, four strangers with intersecting pasts confront memory, identity, and loss."
  },
  {
    id: "b5",
    price: 31.99, // AUD
    title: "Small Gods",
    author: "Terry Pratchett",
    year: 1992,
    genre: "Fantasy",
    summary:
      "In Omnia, the god Om returns as a tortoise, and novice Brutha must confront dogma, empire, and the nature of belief."
  }
];

const getAllBooks = () => books;

const getBookById = (id) => books.find((book) => book.id === id);

module.exports = { getAllBooks, getBookById };
