function TampilkanBiodata(Siswa, kategori) {
  console.log(`nama                       : ${Siswa.nama}`);
  console.log(`umur                       : ${Siswa.umur}`);
  console.log(`asal                       : ${Siswa.asal}`);
  console.log(`sekolah                    : ${Siswa.sekolah}`);
  console.log(`tahunlulus                 : ${Siswa.tahunlulus}`);
  console.log(`kategori                   : ${kategori}`);
}

module.exports = TampilkanBiodata;

