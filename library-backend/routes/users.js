const express = require("express");
const router = express.Router();
const db = require("../db");

// GET users
router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM users ORDER BY id DESC");
  res.json(result.rows);
});

// ADD user
router.post("/", async (req, res) => {
  const { name, email, phone } = req.body;

  const result = await db.query(
    "INSERT INTO users (name,email,phone) VALUES ($1,$2,$3) RETURNING *",
    [name, email, phone]
  );

  res.json(result.rows[0]);
});

module.exports = router;