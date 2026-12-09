const mongoose = require("mongoose");

const reportSchema = mongoose.Schema({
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
    reason: {
        type: String,
        required: [true, "Reason is required"]
    },
    status: {
        type: String,
        enum: ["pending", "reviewed", "dismissed"],
        default: "pending"
    }
}, { timestamps: true });

const reportModel = mongoose.model("Reports", reportSchema);
module.exports = reportModel;
