import { Router } from "express"
import crypto from "crypto"
import Trip from "../schema/tripSchema.js"
import Expense from "../schema/expenseSchema.js"
import { protect } from "../middleware/auth.js"
import { fail, getTrip } from "../utils/helpers.js"
import { calculate } from "../utils/settle.js"

let tripRoute = Router()
tripRoute.use(protect) // every trip route needs a login

const makeCode = () => crypto.randomBytes(3).toString("hex").toUpperCase()
const onlyOwner = (trip, user) => {
    if (String(trip.owner) !== String(user._id)) throw fail("Only the trip owner can do this.", 403)
}

tripRoute
    .route("/")
    .get(async (req, res) => {
        let result = await Trip.find({ "members.user": req.user._id }).sort({ _id: -1 })
        res.status(200).json({ success: true, message: "Trips read successfully", result: result })
    })
    .post(async (req, res) => {
        const { name, destination, startDate, endDate } = req.body
        let result = await Trip.create({
            name, destination, startDate: startDate || undefined, endDate: endDate || undefined,
            owner: req.user._id,
            inviteCode: makeCode(),
            members: [{ name: req.user.name, user: req.user._id }],
        })
        res.status(201).json({ success: true, message: "Trip created successfully.", result: result })
    })

// must stay above "/:id" or "join" would be read as an id
tripRoute.post("/join", async (req, res) => {
    const trip = await Trip.findOne({ inviteCode: String(req.body.code || "").toUpperCase().trim() })
    if (!trip) throw fail("No trip found for that code.", 404)

    if (!trip.members.some((m) => String(m.user) === String(req.user._id))) {
        trip.members.push({ name: req.user.name, user: req.user._id })
        await trip.save()
    }
    res.status(200).json({ success: true, message: "Joined the trip.", result: trip })
})

tripRoute
    .route("/:id")
    .get(async (req, res) => {
        let result = await getTrip(req.params.id, req.user)
        res.status(200).json({ success: true, message: "Trip read successfully", result: result })
    })
    .delete(async (req, res) => {
        const trip = await getTrip(req.params.id, req.user)
        onlyOwner(trip, req.user)
        await Expense.deleteMany({ trip: trip._id })
        await trip.deleteOne()
        res.status(200).json({ success: true, message: "Trip deleted successfully", result: trip })
    })

// guests are people without an account, they still take part in the split
tripRoute.post("/:id/member", async (req, res) => {
    const trip = await getTrip(req.params.id, req.user)
    trip.members.push({ name: req.body.name })
    await trip.save()
    res.status(201).json({ success: true, message: "Member added.", result: trip })
})

tripRoute.delete("/:id/member/:memberId", async (req, res) => {
    const trip = await getTrip(req.params.id, req.user)
    onlyOwner(trip, req.user)

    const member = trip.members.id(req.params.memberId)
    if (!member) throw fail("Member not found.", 404)
    if (String(member.user) === String(trip.owner)) throw fail("The owner cannot be removed.")

    const used = await Expense.exists({
        trip: trip._id,
        $or: [{ paidBy: member._id }, { splitAmong: member._id }],
    })
    if (used) throw fail("This member is part of some expenses. Delete those expenses first.")

    member.deleteOne()
    await trip.save()
    res.status(200).json({ success: true, message: "Member removed.", result: trip })
})

tripRoute.post("/:id/stop", async (req, res) => {
    const trip = await getTrip(req.params.id, req.user)
    trip.stops.push(req.body)
    await trip.save()
    res.status(201).json({ success: true, message: "Stop added.", result: trip })
})

tripRoute.delete("/:id/stop/:stopId", async (req, res) => {
    const trip = await getTrip(req.params.id, req.user)
    const stop = trip.stops.id(req.params.stopId)
    if (!stop) throw fail("Stop not found.", 404)
    stop.deleteOne()
    await trip.save()
    res.status(200).json({ success: true, message: "Stop removed.", result: trip })
})

// total spent, spending per category, who is owed what and who should pay whom
tripRoute.get("/:id/summary", async (req, res) => {
    const trip = await getTrip(req.params.id, req.user)
    const expenses = await Expense.find({ trip: trip._id })

    const byCategory = {}
    let total = 0
    expenses.forEach((e) => {
        total += e.amount
        byCategory[e.category] = (byCategory[e.category] || 0) + e.amount
    })

    const { balances, transfers } = calculate(trip.members, expenses)
    res.status(200).json({
        success: true,
        message: "Summary read successfully",
        result: { total, byCategory, balances, transfers },
    })
})

export default tripRoute
