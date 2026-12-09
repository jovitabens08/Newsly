const mongoose = require("mongoose");

const historySchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true
    },
    articleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Articles",
        required: true
    },
    readAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

const historyModel = mongoose.model("ReadingHistory", historySchema);
module.exports = historyModel;
