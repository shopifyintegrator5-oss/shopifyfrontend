import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import api from "../api";

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", formData);

      const token = res?.data?.token;

      if (token) {
        login(token);
        navigate("/orders");
      } else {
        setError("Invalid username or password");
      }

    } catch (err) {
      console.error("Login Error:", err);
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <header className="bg-primary text-white py-4 text-center">
        <div className="container">
          <h1 className="fw-bold">Login</h1>
          <p className="lead">
            Access your account to manage channels and orders.
          </p>
        </div>
      </header>

      <section className="container mt-5 d-flex justify-content-center">
        <form
          className="shadow-lg p-4 rounded bg-white col-md-5"
          onSubmit={handleSubmit}
        >
          {error && (
            <div className="alert alert-danger text-center">
              {error}
            </div>
          )}

          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              name="username"
              className="form-control"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-success w-100"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center mt-3">
            Don’t have an account?{" "}
            <Link to="/register" className="text-primary fw-semibold">
              Register
            </Link>
          </p>
        </form>
      </section>
    </>
  );
}

export default Login;
