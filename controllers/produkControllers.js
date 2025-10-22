const db=require('../db.js');

exports.createProduk=(req,res)=>{
    const {nama,harga,stok}=req.body
db.query(
    'insert into produk(nama,harga,stok)values (?,?,?)',
    [nama,harga,stok],
    (err,result)=>{
        if(err) return res.status(500).json({error:err.message})
        res.json({message:'produk berhasil ditambahkan',id:result.insertId})
     }
    )
}

exports.getAllproduk=(req,res)=>{
    db.query(
        'select*from produk',
        (err,result)=>{
        if(err) return res.status(500).json({error:err.message})
        res.json(result)
        }
    )
}

exports.getProdukById=(req,res)=>{
    const {id}=req.params;
    db.query(
        'select*from produk where id=?',
        [id],
       (err,result)=>{
        if(err) return res.status(500).json({error:err.message})
        if(result.length ===0)
            return res.status(400).json({message:'produk tidak ditemukan'})
        res.json(result[0])
       }
    
    )
}

exports.updateProduk=(req,res)=>{
    const {id}=req.params
    const{nama,harga,stok}=req.body

db.query(
    'update produk set nama=?,harga=?, stok=? where id=?',
    [nama,harga,stok,id],
    (err,result)=>{
        if(err) return res.status(500).json({error:err.message})
        res.json({message:'produk berhasil di update'})

        }
    )
}

exports.deleteProduk=(req,res)=>{
    const{id}=req.params

    db.query(
        'delete from produk where id=?',
        [id],
        (err,result)=>{
            if(err) return res.status(500).json({error:err.message})
            res.json({message:'produk berhasil di hapus'})

        }
    )
}