import { model, Schema } from "mongoose"

let userSchema = Schema({
    name: { type: String, required: [true, "name is required."], trim: true },
    email: { type: String, required: [true, "email is required."], unique: true, lowercase: true, trim: true },
    password: { type: String, required: [true, "password is required."], select: false },
}, { timestamps: true })

let User = model("User", userSchema)
export default User
