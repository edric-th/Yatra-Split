import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import api, { errMsg } from "../api"

const CreateTrip = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: "", destination: "", startDate: "", endDate: "" })
  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post("/trip", form)
      toast.success("Trip created.")
      navigate(`/trip/${res.data.result._id}`)
    } catch (error) {
      toast.error(errMsg(error))
    }
  }

  return (
    <div className="container page narrow">
      <h1>New trip</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="field">
          <label htmlFor="name">Trip name</label>
          <input id="name" value={form.name} onChange={change("name")} required />
        </div>
        <div className="field">
          <label htmlFor="destination">Destination</label>
          <input id="destination" value={form.destination} onChange={change("destination")} required />
        </div>
        <div className="field">
          <label htmlFor="startDate">Start date</label>
          <input id="startDate" type="date" value={form.startDate} onChange={change("startDate")} />
        </div>
        <div className="field">
          <label htmlFor="endDate">End date</label>
          <input id="endDate" type="date" value={form.endDate} onChange={change("endDate")} />
        </div>
        <button className="btn">Create trip</button>
      </form>
    </div>
  )
}

export default CreateTrip
