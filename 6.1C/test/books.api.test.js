// API tests for the REST endpoints, using supertest to send real HTTP requests to the app
const { expect } = require("chai");
const request = require("supertest");
const app = require("../app");

describe("Books REST API", () => {
  // ---------- GET /api/books ----------
  describe("GET /api/books", () => {
    it("returns 200 and all 5 books", async () => {
      const res = await request(app).get("/api/books");
      expect(res.status).to.equal(200);
      expect(res.body.message).to.equal("Success");
      expect(res.body.data).to.be.an("array").with.lengthOf(5);
      expect(res.body.data[0]).to.include.keys("id", "title", "author", "year", "genre", "summary", "price");
    });
  });

  // ---------- GET /api/books/:id ----------
  describe("GET /api/books/:id", () => {
    it("returns one book for a valid id", async () => {
      const res = await request(app).get("/api/books/b2");
      expect(res.status).to.equal(200);
      expect(res.body.data.title).to.equal("Jane Eyre");
    });

    it("returns 404 for an id that does not exist", async () => {
      const res = await request(app).get("/api/books/b99");
      expect(res.status).to.equal(404);
      expect(res.body.message).to.equal("Book not found");
    });
  });

  // ---------- GET /api/books/:id/total (endpoint that uses the calculation) ----------
  describe("GET /api/books/:id/total", () => {
    it("returns the order total for a valid quantity and discount", async () => {
      const res = await request(app).get("/api/books/b1/total?quantity=2&discount=10");
      expect(res.status).to.equal(200);
      // 29.99 x 2 = 59.98, minus 10% = 53.982 -> 53.98
      expect(res.body.data).to.include({ id: "b1", quantity: 2, discount: 10, total: 53.98 });
    });

    it("uses quantity 1 and no discount when they are not given (edge case)", async () => {
      const res = await request(app).get("/api/books/b5/total");
      expect(res.status).to.equal(200);
      expect(res.body.data.total).to.equal(31.99);
    });

    it("returns 400 when quantity is not a valid number", async () => {
      const res = await request(app).get("/api/books/b1/total?quantity=abc");
      expect(res.status).to.equal(400);
      expect(res.body.message).to.equal("quantity must be a whole number of 1 or more");
    });

    it("returns 400 when the discount is more than 100", async () => {
      const res = await request(app).get("/api/books/b1/total?quantity=1&discount=150");
      expect(res.status).to.equal(400);
    });

    it("returns 404 when the book does not exist", async () => {
      const res = await request(app).get("/api/books/b99/total?quantity=1");
      expect(res.status).to.equal(404);
    });
  });
});
