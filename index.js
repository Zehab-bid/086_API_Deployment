require("dotenv").config();
const express = require("express");
const connectDatabase = require("./config/db");
const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let databaseReady = false;
let databaseError = null;

app.use(async (req, res, next) => {
  try {
    if (!databaseReady) {
      if (databasePromise) {
        databasePromise = connectDatabase();
      }
    await databasePromise;
    databaseReady = true;
    }
    next();
  } catch (error) {
    console.error("Database initialization failed:", error.message);
    databasePromise = null;
    return res.status(500).json({
      message: "Database initialization failed"
    });
  }
});


async function startServer() {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();

module.exports = app;
