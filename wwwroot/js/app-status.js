console.log("app-status.js KELOAD");

const tbody = document.querySelector("#tabelPeminjaman tbody");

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
          <td>
            <button onclick="updateStatus(${item.id}, 'Disetujui')">✔</button>
            <button onclick="updateStatus(${item.id}, 'Ditolak')">✖</button>
            <button onclick="hapus(${item.id})">🗑</button>
          </td>
        `;
        tbody.appendChild(row);
      });
    });
}

function updateStatus(id, status) {
  fetch(`/api/peminjaman/${id}/status?status=${status}`, {
    method: "PUT",
  }).then(() => loadData());
}

function hapus(id) {
  if (!confirm("Yakin mau hapus data ini?")) return;

  fetch(`/api/peminjaman/${id}`, {
    method: "DELETE",
  }).then(() => loadData());
}

loadData();