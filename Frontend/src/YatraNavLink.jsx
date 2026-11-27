import { Link, NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "./context/AuthContext"
import { APP_NAME } from "./config"

const YatraNavLink = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">{APP_NAME}</Link>
        <nav className="nav">
          {user ? (
            <>
              <NavLink to="/trip">My trips</NavLink>
              <NavLink to="/trip/create">New trip</NavLink>
              <button className="link-button" onClick={handleLogout}>Log out ({user.name})</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Log in</NavLink>
              <NavLink to="/register">Register</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default YatraNavLink
