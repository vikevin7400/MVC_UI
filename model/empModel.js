const { default: mongoose } = require("mongoose");
const { connectDB } = require("../db");

connectDB()

const empSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    sal:{
        type:Number,
        min:12900,
        required:true
    },
    dept:{
         type:String,
        enum: ["it","acc","sale"],
        required :true
    }
},{timestamps:true})

const empModel = mongoose.model("emp",empSchema)

module.exports = empModel