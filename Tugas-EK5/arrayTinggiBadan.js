// 1. Buat array of objects
let tinggi = [
  { nama: "Rose", tinggi: 178 },
  { nama: "Magnolia", tinggi: 153 },
  { nama: "Daisy", tinggi: 165 },
  { nama: "Jasmine", tinggi: 161},
  {nama: "Violet", tinggi: 159} 
];

// 2. Urutkan berdasarkan nama (A-Z)
tinggi.sort(function(a, b) {
  return a.nama.localeCompare(b.nama);
});

// 3. Gunakan perulangan untuk menampilkan data ke halaman
let hasil = "";
for (let bunga of tinggi) {
  hasil += `${bunga.nama} memiliki tinggi ${bunga.tinggi} cm<br>`;
}

// 4. Tampilkan hasil ke elemen dengan id="hasil"
document.getElementById("hasil").innerHTML = hasil;