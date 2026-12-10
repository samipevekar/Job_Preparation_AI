import mongoose from "mongoose";

/**
 * User Schema
*/
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "Username already taken"],
        required: true
    },
    email: {
        type: String,
        unique: [true, "Account already exist with this email address"],
        required: true
    },
    password: {
        type: String,
        required: true
    }
}, {
    timestamps: true
})


const userModel = mongoose.model('users', userSchema)

export default userModel