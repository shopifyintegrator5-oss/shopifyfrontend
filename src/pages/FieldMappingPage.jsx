import api from "../api";
import { Link } from "react-router-dom";
import React, { useEffect, useState, useMemo } from "react";

function FieldMappingPage() {
  const [channels, setChannels] = useState([]);
  const [selectedChannelId, setSelectedChannelId] = useState("");
  const [mappings, setMappings] = useState([]);
  const [loading, setLoading] = useState(false);

  /* ================= FETCH CHANNELS ================= */
  useEffect(() => {
    const fetchChannels = async () => {
      try {
        const res = await api.get("/channels");
        const data = res.data || [];

        setChannels(data);

        // Auto-select first channel (enterprise safe)
        if (data.length > 0) {
          setSelectedChannelId(data[0].id);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchChannels();
  }, []);

  /* ================= FETCH MAPPINGS ================= */
  useEffect(() => {
    if (!selectedChannelId) return;

    const fetchMappings = async () => {
      try {
        setLoading(true);
        const res = await api.get(
          `/channels/${selectedChannelId}/field-mappings`
        );
        setMappings(res.data || []);
      } catch (err) {
        console.error(err);
        setMappings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMappings();
  }, [selectedChannelId]);

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this mapping?"))
      return;

    try {
      await api.delete(`/field-mappings/${id}`);
      setMappings(prev => prev.filter(m => m.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete mapping.");
    }
  };

  /* ================= KPI CALCULATIONS ================= */
  const stats = useMemo(() => {
    const total = mappings.length;
    const required = mappings.filter(m => m.required).length;
    const optional = total - required;

    return { total, required, optional };
  }, [mappings]);

  return (
    <div className="bg-light min-vh-100">

      {/* ===== Enterprise Header ===== */}
      <div className="bg-white border-bottom shadow-sm py-4 mb-4">
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <h4 className="fw-bold mb-1">Field Mapping Management</h4>
            <small className="text-muted">
              Configure system-to-system data transformations
            </small>
          </div>

          <Link
            to="create"
            className={`btn btn-primary px-4 ${
              !selectedChannelId ? "disabled" : ""
            }`}
          >
            + New Mapping
          </Link>
        </div>
      </div>

      <div className="container">

        {/* ===== Channel Selector Card ===== */}
        <div className="card border-0 shadow-sm rounded-4 mb-4">
          <div className="card-body">
            <div className="row align-items-end">
              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Select Channel
                </label>
                <select
                  className="form-select"
                  value={selectedChannelId}
                  onChange={(e) => setSelectedChannelId(e.target.value)}
                >
                  <option value="">-- Select Channel --</option>
                  {channels.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.channelType})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* ===== KPI CARDS ===== */}
        {selectedChannelId && (
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4 text-center p-3">
                <h6 className="text-muted">Total Mappings</h6>
                <h3 className="fw-bold">{stats.total}</h3>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4 text-center p-3">
                <h6 className="text-muted">Required Fields</h6>
                <h3 className="fw-bold text-success">
                  {stats.required}
                </h3>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4 text-center p-3">
                <h6 className="text-muted">Optional Fields</h6>
                <h3 className="fw-bold text-secondary">
                  {stats.optional}
                </h3>
              </div>
            </div>
          </div>
        )}

        {/* ===== MAPPINGS TABLE ===== */}
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-0">

            {!selectedChannelId ? (
              <div className="text-center py-5 text-muted">
                Please select a channel to view mappings.
              </div>
            ) : loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" />
              </div>
            ) : mappings.length === 0 ? (
              <div className="text-center py-5 text-muted">
                No mappings configured for this channel.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th>
                      <th>Entity</th>
                      <th>Source Field</th>
                      <th>Target Field</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mappings.map(m => (
                      <tr key={m.id}>
                        <td className="fw-semibold">{m.id}</td>
                        <td>{m.entityType}</td>
                        <td>{m.shopifyField}</td>
                        <td>{m.netsuiteField}</td>
                        <td>
                          <span
                            className={`badge ${
                              m.required
                                ? "bg-success"
                                : "bg-secondary"
                            }`}
                          >
                            {m.required
                              ? "Required"
                              : "Optional"}
                          </span>
                        </td>
                        <td className="text-end">
                          <Link
                            to={`edit/${m.id}`}
                            className="btn btn-outline-primary btn-sm me-2"
                          >
                            Edit
                          </Link>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(m.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default FieldMappingPage;
