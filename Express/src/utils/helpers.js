import Trip from "../schema/tripSchema.js"

export const fail = (message, status = 400) => Object.assign(new Error(message), { status })

// loads a trip and makes sure the logged in user is one of its members
export const getTrip = async (id, user) => {
    const trip = await Trip.findById(id)
    if (!trip) throw fail("Trip not found.", 404)
    if (!trip.members.some((m) => String(m.user) === String(user._id))) {
        throw fail("You are not part of this trip.", 403)
    }
    return trip
}
