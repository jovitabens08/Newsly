const mongoose = require("mongoose");

const articleSchema = mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"]
    },
    description: {
        type: String,
        default: ""
    },
    content: {
        type: String,
        default: ""
    },
    imageUrl: {
        type: String,
        default: ""
    },
    sourceName: {
        type: String,
        default: "Unknown"
    },
    author: {
        type: String,
        default: "Staff Writer"
    },
    category: {
        type: String,
        required: [true, "Category is required"],
    },
    url: {
        type: String,
        required: [true, "Article URL is required"],
        unique: true
    },
    publishedAt: {
        type: Date,
        default: Date.now
    },
    summary: {
        type: String,
        default: ""
    }
}, { timestamps: true });

const articleModel = mongoose.model("Articles", articleSchema);
module.exports = articleModel;
