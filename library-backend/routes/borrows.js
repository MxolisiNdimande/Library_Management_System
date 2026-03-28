const express = require("express");
const router = express.Router();
const db = require("../db");

// GET borrows
router.get("/", async (req, res) => {
  const result = await db.query(`
    SELECT b.id, u.name AS user, bk.title AS book,
           b.issue_date, b.status
    FROM borrows b
    JOIN users u ON b.user_id = u.id
    JOIN books bk ON b.book_id = bk.id
    ORDER BY b.id DESC
  `);

  res.json(result.rows);
});

// ISSUE book
router.post("/", async (req, res) => {
  const { user_id, book_id } = req.body;

  // check user exists
  const userCheck = await db.query(
    "SELECT * FROM users WHERE id=$1",
    [user_id]
  );

  if (userCheck.rows.length === 0) {
    return res.status(400).json({ error: "User does not exist" });
  }

  // check book exists
  const bookCheck = await db.query(
    "SELECT * FROM books WHERE id=$1",
    [book_id]
  );

  if (bookCheck.rows.length === 0) {
    return res.status(400).json({ error: "Book does not exist" });
  }

  // insert borrow
  await db.query(
    "INSERT INTO borrows (user_id, book_id) VALUES ($1,$2)",
    [user_id, book_id]
  );

  // update book status
  await db.query(
    "UPDATE books SET status='Borrowed' WHERE id=$1",
    [book_id]
  );

  res.json({ message: "Book issued successfully" });
});

module.exports = router;