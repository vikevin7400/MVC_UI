const express = require('express');
const router = require('./router/empRouter');
// changes 1.0
const methodOverride = require('method-override');

const app = express()

app.use(express.json())

// 2.
app.set("view engine","ejs")
app.use(express.urlencoded({extended:true}))

// changes 2.0
app.use(methodOverride("_method"))

app.use("/",router)

app.listen(3000,()=>{
    console.log("running...");
    
})