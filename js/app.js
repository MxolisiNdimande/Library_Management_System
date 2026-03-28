const API = "http://localhost:5000/api";

// ================= NAV =================
function showSection(id) {
  document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ================= DASHBOARD =================
async function updateDashboard() {
  const books = await fetch(`${API}/books`).then(r => r.json());
  const users = await fetch(`${API}/users`).then(r => r.json());

  document.getElementById("totalBooks").textContent = books.length;
  document.getElementById("availableBooks").textContent =
    books.filter(b => b.status === "Available").length;
  document.getElementById("borrowedBooks").textContent =
    books.filter(b => b.status === "Borrowed").length;
  document.getElementById("totalUsers").textContent = users.length;
}

// ================= BOOKS =================
async function addBook() {
  const title = bookTitle.value.trim();
  const author = bookAuthor.value.trim();
  const category = bookCategory.value.trim();

  if (!title || !author) return alert("Fill fields");

  await fetch(`${API}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, author, category })
  });

  renderBooks();
  updateDashboard();
  updateBorrowDropdowns();
}

async function renderBooks() {
  const books = await fetch(`${API}/books`).then(r => r.json());

  bookTable.innerHTML = "";
  books.forEach(b => {
    bookTable.innerHTML += `
      <tr>
        <td>${b.title}</td>
        <td>${b.author}</td>
        <td>${b.category}</td>
        <td>${b.status}</td>
        <td><button onclick="deleteBook(${b.id})">Delete</button></td>
      </tr>`;
  });
}

async function deleteBook(id) {
  await fetch(`${API}/books/${id}`, { method: "DELETE" });
  renderBooks();
  updateDashboard();
}

// ================= USERS =================
async function addUser() {
  const name = userName.value.trim();
  const email = userEmail.value.trim();
  const phone = userPhone.value.trim();

  if (!name || !email) return alert("Fill fields");

  await fetch(`${API}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone })
  });

  renderUsers();
  updateDashboard();
  updateBorrowDropdowns();
}

async function renderUsers() {
  const users = await fetch(`${API}/users`).then(r => r.json());

  userTable.innerHTML = "";
  users.forEach(u => {
    userTable.innerHTML += `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.phone}</td>
        <td><button onclick="deleteUser(${u.id})">Delete</button></td>
      </tr>`;
  });
}

// ================= BORROW =================
async function updateBorrowDropdowns() {
  const users = await fetch(`${API}/users`).then(r => r.json());
  const books = await fetch(`${API}/books`).then(r => r.json());

  // USERS
  borrowUser.innerHTML =
    `<option value="">Select User</option>` +
    users.map(u => `<option value="${u.id}">${u.name}</option>`).join("");

  // BOOKS
  const availableBooks = books.filter(b => b.status === "Available");

  borrowBook.innerHTML =
    `<option value="">Select Book</option>` +
    availableBooks.map(b => `<option value="${b.id}">${b.title}</option>`).join("");
}
async function issueBook() {
  const user_id = Number(borrowUser.value);
  const book_id = Number(borrowBook.value);

  console.log("Sending → user_id:", user_id);
  console.log("Sending → book_id:", book_id);

  const res = await fetch(`${API}/borrows`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, book_id })
  });

  const data = await res.json();
  console.log("Server response:", data);

  renderBorrows();
  renderBooks();
  updateDashboard();
  updateBorrowDropdowns();
}

async function renderBorrows() {
  const borrows = await fetch(`${API}/borrows`).then(r => r.json());

  borrowTable.innerHTML = "";
  borrows.forEach(r => {
    borrowTable.innerHTML += `
      <tr>
        <td>${r.user}</td>
        <td>${r.book}</td>
        <td>${r.issue_date}</td>
        <td>${r.status}</td>
        <td></td>
      </tr>`;
  });
}

// ================= INIT =================
renderBooks();
renderUsers();
renderBorrows();
updateBorrowDropdowns();
updateDashboard();