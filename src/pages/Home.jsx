import api from "../api";
import React, { useState, useEffect } from "react";
import { FaShoppingCart, FaBox, FaCheckCircle, FaTimesCircle, FaClock } from "react-icons/fa";

export default function Home() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/dashboard");
        setDashboard(res.data);
      } catch (error) {
        console.error("Dashboard API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <h4 className="text-secondary">Loading Dashboard...</h4>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <header
        className="text-white py-5 text-center"
        style={{
          background: "linear-gradient(135deg, #0d6efd, #6610f2)",
        }}
      >
        <div className="container">
          <h1 className="fw-bold">NetSuite ↔ Shopify Sync Dashboard</h1>
          <p className="lead opacity-75">
            Real-time integration monitoring & analytics
          </p>
        </div>
      </header>

      {/* Stats Section */}
      <section className="container my-5">
        <div className="row g-4">

          {/* Shopify Orders */}
          <div className="col-md-4">
            <div className="card stat-card border-0 shadow-lg h-100 text-center p-4">
              <FaShoppingCart size={35} className="text-primary mb-3" />
              <h2 className="fw-bold text-dark">
                {dashboard?.orderCount || 0}
              </h2>
              <p className="text-muted">Shopify Orders</p>
            </div>
          </div>

          {/* NetSuite Items */}
          <div className="col-md-4">
            <div className="card stat-card border-0 shadow-lg h-100 text-center p-4">
              <FaBox size={35} className="text-warning mb-3" />
              <h2 className="fw-bold text-dark">
                {dashboard?.productCount || 0}
              </h2>
              <p className="text-muted">NetSuite Items</p>
            </div>
          </div>

          {/* Success */}
          <div className="col-md-4">
            <div className="card stat-card border-0 shadow-lg h-100 text-center p-4">
              <FaCheckCircle size={35} className="text-success mb-3" />
              <h2 className="fw-bold text-success">
                {dashboard?.syncedOrderCount || 0}
              </h2>
              <p className="text-muted">Successfully Synced</p>
            </div>
          </div>

          {/* Failed */}
          <div className="col-md-4">
            <div className="card stat-card border-0 shadow-lg h-100 text-center p-4">
              <FaTimesCircle size={35} className="text-danger mb-3" />
              <h2 className="fw-bold text-danger">
                {dashboard?.failedSyncCount || 0}
              </h2>
              <p className="text-muted">Failed Syncs</p>
            </div>
          </div>

          {/* Last Sync */}
          <div className="col-md-4">
            <div className="card stat-card border-0 shadow-lg h-100 text-center p-4">
              <FaClock size={35} className="text-info mb-3" />
              <h5 className="fw-bold">Last Sync Time</h5>
              <p className="text-muted">
                {dashboard?.lastSyncTime
                  ? new Date(dashboard.lastSyncTime).toLocaleString()
                  : "Never"}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Custom Styling */}
      <style>
        {`
          .stat-card {
            border-radius: 15px;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 35px rgba(0,0,0,0.1);
          }
        `}
      </style>
    </>
  );
}
