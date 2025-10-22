const siswaArray = require("./Data/Siswa");
const { VERSI, PENANGGUNG_JAWAB } = require("./config/aplikasi");
const tentukanKategori = require("./logic/LogikaKategori");
const TampilkanBiodata = require("./logic/TampilkanBiodata");

console.log("=== BIODATA SISWA ===");

siswaArray.forEach((Siswa) => {
  const kategori = tentukanKategori(Siswa.tahunlulus);
  TampilkanBiodata(Siswa, kategori); 
  console.log(""); 
});

console.log("=== INFO APLIKASI ===");
console.log(`Versi             : ${VERSI}`);
console.log(`Penanggung Jawab   : ${PENANGGUNG_JAWAB}`);
