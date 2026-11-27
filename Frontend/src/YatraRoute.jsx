import { Route, Routes } from "react-router-dom"
import ProtectedRoute from "./components/ProtectedRoute"
import Home from "./pages/Home"
import NotFound from "./pages/NotFound"
import Login from "./user/Login"
import Register from "./user/Register"
import MyTrips from "./trip/MyTrips"
import CreateTrip from "./trip/CreateTrip"
import TripDetail from "./trip/TripDetail"

const YatraRoute = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    <Route path="/trip" element={<ProtectedRoute><MyTrips /></ProtectedRoute>} />
    <Route path="/trip/create" element={<ProtectedRoute><CreateTrip /></ProtectedRoute>} />
    <Route path="/trip/:id" element={<ProtectedRoute><TripDetail /></ProtectedRoute>} />

    <Route path="*" element={<NotFound />} />
  </Routes>
)

export default YatraRoute
