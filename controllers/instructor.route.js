const express = require("express");
const router = express.Router();
const Instructor = require('../models/Instructor');

router.get('/', async(req, res)=>{
    try{
    const allInstructors = await Instructor.find()
    res.render('all-instructors.ejs', {allInstructors : allInstructors})
    }
    catch(err){
        console.log(err)
    }
});

router.get('/new', async(req,res)=>{
    res.render('create-instructor.ejs')
});

router.post('/', async(req, res)=>{
    try{
        const createdInstructor = await Instructor.create(req.body)
        res.redirect('/instructors')
    }
    catch(err){
        console.log(err)
    }
});

router.get('/:id', async(req, res)=>{
    try{
        const instructor = await Instructor.findById(req.params.id)
          res.render('show-instructors.ejs', { instructor })
    } catch (err) {
        console.log(err)
    }
});


module.exports = router;
