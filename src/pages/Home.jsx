 import api from "../api"; 
import React, { useState, useEffect } from "react";


export default function Home() {
   let [home, sethome] = useState(null)
   const [response,setresponse]  =useState(null)
  useEffect(() => {
    
  home=  api.get("/home")  // Authorization header is auto added 🎉
      .catch((err) => console.error(err));
    const res=  home.data;
    setresponse(res);
    console.log("res=="+res);
   
  }, [])
  
  return (
    <>
      <header className="bg-primary text-white py-5 text-center">
        <div className="container">
          <h1 className="fw-bold">Welcome, Guest</h1>
          <p className="lead">Manage, sync & automate across all e-commerce platforms.</p>
        </div>
      </header>

      <section className="container mt-5">
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="p-4 bg-white shadow-sm stat-card">
              <h3 className="fw-bold">{response!=null?response.orderCount:""}</h3>
              <p>Orders Synced</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 bg-white shadow-sm stat-card">
              <h3 className="fw-bold">{response!=null?response.productCount:""}</h3>
              <p>Products Managed</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 bg-white shadow-sm stat-card">
              <h3 className="fw-bold">4</h3>
              <p>Active Integrations</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
