const mongoose = require("mongoose");

let articleSchema = new mongoose.Schema({
    title:{
        type: String,
        required: [true, "Title is required"]
    },
    description: String,
    imageUrl: String,
    sourceName: String,
    author: String,
    category:{
        type: String,
        required: [true, "Category is required"]
    },
    url:{
        type: String,
        required: true,
        unique: true 
    },
    publishedAt: Date,
    summary:{
        type: String,
        default: ""
    }
},{ timestamps: true });

let articleModel = mongoose.model("Articles", articleSchema);

module.exports = articleModel;