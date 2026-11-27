import { model, Schema } from "mongoose"

let tripSchema = Schema({
    name: { type: String, required: [true, "trip name is required."], trim: true },
    destination: { type: String, required: [true, "destination is required."], trim: true },
    startDate: Date,
    endDate: Date,
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    inviteCode: { type: String, unique: true },
    // a member is a name, linked to a user only if that person has an account (guests have none)
    members: [{
        name: { type: String, required: [true, "member name is required."], trim: true },
        user: { type: Schema.Types.ObjectId, ref: "User" },
    }],
    stops: [{
        day: { type: Number, default: 1, min: 1 },
        title: { type: String, required: [true, "stop title is required."], trim: true },
        place: { type: String, trim: true },
        estCost: { type: Number, default: 0, min: 0 },
    }],
}, { timestamps: true })

let Trip = model("Trip", tripSchema)
export default Trip
