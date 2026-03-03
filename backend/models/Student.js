const mongoose = require('mongoose'); // This line is missing!


const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    course: { type: String, required: true },
    grade: { type: Number, required: true }
}, { 
    timestamps: true,
    // --- ADD THESE TWO LINES TO FIX UNDEFINED ---
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// The virtual logic
studentSchema.virtual('status').get(function() {
    if (this.grade < 75) return "Fail";
    if (this.grade >= 76 && this.grade <= 89) return "Passed";
    if (this.grade >= 90 && this.grade <= 94) return "With Honor";
    if (this.grade >= 95 && this.grade <= 97) return "With High Honor";
    if (this.grade >= 98 && this.grade <= 100) return "With Highest Honor";
    return "N/A";
});

module.exports = mongoose.model('Student', studentSchema);