const mongoose = require('mongoose');


const instructorSchema = new mongoose.Schema({
    name: String,
    yearOfExperience: Number,
    email: {
        type: String,
        required: true,
        unique: true
    }
});

const instructor = mongoose.model('Instructor', instructorSchema);


module.exports = instructor;