import api from "../api";
import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";

function ChannelList() {
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchChannels = async () => {
    setLoading(true);
    try {
      const response = await api.get("/channels");
      setChannels(response.data || []);
    } catch (err) {
      console.error("Error fetching channels:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChannels();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this channel?"))
      return;

    try {
      await api.delete(`/channels/${id}`);
      fetchChannels();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete channel.");
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <h5 className="text-secondary">Loading channels...</h5>
      </div>
    );
  }

  return (
    <>
      {/* Enterprise Gradient Header */}
      <header
        className="text-white py-4 text-center"
        style={{
          background: "linear-gradient(135deg, #0d6efd, #6610f2)",
        }}
      >
        <div className="container">
          <h1 className="fw-bold">Channel Management</h1>
          <p className="lead opacity-75">
            Configure and manage all connected integration channels
          </p>
        </div>
      </header>

      {/* Table Section */}
      <section className="container my-5">
        <div className="card border-0 shadow-lg rounded-4">
          <div className="card-body p-4">

            {/* Top Bar */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold mb-0">Connected Channels</h4>
              <Link to="create" className="btn btn-primary px-4">
                + Add Channel
              </Link>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>User Name</th>
                    <th>Orders</th>
                    <th>Inventory</th>
                    <th>Products</th>
                    <th>Realm</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {channels.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="text-center text-muted py-4">
                        No channels found
                      </td>
                    </tr>
                  ) : (
                    channels.map((c) => (
                      <tr key={c.id}>
                        <td className="fw-semibold">{c.id}</td>
                        <td>{c.name}</td>
                        <td>{c.email}</td>
                        <td>{c.userName}</td>

                        <td>
                          <span className={`badge ${c.syncOrders ? "bg-success" : "bg-secondary"}`}>
                            {c.syncOrders ? "ON" : "OFF"}
                          </span>
                        </td>

                        <td>
                          <span className={`badge ${c.syncInventory ? "bg-success" : "bg-secondary"}`}>
                            {c.syncInventory ? "ON" : "OFF"}
                          </span>
                        </td>

                        <td>
                          <span className={`badge ${c.syncProducts ? "bg-success" : "bg-secondary"}`}>
                            {c.syncProducts ? "ON" : "OFF"}
                          </span>
                        </td>

                        <td>{c.realm}</td>

                        <td className="text-center">
                          <Link
                            to={`/channels/${c.id}`}
                            className="btn btn-outline-info btn-sm me-2"
                          >
                            View
                          </Link>

                          <Link
                            to={`/integrations/edit/${c.id}`}
                            className="btn btn-outline-warning btn-sm me-2"
                          >
                            Edit
                          </Link>

                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(c.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </section>

      {/* Enterprise Styling */}
      <style>
        {`
          .card {
            border-radius: 20px;
          }

          .table-hover tbody tr:hover {
            background-color: #f4f6f9;
            transition: 0.2s ease-in-out;
          }

          .btn:hover {
            transform: translateY(-1px);
            transition: 0.2s ease;
          }
        `}
      </style>
    </>
  );
}

export default ChannelList;
