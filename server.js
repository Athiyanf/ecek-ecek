const express=require('express');
const bodyParser=require('body-parser');
const cors=require('cors');
const produkRoutes=require('./routes/produkRoutes.js')

const app=express()
app.use(cors());
app.use(bodyParser.json());

app.use('/api/products',produkRoutes)

const PORT=4000;
app.listen (PORT, ()=>{
    console.log(`server berjalan di http://localhost:${PORT}`)
    
})