import api from "../api";
import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";

function FieldMappingPage() {

  const [channels, setChannels] = useState([]);
  const [selectedChannelId, setSelectedChannelId] = useState("");
  const [mappings, setMappings] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch all channels
  useEffect(() => {
    const fetchChannels = async () => {
      try {
        const res = await api.get("/channels");
        const data = res.data;

        setChannels(data);

        // default select NetSuite channel
        const netsuite = data.find(
          (c) => c.channelType === "netsuite"
        );

        if (netsuite) {
          setSelectedChannelId(netsuite.id);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchChannels();
  }, []);

  // 🔹 Fetch mappings when channel changes
  useEffect(() => {
    if (!selectedChannelId) return;

    const fetchMappings = async () => {
      try {
        setLoading(true);
        const res = await api.get(
          `/channels/${selectedChannelId}/field-mappings`
        );
        setMappings(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMappings();
  }, [selectedChannelId]);

  return (
    <>
      {/* Header */}
      <header className="bg-primary text-white py-4 text-center">
        <div className="container">
          <h1 className="fw-bold">Field Mappings</h1>
          <p className="lead">
            Shopify → NetSuite Field Mapping Configuration
          </p>
        </div>
      </header>

      {/* Filters */}
      <section className="container mt-4">
        <div className="row align-items-center">
          <div className="col-md-4">
            <label className="form-label fw-bold">
              Select Channel
            </label>
            <select
              className="form-select"
              value={selectedChannelId}
              onChange={(e) => setSelectedChannelId(e.target.value)}
            >
              <option value="">-- Select Channel --</option>
              {channels.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.channelType})
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-8 text-end mt-3 mt-md-0">
            <Link
              to="create"
              className={`btn btn-success ${
                !selectedChannelId ? "disabled" : ""
              }`}
            >
              + Create Field Mapping
            </Link>
          </div>
        </div>
      </section>

      {/* Table */}
      <section className="container mt-4">
        {loading ? (
          <p className="text-center">Loading mappings...</p>
        ) : mappings.length === 0 ? (
          <p className="text-center text-muted">
            No mappings found for selected channel
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-bordered shadow-sm">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Entity</th>
                  <th>Shopify Field</th>
                  <th>NetSuite Field</th>
                  <th>Required</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {mappings.map((m) => (
                  <tr key={m.id}>
                    <td>{m.id}</td>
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
                        {m.required ? "YES" : "NO"}
                      </span>
                    </td>
                    <td className="d-flex gap-1">
                      <Link
                        to={`edit/${m.id}`}
                        className="btn btn-warning btn-sm"
                      >
                        Edit
                      </Link>
                      <button className="btn btn-danger btn-sm">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

export default FieldMappingPage;
