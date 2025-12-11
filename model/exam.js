//create a mongoose schema and model for exams
const mongoose = require('mongoose');

const examSchema = new mongoose.Schema({  
    subject: { type: String, required: true },
    year: { type: Number, required: true },
     
    totalMarks: { type: Number, required: true, min: 0 , max: 100 },
});

module .exports = mongoose.model('Exam', examSchema);