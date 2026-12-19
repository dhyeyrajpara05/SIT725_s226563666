// SIT725 Task 6.1C - starts the Books catalogue server
const app = require("./app");
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Books catalogue running at http://localhost:${PORT}`);
});
