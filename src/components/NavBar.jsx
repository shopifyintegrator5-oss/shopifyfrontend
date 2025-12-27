import { Link } from "react-router-dom";
import { AuthContext } from "../pages/AuthContext";
import React, { useContext } from "react";



export default function NavBar() {
    const { isLoggedIn, logout } = useContext(AuthContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          ⚡ E-Commerce Integrator
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {isLoggedIn ? ( 
              <>
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/orders">Orders</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/products">Products</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/integrations">Integrations</Link></li>
           <li className="nav-item"><Link className="nav-link" to="/log">ViewLogs</Link></li>
           <li className="nav-item"><Link className="nav-link" to="/mapping">custommapping</Link></li>

            <li className="nav-item"><Link className="nav-link" to="/settings">Settings</Link></li>
              </>
            ):(
          <>
            <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/register">Register</Link></li>
            
          </>)}
          </ul>
        </div>
      </div>
    </nav>
  );
}
