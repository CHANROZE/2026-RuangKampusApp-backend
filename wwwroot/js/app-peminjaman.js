console.log("app-peminjaman.js KELOAD");

const form = document.getElementById("formPeminjaman");
const tbody = document.querySelector("#tabelPeminjaman tbody");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
      nama: document.getElementById("nama").value,
      ruangan: document.getElementById("ruangan").value,
      tanggal: document.getElementById("tanggal").value,
    };

    fetch("/api/peminjaman", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(() => {
      loadData();
      form.reset();
    });
  });
}

function loadData() {
  fetch("/api/peminjaman")
    .then(res => res.json())
    .then(data => {
      tbody.innerHTML = "";

      data.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${item.nama}</td>
          <td>${item.ruangan}</td>
          <td>${item.tanggal}</td>
          <td>${item.status}</td>
        `;
        tbody.appendChild(row);
      });
    });
}

loadData();