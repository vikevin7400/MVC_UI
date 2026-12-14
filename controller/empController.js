const empModel = require('../model/empModel');
const displayEmp = async (req,resp) => {
    try {
        const result = await empModel.find()
        // 1.
        resp.render("home",{result})                                                  
    } catch (error) {
        console.log(error); 
    }
}
// 3. 
const addEmp = async (req,resp) => {
    try {
        const {name,sal,dept} = req.body
        await empModel.create({name,sal,dept})
        resp.redirect("/")
    } catch (error) {
        console.log(error);
    }
}
const addForm = async (req,resp)=>{
    resp.render('add')
}
// changes 2.0
const deleteEmployee = async (req,resp) => {
    try {
        await empModel.findByIdAndDelete(req.params.id)
        resp.redirect("/")
    } catch (error) {
        console.log(error);
    }
}

// changes 4.0
const editForm = async (req,resp) => {
    try {
        const result = await empModel.findById(req.params.id)
        resp.render("edit",{result})
    } catch (error) {
        console.log(error);
    }
}

// changes 7.0
const editEmp = async (req,resp) => {
    try {
        await empModel.findByIdAndUpdate(req.params.id, req.body)
        resp.redirect("/")
    } catch (error) {
        console.log(error);
    }
}
module.exports = {displayEmp, addEmp,addForm, deleteEmployee, editForm, editEmp}