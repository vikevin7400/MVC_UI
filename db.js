const mongoose = require('mongoose');

const connectDB =()=>{
    mongoose.connect("mongodb://localhost:27017/k2_mvc").then(() => {
        console.log("connected...");
        
    }).catch((err) => {
        console.log("error");
        
    });

}
module.exports = {connectDB}