/**
 * SIT725 – 5.3D Validation Tests (MANDATORY TEMPLATE)
 *
 * HOW TO RUN: (Node.js 18+ is required)
 *   1. Start MongoDB
 *   2. Start your server (npm start)
 *   3. node validation-tests.js
 *
 * DO NOT MODIFY:
 *   - Output format (TEST|, SUMMARY|, COVERAGE|)
 *   - test() function signature
 *   - Exit behaviour
 *   - coverageTracker object
 *   - Logging structure
 *
 * YOU MUST:
 *   - Modify makeValidBook() to satisfy your schema rules
 *   - Add sufficient tests to meet coverage requirements
 */

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const API_BASE = "/api/books";

// =============================
// INTERNAL STATE (DO NOT MODIFY)
// =============================

const results = [];

const coverageTracker = {
  CREATE_FAIL: 0,
  UPDATE_FAIL: 0,
  TYPE: 0,
  REQUIRED: 0,
  BOUNDARY: 0,
  LENGTH: 0,
  TEMPORAL: 0,
  UNKNOWN_CREATE: 0,
  UNKNOWN_UPDATE: 0,
  IMMUTABLE: 0,
};

// =============================
// OUTPUTS FORMAT (DO NOT MODIFY)
// =============================

function logHeader(uniqueId) {
  console.log("SIT725_VALIDATION_TESTS");
  console.log(`BASE_URL=${BASE_URL}`);
  console.log(`API_BASE=${API_BASE}`);
  console.log(`INFO|Generated uniqueId=${uniqueId}`);
}

function logResult(r) {
  console.log(
    `TEST|${r.id}|${r.name}|${r.method}|${r.path}|expected=${r.expected}|actual=${r.actual}|pass=${r.pass ? "Y" : "N"}`
  );
}

function logSummary() {
  const failed = results.filter(r => !r.pass).length;
  console.log(
    `SUMMARY|pass=${failed === 0 ? "Y" : "N"}|failed=${failed}|total=${results.length}`
  );
  return failed === 0;
}

function logCoverage() {
  console.log(
    `COVERAGE|CREATE_FAIL=${coverageTracker.CREATE_FAIL}` +
    `|UPDATE_FAIL=${coverageTracker.UPDATE_FAIL}` +
    `|TYPE=${coverageTracker.TYPE}` +
    `|REQUIRED=${coverageTracker.REQUIRED}` +
    `|BOUNDARY=${coverageTracker.BOUNDARY}` +
    `|LENGTH=${coverageTracker.LENGTH}` +
    `|TEMPORAL=${coverageTracker.TEMPORAL}` +
    `|UNKNOWN_CREATE=${coverageTracker.UNKNOWN_CREATE}` +
    `|UNKNOWN_UPDATE=${coverageTracker.UNKNOWN_UPDATE}` +
    `|IMMUTABLE=${coverageTracker.IMMUTABLE}`
  );
}

// =============================
// HTTP HELPER
// =============================

async function http(method, path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  return { status: res.status, text };
}

// =============================
// TEST REGISTRATION FUNCTION
// =============================

async function test({ id, name, method, path, expected, body, tags }) {

  const { status } = await http(method, path, body);
  const pass = status === expected;

  const result = { id, name, method, path, expected, actual: status, pass };
  results.push(result);
  logResult(result);

  // treat missing or invalid tags as []
  const safeTags = Array.isArray(tags) ? tags : [];

  safeTags.forEach(tag => {
    if (Object.prototype.hasOwnProperty.call(coverageTracker, tag)) {
      coverageTracker[tag]++;
    }
  });
}

// =============================
// STUDENT MUST MODIFY THESE
// =============================

function makeValidBook(id) {
  // Satisfies every rule in models/book.model.js
  return {
    id,                                   // b + digits, max 20 chars
    title: "Valid Title",                 // 1-200 chars
    author: "Valid Author",               // 2-100 chars, letters/spaces/. ' -
    year: 2020,                           // whole number, 1450 to current year
    genre: "Other",                       // one of the allowed genres
    summary: "Valid summary text that satisfies your rules.", // 10-1000 chars
    price: "9.99"                         // 0.01-1000.00 AUD, max 2 decimals
  };
}

function makeValidUpdate() {
  // PUT replaces the whole book, so all fields except id are sent
  return {
    title: "Updated Title",
    author: "Updated Author",
    year: 2021,
    genre: "Other",
    summary: "Updated summary text.",
    price: "10.50"
  };
}

// =============================
// REQUIRED BASE TESTS (DO NOT REMOVE)
// =============================

