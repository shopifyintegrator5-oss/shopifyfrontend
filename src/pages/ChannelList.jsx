import api from "../api"; 
import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";

function ChannelList() {
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchChannels = async () => {
      try {
        const response = await api.get("/channels");
        setChannels(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
  useEffect(() => {
    fetchChannels();
  }, []);

    const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    try {
      await api.delete(`/channels/${id}`);
      alert("Deleted successfully");

      // Refresh list
      fetchChannels();

      // OR Optimistic update (faster UX)
      // setMappings(prev => prev.filter(item => item.id !== id));

    } catch (err) {
      console.error(err);
      alert("Failed to delete record");
    }
  };


  if (loading) {
    return <p className="text-center mt-5">Loading channels...</p>;
  }

  return (
    <>
      {/* Header */}
      <header className="bg-primary text-white py-4 text-center">
        <div className="container">
          <h1 className="fw-bold">Channels</h1>
          <p className="lead">Manage and configure all your connected channels.</p>
        </div>
      </header>

      {/* Table Section */}
      <section className="container mt-5">
        <div className="d-flex justify-content-end mb-3">
          <Link to="create" className="btn btn-success">
            + Add Channel
          </Link>
        </div>

        <div className="table-responsive">
          <table className="table table-striped table-bordered align-middle shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th className="d-none d-md-table-cell">Email</th>
                <th className="d-none d-md-table-cell">Phone</th>
                <th>User Name</th>
                <th>Sync Orders</th>
                <th className="d-none d-lg-table-cell">Sync Inventory</th>
                <th className="d-none d-lg-table-cell">Sync Products</th>
                <th className="d-none d-xl-table-cell">Realm</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {channels.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td className="d-none d-md-table-cell">{c.email}</td>
                  <td className="d-none d-md-table-cell">{c.phoneNumber}</td>
                  <td>{c.userName}</td>
                  <td>
                    <span className={`badge ${c.syncOrders ? "bg-success" : "bg-secondary"}`}>
                      {c.syncOrders ? "ON" : "OFF"}
                    </span>
                  </td>
                  <td className="d-none d-lg-table-cell">
                    <span className={`badge ${c.syncInventory ? "bg-success" : "bg-secondary"}`}>
                      {c.syncInventory ? "ON" : "OFF"}
                    </span>
                  </td>
                  <td className="d-none d-lg-table-cell">
                    <span className={`badge ${c.syncProducts ? "bg-success" : "bg-secondary"}`}>
                      {c.syncProducts ? "ON" : "OFF"}
                    </span>
                  </td>
                  <td className="d-none d-xl-table-cell">{c.realm}</td>
                  <td className="d-flex flex-wrap gap-1">
                    <Link to={`/channels/${c.id}`} className="btn btn-info btn-sm">View</Link>
                    <Link to={`edit/${c.id}`} className="btn btn-warning btn-sm">Edit</Link>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)} >Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default ChannelList;
