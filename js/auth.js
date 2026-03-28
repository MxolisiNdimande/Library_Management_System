// create default admin once
if (!localStorage.getItem("admin")) {
  localStorage.setItem(
    "admin",
    JSON.stringify({
      email: "admin@library.com",
      password: "admin123"
    })
  );
}

// LOGIN
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const admin = JSON.parse(localStorage.getItem("admin"));

  if (email === admin.email && password === admin.password) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "index.html";
  } else {
    document.getElementById("loginError").textContent = "Invalid credentials";
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

// PROTECT DASHBOARD
if (window.location.pathname.includes("index.html")) {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }
}