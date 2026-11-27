import { useCallback, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify"
import api, { errMsg } from "../api"
import { useAuth } from "../context/AuthContext"
import { formatDate, money } from "../config"
import ExpensesTab from "./ExpensesTab"
import SettleTab from "./SettleTab"
import ItineraryTab from "./ItineraryTab"
import MembersTab from "./MembersTab"

const TABS = ["Expenses", "Settle up", "Itinerary", "Members"]

const TripDetail = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [trip, setTrip] = useState(null)
  const [expenses, setExpenses] = useState([])
  const [summary, setSummary] = useState(null)
  const [tab, setTab] = useState("Expenses")

  // one reload after every change keeps the trip, expenses and summary in sync
  const reload = useCallback(async () => {
    try {
      const [t, e, s] = await Promise.all([
        api.get(`/trip/${id}`),
        api.get("/expense", { params: { trip: id } }),
        api.get(`/trip/${id}/summary`),
      ])
      setTrip(t.data.result)
      setExpenses(e.data.result)
      setSummary(s.data.result)
    } catch (error) {
      toast.error(errMsg(error))
      navigate("/trip")
    }
  }, [id, navigate])

  useEffect(() => { reload() }, [reload])

  const handleDelete = async () => {
    if (!window.confirm("Delete this trip and all its expenses?")) return
    try {
      await api.delete(`/trip/${id}`)
      toast.success("Trip deleted.")
      navigate("/trip")
    } catch (error) {
      toast.error(errMsg(error))
    }
  }

  if (!trip || !summary) return <p className="container page muted">Loading...</p>
  const isOwner = String(trip.owner) === String(user._id)

  return (
    <div className="container page">
      <div className="between">
        <div>
          <h1>{trip.name}</h1>
          <p className="muted">{trip.destination} {trip.startDate && `| ${formatDate(trip.startDate)}`} {trip.endDate && `to ${formatDate(trip.endDate)}`}</p>
        </div>
        <div className="right">
          <p className="price">{money(summary.total)}</p>
          <p className="small muted">spent so far</p>
        </div>
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>

      {tab === "Expenses" && <ExpensesTab trip={trip} expenses={expenses} reload={reload} />}
      {tab === "Settle up" && <SettleTab summary={summary} />}
      {tab === "Itinerary" && <ItineraryTab trip={trip} reload={reload} />}
      {tab === "Members" && <MembersTab trip={trip} isOwner={isOwner} reload={reload} />}

      {isOwner && <p><button className="link-button danger" onClick={handleDelete}>Delete this trip</button></p>}
    </div>
  )
}

export default TripDetail
