
function tentukanKategori(tahunlulus) {
  // Jika tahun lulus sebelum 2019
  if (tahunlulus < 2019) {
    return "Lulus Sebelum Covid";
  }
  // Jika tahun lulus antara 2019 - 2021
  else if (tahunlulus >= 2019 && tahunlulus <= 2021) {
    return "Lulus Saat Covid";
  }
  // Jika tahun lulus setelah 2021
  else {
    return "Lulus Setelah Covid";
  }
}

module.exports = tentukanKategori;