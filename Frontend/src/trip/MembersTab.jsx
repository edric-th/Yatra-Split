import { useState } from "react"
import { toast } from "react-toastify"
import api, { errMsg } from "../api"

const MembersTab = ({ trip, isOwner, reload }) => {
  const [name, setName] = useState("")

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      await api.post(`/trip/${trip._id}/member`, { name })
      setName("")
      reload()
    } catch (error) {
      toast.error(errMsg(error))
    }
  }

  const handleRemove = async (memberId) => {
    try {
      await api.delete(`/trip/${trip._id}/member/${memberId}`)
      reload()
    } catch (error) {
      toast.error(errMsg(error))
    }
  }

  return (
    <div>
      <p className="box">Invite code: <strong>{trip.inviteCode}</strong> <span className="muted small">(friends with an account can join from My trips)</span></p>

      <ul>
        {trip.members.map((m) => (
          <li key={m._id}>
            {m.name} {!m.user && <span className="muted small">(guest)</span>}{" "}
            {isOwner && String(m.user) !== String(trip.owner) && (
              <button className="link-button danger" onClick={() => handleRemove(m._id)}>Remove</button>
            )}
          </li>
        ))}
      </ul>

      <form onSubmit={handleAdd} className="row">
        <input placeholder="Add a guest without an account" value={name} onChange={(e) => setName(e.target.value)} required />
        <button className="btn secondary">Add guest</button>
      </form>
    </div>
  )
}

export default MembersTab
