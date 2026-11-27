import { Link } from "react-router-dom"

const NotFound = () => (
  <div className="container page">
    <h1>Page not found</h1>
    <p><Link to="/">Back to home</Link></p>
  </div>
)

export default NotFound
