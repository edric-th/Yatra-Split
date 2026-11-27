import { Router } from "express"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import User from "../schema/userSchema.js"
import { secretKey } from "../constant.js"
import { protect } from "../middleware/auth.js"
import { fail } from "../utils/helpers.js"

let authRoute = Router()

const makeToken = (user) => jwt.sign({ id: user._id }, secretKey, { expiresIn: "7d" })
const publicUser = (user) => {
    const { password, ...rest } = user.toObject()
    return rest
}

authRoute.post("/register", async (req, res) => {
    const { name, email, password } = req.body
    if (!password || password.length < 6) throw fail("Password must be at least 6 characters.")

    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) })
    res.status(201).json({ success: true, message: "Account created.", token: makeToken(user), result: publicUser(user) })
})

authRoute.post("/login", async (req, res) => {
    const { email, password } = req.body
    const user = await User.findOne({ email: String(email || "").toLowerCase().trim() }).select("+password")

    const ok = user && password && await bcrypt.compare(password, user.password)
    if (!ok) throw fail("Wrong email or password.", 401)

    res.json({ success: true, message: "Logged in.", token: makeToken(user), result: publicUser(user) })
})

authRoute.get("/me", protect, (req, res) => {
    res.json({ success: true, message: "Profile fetched.", result: req.user })
})

export default authRoute
