const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all books
router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM books ORDER BY id DESC");
  res.json(result.rows);
});

// ADD book
router.post("/", async (req, res) => {
  const { title, author, category } = req.body;

  const result = await db.query(
    "INSERT INTO books (title, author, category) VALUES ($1,$2,$3) RETURNING *",
    [title, author, category]
  );

  res.json(result.rows[0]);
});

// DELETE book
router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM books WHERE id=$1", [req.params.id]);
  res.json({ message: "Book deleted" });
});

module.exports = router;