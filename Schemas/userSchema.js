const mongoose = require('mongoose');
let userSchema = mongoose.Schema({
    name:{
        type:String,
        required: [true,"Name is required"]
    },
    email:{
        type:String,
        required: [true, "Email is required"],
        unique: true
    },
    password:{
        type:String,
        required: [true,"Password is required"]
    },
    role:{
        type: String,
        enum: ["user","admin"],
        required:[true, "Role Field is mandatory"],
        default: "user"
    },
    isActive:{
        type: Boolean,
        default: true
    }
},{timestamps: true});

let userModel = mongoose.model("Users",userSchema);

module.exports = userModel;