console.log("app-riwayat.js KELOAD");

const tbody = document.querySelector("#tabelPeminjaman tbody");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const startDateInput = document.getElementById("startDate");
const endDateInput = document.getElementById("endDate");
const btnFilter = document.getElementById("btnFilter");
const ruanganSelect = document.getElementById("ruanganSelect");
const btnExport = document.getElementById("btnExport");

function loadRiwayat() {
  fetch("/api/peminjaman")
    .then(res => res.json())
    .then(data => {
      
      allData = data;
      isiDropdownRuangan(data);
      renderTable(allData);
    });
}

function renderTable(data) {
  tbody.innerHTML = "";

  if (data.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="3" style="text-align:center">
          Data tidak ditemukan
        </td>
      </tr>`;
    return;
  }

  data.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.nama}</td>
      <td>${item.ruangan}</td>
      <td>${item.tanggal}</td>
    `;
    tbody.appendChild(row);
  });
}

// 🔍 SEARCH
searchInput.addEventListener("input", function () {
  const keyword = searchInput.value.toLowerCase();

  const filtered = allData.filter(item =>
    item.nama.toLowerCase().includes(keyword)
  );

  renderTable(filtered);
});

// 🔃 SORTING
sortSelect.addEventListener("change", function () {
  let sorted = [...allData];

  if (this.value === "terbaru") {
    sorted.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
  }

  if (this.value === "terlama") {
    sorted.sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
  }

  if (this.value === "nama") {
    sorted.sort((a, b) => a.nama.localeCompare(b.nama));
  }

  renderTable(sorted);
});

//dropdown ruangan
function isiDropdownRuangan(data) {
  const ruangans = [...new Set(data.map(x => x.ruangan))];

  ruanganSelect.innerHTML = `<option value="">Semua Ruangan</option>`;

  ruangans.forEach(r => {
    const opt = document.createElement("option");
    opt.value = r;
    opt.textContent = r;
    ruanganSelect.appendChild(opt);
  });
}
// 📅 FILTER TANGGAL

btnFilter.addEventListener("click", function () {
  let filtered = [...allData];

  // 🔍 filter nama
  const keyword = searchInput.value.toLowerCase();
  if (keyword) {
    filtered = filtered.filter(x =>
      x.nama.toLowerCase().includes(keyword)
    );
  }

  // 🏢 filter ruangan
  const ruangan = ruanganSelect.value;
  if (ruangan) {
    filtered = filtered.filter(x => x.ruangan === ruangan);
  }

  // 📅 filter tanggal
  const start = startDateInput.value;
  const end = endDateInput.value;

  if (start) {
    filtered = filtered.filter(x =>
      new Date(x.tanggal) >= new Date(start)
    );
  }

  if (end) {
    filtered = filtered.filter(x =>
      new Date(x.tanggal) <= new Date(end)
    );
  }

  // 🔃 sorting
  const sort = sortSelect.value;

  if (sort === "terbaru") {
    filtered.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
  }

  if (sort === "terlama") {
    filtered.sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
  }

  if (sort === "nama") {
    filtered.sort((a, b) => a.nama.localeCompare(b.nama));
  }

  renderTable(filtered);
});

//csv
btnExport.addEventListener("click", function () {
  if (allData.length === 0) {
    alert("Tidak ada data untuk diexport");
    return;
  }

  let csv = "Nama,Ruangan,Tanggal\n";

  allData.forEach(item => {
    csv += `"${item.nama}","${item.ruangan}","${item.tanggal}"\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "riwayat_peminjaman.csv";
  a.click();

  URL.revokeObjectURL(url);
});
loadRiwayat();