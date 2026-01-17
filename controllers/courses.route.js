const express = require("express");
const router = express.Router();
const Course = require('../models/Courses');
const Instructor = require('../models/Instructor');

router.get("/", async (req, res) => {
  const courses = await Course.find().populate("instructor");
  res.render("all-courses.ejs", { courses });
});

router.get("/new", async (req, res) => {
  const instructors = await Instructor.find(); 
  res.render("create-course.ejs", { instructors });
});

router.post("/", async (req, res) => {
  try {
    await Course.create(req.body);
    res.redirect("/courses");
  } catch (err) {
    console.log(err);
  }
});

router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id).populate("instructor");
  res.render("show-course.ejs", { course });
});

router.get("/edit/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  const instructors = await Instructor.find();
  res.render("edit-course.ejs", { course, instructors });
});

router.post("/update/:id", async (req, res) => {
  try {
    await Course.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/courses/" + req.params.id);
  } catch (err) {
    console.log(err);
  }
});

router.post("/delete/:id", async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.redirect("/courses");
  } catch (err) {
    console.log(err);
  }
});

router.post("/:id/reviews", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.send("Course not found");

    course.reviews.push(req.body);

    await course.save();
    res.redirect("/courses/" + req.params.id);
  } catch (err) {
    console.log(err);
    res.send("Error adding review");
  }
});

module.exports = router;