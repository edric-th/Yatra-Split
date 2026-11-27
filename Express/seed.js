// npm run seed
// creates a demo account and one sample trip with expenses (only if there are no users yet)

import "dotenv/config"
import bcrypt from "bcrypt"
import mongoose from "mongoose"
import connectToDb from "./src/connectToDb.js"
import User from "./src/schema/userSchema.js"
import Trip from "./src/schema/tripSchema.js"
import Expense from "./src/schema/expenseSchema.js"

await connectToDb()

if (await User.countDocuments()) {
    console.log("users already exist, skipped")
} else {
    const demo = await User.create({ name: "Demo", email: "demo@yatra.com", password: await bcrypt.hash("demo123", 10) })

    const trip = await Trip.create({
        name: "Annapurna Base Camp", destination: "Annapurna, Nepal",
        startDate: "2026-12-10", endDate: "2026-12-20",
        owner: demo._id, inviteCode: "DEMO01",
        members: [{ name: "Demo", user: demo._id }, { name: "Sita" }, { name: "Ram" }],
        stops: [
            { day: 1, title: "Drive to Nayapul", place: "Pokhara", estCost: 1500 },
            { day: 2, title: "Trek to Ghorepani", place: "Ghorepani", estCost: 3000 },
            { day: 3, title: "Poon Hill sunrise", place: "Poon Hill", estCost: 0 },
        ],
    })

    const [a, b, c] = trip.members.map((m) => m._id)
    await Expense.insertMany([
        { trip: trip._id, title: "TIMS and ACAP permits", amount: 6000, category: "Permits", paidBy: a, splitAmong: [a, b, c] },
        { trip: trip._id, title: "Jeep to Nayapul", amount: 4500, category: "Transport", paidBy: b, splitAmong: [a, b, c] },
        { trip: trip._id, title: "Teahouse dinner", amount: 2400, category: "Food", paidBy: c, splitAmong: [a, c] },
    ])

    console.log("demo user: demo@yatra.com / demo123")
    console.log("sample trip added, invite code DEMO01")
}

await mongoose.disconnect()
