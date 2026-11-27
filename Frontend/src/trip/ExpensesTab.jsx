import { useState } from "react"
import { toast } from "react-toastify"
import api, { errMsg } from "../api"
import { CATEGORIES, formatDate, money } from "../config"

const ExpensesTab = ({ trip, expenses, reload }) => {
  const everyone = trip.members.map((m) => m._id)
  const nameOf = (id) => trip.members.find((m) => m._id === id)?.name || "Unknown"
  const empty = { title: "", amount: "", category: "Food", paidBy: everyone[0], splitAmong: everyone }
  const [form, setForm] = useState(empty)

  const toggle = (id) => {
    const has = form.splitAmong.includes(id)
    setForm({ ...form, splitAmong: has ? form.splitAmong.filter((x) => x !== id) : [...form.splitAmong, id] })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post("/expense", { ...form, trip: trip._id })
      setForm(empty)
      reload()
    } catch (error) {
      toast.error(errMsg(error))
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.delete(`/expense/${id}`)
      reload()
    } catch (error) {
      toast.error(errMsg(error))
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="form box">
        <div className="row">
          <input placeholder="What was it for?" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input type="number" min="1" step="0.01" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} aria-label="Category">
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="row">
          <label>Paid by
            <select value={form.paidBy} onChange={(e) => setForm({ ...form, paidBy: e.target.value })}>
              {trip.members.map((m) => <option key={m._id} value={m._id}>{m.name}</option>)}
            </select>
          </label>
        </div>
        <div className="row">
          <span>Split between:</span>
          {trip.members.map((m) => (
            <label key={m._id}><input type="checkbox" checked={form.splitAmong.includes(m._id)} onChange={() => toggle(m._id)} /> {m.name}</label>
          ))}
        </div>
        <button className="btn">Add expense</button>
      </form>

      {expenses.length === 0 ? <p className="muted">No expenses yet.</p> : (
        <table>
          <thead><tr><th>What</th><th>Paid by</th><th>Split</th><th className="right">Amount</th><th></th></tr></thead>
          <tbody>
            {expenses.map((e) => (
              <tr key={e._id}>
                <td>{e.title}<br /><span className="small muted">{e.category} | {formatDate(e.date)}</span></td>
                <td>{nameOf(e.paidBy)}</td>
                <td>{e.splitAmong.length === everyone.length ? "Everyone" : e.splitAmong.map(nameOf).join(", ")}</td>
                <td className="right">{money(e.amount)}</td>
                <td><button className="link-button danger" onClick={() => handleDelete(e._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default ExpensesTab
