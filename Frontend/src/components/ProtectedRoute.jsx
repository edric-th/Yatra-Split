import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

// <ProtectedRoute> sends visitors who are not logged in to the login page
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <p className="container page muted">Loading...</p>
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  return children
}

export default ProtectedRoute
