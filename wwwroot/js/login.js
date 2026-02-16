function login() {
  const username = document.getElementById("username").value;
  const role = document.getElementById("role").value;

  if (!username) {
    alert("Username wajib diisi");
    return;
  }

  const user = {
    username: username,
    role: role
  };

  // 🔹 SIMPAN LOGIN
  localStorage.setItem("loginUser", JSON.stringify(user));

  // 🔹 PINDAH KE DASHBOARD
  window.location.href = "index.html";
}