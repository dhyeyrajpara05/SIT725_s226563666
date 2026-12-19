// Unit tests for the calculation function: calculateTotal(unitPrice, quantity, discountPercent)
const { expect } = require("chai");
const { calculateTotal } = require("../utils/priceCalculator");

describe("calculateTotal() - calculation function", () => {
  // ---------- valid behaviour ----------
  it("multiplies price by quantity when there is no discount", () => {
    expect(calculateTotal(29.99, 2)).to.equal(59.98);
  });

  it("applies a percentage discount", () => {
    // 22.00 x 3 = 66.00, minus 10% = 59.40
    expect(calculateTotal(22, 3, 10)).to.equal(59.4);
  });

  // ---------- edge cases ----------
  it("returns 0 when the discount is 100%", () => {
    expect(calculateTotal(31.99, 4, 100)).to.equal(0);
  });

  it("rounds the result to 2 decimal places", () => {
    // 25.39 x 3 = 76.17, minus 15% = 64.7445 -> 64.74
    expect(calculateTotal(25.39, 3, 15)).to.equal(64.74);
  });

  it("works for a quantity of exactly 1 and a free (0.00) item", () => {
    expect(calculateTotal(29.99, 1)).to.equal(29.99);
    expect(calculateTotal(0, 5)).to.equal(0);
  });

  // ---------- invalid / error behaviour ----------
  it("throws an error for a negative price", () => {
    expect(() => calculateTotal(-5, 1)).to.throw("unitPrice must be a number of 0 or more");
  });

  it("throws an error when quantity is 0 or not a whole number", () => {
    expect(() => calculateTotal(10, 0)).to.throw("quantity must be a whole number");
    expect(() => calculateTotal(10, 1.5)).to.throw("quantity must be a whole number");
  });

  it("throws an error when the discount is over 100 or below 0", () => {
    expect(() => calculateTotal(10, 1, 150)).to.throw("discountPercent must be a number between 0 and 100");
    expect(() => calculateTotal(10, 1, -10)).to.throw("discountPercent must be a number between 0 and 100");
  });

  it("throws an error when the price is text instead of a number", () => {
    expect(() => calculateTotal("29.99", 1)).to.throw("unitPrice must be a number");
  });
});
