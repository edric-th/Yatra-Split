import { model, Schema } from "mongoose"

export const CATEGORIES = ["Food", "Stay", "Transport", "Permits", "Gear", "Other"]

let expenseSchema = Schema({
    trip: { type: Schema.Types.ObjectId, ref: "Trip", required: true },
    title: { type: String, required: [true, "title is required."], trim: true },
    amount: { type: Number, required: [true, "amount is required."], min: [1, "amount must be at least 1."] },
    category: { type: String, enum: CATEGORIES, default: "Other" },
    // both point to ids inside trip.members
    paidBy: { type: Schema.Types.ObjectId, required: true },
    splitAmong: { type: [Schema.Types.ObjectId], required: true },
    date: { type: Date, default: Date.now },
}, { timestamps: true })

let Expense = model("Expense", expenseSchema)
export default Expense
