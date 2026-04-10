import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../pages/AuthContext";
import React, { useContext } from "react";

export default function NavBar() {
  const { isLoggedIn, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `nav-link ${isActive ? "active fw-bold text-warning" : ""}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          ⚡ E-Commerce Integrator
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            {isLoggedIn ? (
              <>
                <li className="nav-item">
                  <NavLink className={navLinkClass} to="/" end>
                    Home
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className={navLinkClass} to="/orders">
                    Orders
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className={navLinkClass} to="/products">
                    Products
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className={navLinkClass} to="/integrations">
                    Integrations
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className={navLinkClass} to="/log">
                    View Logs
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className={navLinkClass} to="/mapping">
                    Custom Mapping
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className={navLinkClass} to="/settings">
                    Settings
                  </NavLink>
                </li>

                <li className="nav-item">
                  <button
                    onClick={handleLogout}
                    className="btn btn-sm btn-outline-warning ms-lg-3"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className={navLinkClass} to="/login">
                    Login
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    className="btn btn-sm btn-warning ms-lg-2"
                    to="/register"
                  >
                    Register
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
