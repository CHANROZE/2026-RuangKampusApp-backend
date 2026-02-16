// REGISTER
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const user = {
      nama: document.getElementById("nama").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value,
      role: document.getElementById("role").value
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Register berhasil!");
    window.location.href = "login.html";
  });
}

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.email !== email || user.password !== password) {
      alert("Email atau password salah");
      return;
    }

    localStorage.setItem("loginUser", JSON.stringify(user));

    // redirect by role
    if (user.role === "admin") {
      window.location.href = "status.html";
    } else {
      window.location.href = "peminjaman.html";
    }
  });
}