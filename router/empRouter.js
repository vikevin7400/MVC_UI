const express = require('express');
const { displayEmp, addForm, addEmp, deleteEmployee, editForm, editEmp} = require('../controller/empController');

const router  = express.Router()

router.get("/",displayEmp)

// 4.
router.get("/addForm",addForm)
router.post("/add",addEmp)

// changes 3.0
router.delete("/delete/:id", deleteEmployee)

// changes 5.0
router.get("/edit/:id",editForm)

// changes 8.0
router.patch("/edit/:id", editEmp)

module.exports = router 