// Import modul bawaan Node.js
const fs = require("fs");

// 1. Buat object data film baru
const filmBaru = {
    judul: "Agak LAen",
    tahun: 2024,
    genre: "Horor, Komedi"
};
const filmBaru2 = {
    judul: "Habibie & Ainun",
    tahun: 2012,
    genre: "Drama, Romantis"
}

const filmBaru3 = {
    judul:"Dilan 1990",
    tahun:2018,
    genre:"Romantis"
}

// 2. Baca isi file film.json
let data = fs.readFileSync("film.json", "utf-8"); 

// 3. Ubah isi file dari JSON ke array JavaScript
let daftarFilm = JSON.parse(data);

// 4. Tambahkan object film baru ke array
daftarFilm.push(filmBaru, filmBaru2, filmBaru3);

// 5. Simpan ulang ke file JSON
fs.writeFileSync("film.json", JSON.stringify(daftarFilm, null, 2));

// 6. Tampilkan seluruh daftar film ke terminal
console.log("Daftar Film:");
daftarFilm.forEach((film, i) => {
  console.log(`${i + 1}. ${film.judul} (${film.tahun}) - ${film.genre}`);
});