async function run() {

  const uniqueId = `b${Date.now()}`;
  logHeader(uniqueId);

  const createPath = API_BASE;
  const updatePath = (id) => `${API_BASE}/${id}`;

  // ---- T01 Valid CREATE ----
  await test({
    id: "T01",
    name: "Valid create",
    method: "POST",
    path: createPath,
    expected: 201,
    body: makeValidBook(uniqueId),
    tags: []
  });

  // ---- T02 Duplicate ID ----
  await test({
    id: "T02",
    name: "Duplicate ID",
    method: "POST",
    path: createPath,
    expected: 409,
    body: makeValidBook(uniqueId),
    tags: ["CREATE_FAIL"]
  });

  // ---- T03 Immutable ID ----
  await test({
    id: "T03",
    name: "Immutable ID on update",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), id: "b999" },
    tags: ["UPDATE_FAIL", "IMMUTABLE"]
  });

  // ---- T04 Unknown field CREATE ----
  await test({
    id: "T04",
    name: "Unknown field CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now()+1}`), hack: true },
    tags: ["CREATE_FAIL", "UNKNOWN_CREATE"]
  });

  // ---- T05 Unknown field UPDATE ----
  await test({
    id: "T05",
    name: "Unknown field UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), hack: true },
    tags: ["UPDATE_FAIL", "UNKNOWN_UPDATE"]
  });

  // =====================================
  // STUDENTS MUST ADD ADDITIONAL TESTS
  // =====================================
  //
  // Add tests covering:
  // - REQUIRED
  // - TYPE
  // - BOUNDARY
  // - LENGTH
  // - TEMPORAL
  // - UPDATE_FAIL
  //
  // Each test must include appropriate tags.
  //

  // ---- helpers for the extra tests ----
  let counter = 0;
  const newId = () => `${uniqueId}${++counter}`;     // fresh valid id for each create test
  const without = (obj, field) => { const copy = { ...obj }; delete copy[field]; return copy; };
  const thisYear = new Date().getFullYear();

  // ===== REQUIRED: every field is required on CREATE =====
  const fields = ["id", "title", "author", "year", "genre", "summary", "price"];
  let n = 6;
  for (const field of fields) {
    const id = newId();
    await test({
      id: `T${String(n++).padStart(2, "0")}`,
      name: `Missing ${field} CREATE`,
      method: "POST",
      path: createPath,
      expected: 400,
      body: without(makeValidBook(id), field),
      tags: ["CREATE_FAIL", "REQUIRED"]
    });
  }
  // T06 - T12 above

  // ===== TYPE =====
  await test({ id: "T13", name: "Year as string CREATE", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), year: "2020" }, tags: ["CREATE_FAIL", "TYPE"] });
  await test({ id: "T14", name: "Year not a whole number CREATE", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), year: 2020.5 }, tags: ["CREATE_FAIL", "TYPE"] });
  await test({ id: "T15", name: "Title as number CREATE", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), title: 12345 }, tags: ["CREATE_FAIL", "TYPE"] });
  await test({ id: "T16", name: "Price not a number CREATE", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), price: "abc" }, tags: ["CREATE_FAIL", "TYPE"] });
  await test({ id: "T17", name: "Id as number CREATE", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), id: 123 }, tags: ["CREATE_FAIL", "TYPE"] });

  // ===== Format / enum rules =====
  await test({ id: "T18", name: "Id wrong format CREATE", method: "POST", path: createPath, expected: 400,
    body: makeValidBook("book-1"), tags: ["CREATE_FAIL"] });
  await test({ id: "T19", name: "Author with digits CREATE", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), author: "Author 123" }, tags: ["CREATE_FAIL"] });
  await test({ id: "T20", name: "Genre not in list CREATE", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), genre: "Cooking" }, tags: ["CREATE_FAIL"] });

  // ===== BOUNDARY: year and price limits (just outside fails, exactly on the limit passes) =====
  await test({ id: "T21", name: "Year 1449 below minimum", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), year: 1449 }, tags: ["CREATE_FAIL", "BOUNDARY"] });
  await test({ id: "T22", name: "Year 1450 minimum allowed", method: "POST", path: createPath, expected: 201,
    body: { ...makeValidBook(newId()), year: 1450 }, tags: ["BOUNDARY"] });
  await test({ id: "T23", name: "Price 0.00 below minimum", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), price: "0.00" }, tags: ["CREATE_FAIL", "BOUNDARY"] });
  await test({ id: "T24", name: "Negative price", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), price: "-5.00" }, tags: ["CREATE_FAIL", "BOUNDARY"] });
  await test({ id: "T25", name: "Price 0.01 minimum allowed", method: "POST", path: createPath, expected: 201,
    body: { ...makeValidBook(newId()), price: "0.01" }, tags: ["BOUNDARY"] });
  await test({ id: "T26", name: "Price 1000.00 maximum allowed", method: "POST", path: createPath, expected: 201,
    body: { ...makeValidBook(newId()), price: "1000.00" }, tags: ["BOUNDARY"] });
  await test({ id: "T27", name: "Price 1000.01 above maximum", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), price: "1000.01" }, tags: ["CREATE_FAIL", "BOUNDARY"] });
  await test({ id: "T28", name: "Price with 3 decimals", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), price: "9.999" }, tags: ["CREATE_FAIL", "BOUNDARY"] });

  // ===== LENGTH: min/max string lengths =====
  await test({ id: "T29", name: "Empty title", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), title: "   " }, tags: ["CREATE_FAIL", "LENGTH"] });
  await test({ id: "T30", name: "Title 201 chars", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), title: "A".repeat(201) }, tags: ["CREATE_FAIL", "LENGTH"] });
  await test({ id: "T31", name: "Title 200 chars allowed", method: "POST", path: createPath, expected: 201,
    body: { ...makeValidBook(newId()), title: "A".repeat(200) }, tags: ["LENGTH", "BOUNDARY"] });
  await test({ id: "T32", name: "Author 1 char", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), author: "A" }, tags: ["CREATE_FAIL", "LENGTH"] });
  await test({ id: "T33", name: "Author 101 chars", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), author: "A".repeat(101) }, tags: ["CREATE_FAIL", "LENGTH"] });
  await test({ id: "T34", name: "Summary 9 chars", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), summary: "Too short" }, tags: ["CREATE_FAIL", "LENGTH"] });
  await test({ id: "T35", name: "Summary 1001 chars", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), summary: "S".repeat(1001) }, tags: ["CREATE_FAIL", "LENGTH"] });
  await test({ id: "T36", name: "Id 21 chars", method: "POST", path: createPath, expected: 400,
    body: makeValidBook("b" + "1".repeat(20)), tags: ["CREATE_FAIL", "LENGTH"] });

  // ===== TEMPORAL: year cannot be in the future =====
  await test({ id: "T37", name: "Year next year CREATE", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), year: thisYear + 1 }, tags: ["CREATE_FAIL", "TEMPORAL"] });
  await test({ id: "T38", name: "Year current year allowed", method: "POST", path: createPath, expected: 201,
    body: { ...makeValidBook(newId()), year: thisYear }, tags: ["TEMPORAL", "BOUNDARY"] });

  // ===== UPDATE: same rules apply on PUT =====
  await test({ id: "T39", name: "Valid update", method: "PUT", path: updatePath(uniqueId), expected: 200,
    body: makeValidUpdate(), tags: [] });
  await test({ id: "T40", name: "Update book that does not exist", method: "PUT", path: updatePath("b0"), expected: 404,
    body: makeValidUpdate(), tags: ["UPDATE_FAIL"] });
  await test({ id: "T41", name: "Update missing title", method: "PUT", path: updatePath(uniqueId), expected: 400,
    body: without(makeValidUpdate(), "title"), tags: ["UPDATE_FAIL", "REQUIRED"] });
  await test({ id: "T42", name: "Update year as string", method: "PUT", path: updatePath(uniqueId), expected: 400,
    body: { ...makeValidUpdate(), year: "2021" }, tags: ["UPDATE_FAIL", "TYPE"] });
  await test({ id: "T43", name: "Update price above maximum", method: "PUT", path: updatePath(uniqueId), expected: 400,
    body: { ...makeValidUpdate(), price: "1000.01" }, tags: ["UPDATE_FAIL", "BOUNDARY"] });
  await test({ id: "T44", name: "Update summary too long", method: "PUT", path: updatePath(uniqueId), expected: 400,
    body: { ...makeValidUpdate(), summary: "S".repeat(1001) }, tags: ["UPDATE_FAIL", "LENGTH"] });
  await test({ id: "T45", name: "Update year in future", method: "PUT", path: updatePath(uniqueId), expected: 400,
    body: { ...makeValidUpdate(), year: thisYear + 1 }, tags: ["UPDATE_FAIL", "TEMPORAL"] });
  await test({ id: "T46", name: "Update genre not in list", method: "PUT", path: updatePath(uniqueId), expected: 400,
    body: { ...makeValidUpdate(), genre: "Cooking" }, tags: ["UPDATE_FAIL"] });
  await test({ id: "T47", name: "Update sends same id", method: "PUT", path: updatePath(uniqueId), expected: 400,
    body: { ...makeValidUpdate(), id: uniqueId }, tags: ["UPDATE_FAIL", "IMMUTABLE"] });
  await test({ id: "T48", name: "Unknown field _id UPDATE", method: "PUT", path: updatePath(uniqueId), expected: 400,
    body: { ...makeValidUpdate(), _id: "000000000000000000000000" }, tags: ["UPDATE_FAIL", "UNKNOWN_UPDATE"] });
  await test({ id: "T49", name: "Unknown field isAdmin CREATE", method: "POST", path: createPath, expected: 400,
    body: { ...makeValidBook(newId()), isAdmin: true }, tags: ["CREATE_FAIL", "UNKNOWN_CREATE"] });

  // ===== Reads and integrity check =====
  await test({ id: "T50", name: "Read back updated book", method: "GET", path: updatePath(uniqueId), expected: 200,
    body: undefined, tags: [] });
  await test({ id: "T51", name: "Integrity check", method: "GET", path: "/api/integrity-check42", expected: 204,
    body: undefined, tags: [] });

  const pass = logSummary();
  logCoverage();

  process.exit(pass ? 0 : 1);
}

run().catch(err => {
  console.error("ERROR", err);
  process.exit(2);
});
