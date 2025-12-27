import React, { useState , useContext}  from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
 import api from "../api"; 


function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login } = useContext(AuthContext);
  
 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
try {
    const res = await api.post("/auth/login",{"username" : formData.email ,"password" : formData.password})  // Authorization header is auto added 🎉
      .catch((err) => console.error(err));
    console.log("Login submitted:", res);
    console.log("Token:", res.data.token);
   if (res.data.token!=null){
    //   const fakeToken = "my-secret-token"; // from backend in real apps
      login(res.data.token);
      navigate("/orders"); // redirect after login
    } else {
      alert("Invalid username or password");
    }
}catch(error){}
  };

  return (
    <>
      <header className="bg-primary text-white py-4 text-center">
        <div className="container">
          <h1 className="fw-bold">Login</h1>
          <p className="lead">Access your account to manage channels and orders.</p>
        </div>
      </header>

      <section className="container mt-5 d-flex justify-content-center">
        <form
          className="shadow p-4 rounded bg-light col-md-5"
          onSubmit={handleSubmit}
        >
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="text"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-success w-100">
            Login
          </button>

          <p className="text-center mt-3">
            Don’t have an account?{" "}
            <Link to="/register" className="text-primary">
              Register
            </Link>
          </p>
        </form>
      </section>
    </>
  );
}

export default Login;
