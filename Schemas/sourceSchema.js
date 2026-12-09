const mongoose = require("mongoose");

const sourceSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Source name is required"]
    },
    website: {
        type: String,
        required: true
    },
    feedUrl: {
        type: String,
        required: [true, "API or RSS URL is required"],
        unique: true
    },
    sourceType: {
        type: String,
        enum: ["API", "RSS"],
        default: "RSS"
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const sourceModel = mongoose.model("NewsSources", sourceSchema);
module.exports = sourceModel;
