const mysql=require("mysql2");

const db=mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password:'root',
    database:'ruang_baca'
})

db.connect((err)=>{
    if(err) throw err;
    console.log('koneksi database berhasil!');
    
})

module.exports=db;