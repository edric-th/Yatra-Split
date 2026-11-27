import { useState } from "react"
import { toast } from "react-toastify"
import api, { errMsg } from "../api"
import { money } from "../config"

const ItineraryTab = ({ trip, reload }) => {
  const empty = { day: 1, title: "", place: "", estCost: "" }
  const [form, setForm] = useState(empty)
  const stops = [...trip.stops].sort((a, b) => a.day - b.day)
  const estimate = stops.reduce((sum, s) => sum + (s.estCost || 0), 0)

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post(`/trip/${trip._id}/stop`, { ...form, estCost: Number(form.estCost) || 0 })
      setForm({ ...empty, day: form.day })
      reload()
    } catch (error) {
      toast.error(errMsg(error))
    }
  }

  const handleDelete = async (stopId) => {
    try {
      await api.delete(`/trip/${trip._id}/stop/${stopId}`)
      reload()
    } catch (error) {
      toast.error(errMsg(error))
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="form box">
        <div className="row">
          <input type="number" min="1" value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} aria-label="Day" style={{ width: 80 }} />
          <input placeholder="Plan for the day" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input placeholder="Place" value={form.place} onChange={(e) => setForm({ ...form, place: e.target.value })} />
          <input type="number" min="0" placeholder="Est. cost" value={form.estCost} onChange={(e) => setForm({ ...form, estCost: e.target.value })} />
          <button className="btn">Add stop</button>
        </div>
      </form>

      {stops.length === 0 ? <p className="muted">No stops planned yet.</p> : (
        <>
          <table>
            <tbody>
              {stops.map((s) => (
                <tr key={s._id}>
                  <td>Day {s.day}</td>
                  <td>{s.title}<br /><span className="small muted">{s.place}</span></td>
                  <td className="right">{money(s.estCost)}</td>
                  <td><button className="link-button danger" onClick={() => handleDelete(s._id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="right">Estimated total: <strong>{money(estimate)}</strong></p>
        </>
      )}
    </div>
  )
}

export default ItineraryTab
