import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { errMsg } from "../api"
import { useAuth } from "../context/AuthContext"

const Register = () => {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const change = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await register(form)
      navigate("/trip", { replace: true })
    } catch (error) {
      toast.error(errMsg(error))
    }
  }

  return (
    <div className="container page narrow">
      <h1>Create an account</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" value={form.name} onChange={change("name")} required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={form.email} onChange={change("email")} required />
        </div>
        <div className="field">
          <label htmlFor="password">Password (6+ characters)</label>
          <input id="password" type="password" value={form.password} onChange={change("password")} required minLength={6} />
        </div>
        <button className="btn">Register</button>
      </form>
      <p>Already have an account? <Link to="/login">Log in</Link>.</p>
    </div>
  )
}

export default Register
