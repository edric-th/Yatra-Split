import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Home = () => {
  const { user } = useAuth()
  return (
    <div className="container page">
      <h1>Plan the trek. Split the bill.</h1>
      <p className="muted">Build a day-by-day itinerary, log who paid for what, and see exactly who owes whom at the end of the trip.</p>
      <div className="row">
        {user
          ? <Link className="btn" to="/trip">Go to my trips</Link>
          : <><Link className="btn" to="/register">Get started</Link><Link className="btn secondary" to="/login">Log in</Link></>}
      </div>
    </div>
  )
}

export default Home
