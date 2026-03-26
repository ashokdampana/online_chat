
import { Link } from "react-router-dom"

const NotFound = () => {
  return (
    <div>
        <h2>Not Found - 404</h2>
        <p>page does not exist. Return to <Link to='/'>Home</Link> .</p>
    </div>
  )
}

export default NotFound