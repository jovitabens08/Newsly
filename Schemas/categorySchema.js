const mongoose = require("mongoose");

const categorySchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Category name is required"],
        unique: true
    },
    description: {
        type: String,
        default: ""
    }
}, { timestamps: true });

const categoryModel = mongoose.model("Categories", categorySchema);
module.exports = categoryModel;
