import { Link } from "react-router-dom"
import './index.css'
function Navbar(){
  return(
    <nav className="navbar">
      <div className="container navbar-content">

        <div className="logo">Rinex</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/programs">Programs</Link>
          <Link to="/about">About</Link>
          <Link to="/careers">Careers</Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar