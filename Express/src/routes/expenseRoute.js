import { Router } from "express"
import Expense from "../schema/expenseSchema.js"
import { protect } from "../middleware/auth.js"
import { fail, getTrip } from "../utils/helpers.js"

let expenseRoute = Router()
expenseRoute.use(protect)

// GET /expense?trip=<tripId>
expenseRoute
    .route("/")
    .get(async (req, res) => {
        const trip = await getTrip(req.query.trip, req.user)
        let result = await Expense.find({ trip: trip._id }).sort({ date: -1, _id: -1 })
        res.status(200).json({ success: true, message: "Expenses read successfully", result: result })
    })
    .post(async (req, res) => {
        const trip = await getTrip(req.body.trip, req.user)
        const { title, amount, category, paidBy, splitAmong, date } = req.body

        // paidBy and splitAmong must be members of this same trip
        const ids = trip.members.map((m) => String(m._id))
        if (!ids.includes(String(paidBy))) throw fail("Choose who paid.")
        if (!Array.isArray(splitAmong) || splitAmong.length === 0) throw fail("Choose at least one person to split with.")
        if (!splitAmong.every((id) => ids.includes(String(id)))) throw fail("Someone in the split is not on this trip.")

        let result = await Expense.create({
            trip: trip._id, title, amount: Number(amount), category, paidBy,
            splitAmong: [...new Set(splitAmong.map(String))],
            date: date || undefined,
        })
        res.status(201).json({ success: true, message: "Expense added successfully.", result: result })
    })

expenseRoute.delete("/:id", async (req, res) => {
    let expense = await Expense.findById(req.params.id)
    if (!expense) throw fail("Expense not found.", 404)
    await getTrip(expense.trip, req.user) // only members of the trip can delete
    await expense.deleteOne()
    res.status(200).json({ success: true, message: "Expense deleted successfully", result: expense })
})

export default expenseRoute
