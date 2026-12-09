const mongoose = require("mongoose");

const bookmarkSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true
    },
    articleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Articles",
        required: true
    }
}, { timestamps: true });

// Prevents the same user from bookmarking the exact same article twice
bookmarkSchema.index({ userId: 1, articleId: 1 }, { unique: true });

const bookmarkModel = mongoose.model("Bookmarks", bookmarkSchema);
module.exports = bookmarkModel;
