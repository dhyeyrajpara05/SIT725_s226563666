// Calculation function: works out the total price for buying a book.
//   total = unitPrice x quantity, minus the discount percentage
// The result is rounded to 2 decimal places (cents).
// Bad input throws an Error, so the caller (and the tests) can see what went wrong.

function calculateTotal(unitPrice, quantity, discountPercent = 0) {
  if (typeof unitPrice !== "number" || Number.isNaN(unitPrice) || unitPrice < 0) {
    throw new Error("unitPrice must be a number of 0 or more");
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error("quantity must be a whole number of 1 or more");
  }
  if (typeof discountPercent !== "number" || Number.isNaN(discountPercent) ||
      discountPercent < 0 || discountPercent > 100) {
    throw new Error("discountPercent must be a number between 0 and 100");
  }

  const subtotal = unitPrice * quantity;
  const discount = subtotal * (discountPercent / 100);
  return Math.round((subtotal - discount) * 100) / 100;
}

module.exports = { calculateTotal };
