import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import api, { errMsg } from "../api"
import { formatDate } from "../config"

const MyTrips = () => {
  const navigate = useNavigate()
  const [trips, setTrips] = useState(null)
  const [code, setCode] = useState("")

  useEffect(() => {
    api.get("/trip")
      .then((res) => setTrips(res.data.result))
      .catch((error) => { toast.error(errMsg(error)); setTrips([]) })
  }, [])

  const handleJoin = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post("/trip/join", { code })
      navigate(`/trip/${res.data.result._id}`)
    } catch (error) {
      toast.error(errMsg(error))
    }
  }

  return (
    <div className="container page">
      <div className="between">
        <h1>My trips</h1>
        <Link className="btn" to="/trip/create">New trip</Link>
      </div>

      <form onSubmit={handleJoin} className="row">
        <input placeholder="Have an invite code?" value={code} onChange={(e) => setCode(e.target.value)} aria-label="Invite code" />
        <button className="btn secondary">Join trip</button>
      </form>

      {trips === null ? <p className="muted">Loading...</p> : trips.length === 0 ? (
        <p>No trips yet. Create one or join with a code.</p>
      ) : (
        <div className="grid">
          {trips.map((t) => (
            <Link key={t._id} to={`/trip/${t._id}`} className="card">
              <h2>{t.name}</h2>
              <p className="muted">{t.destination}</p>
              <p className="small muted">{formatDate(t.startDate)} {t.endDate && `to ${formatDate(t.endDate)}`}</p>
              <p className="small">{t.members.length} travellers</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyTrips
