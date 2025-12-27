import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

function ViewChannel() {
  const { id } = useParams();
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchChannel = async () => {
      try {
        const res = await api.get(`/channels/${id}`);
                console.log("Error fetching channel:", res.data);

        setChannel(res.data);
      } catch (err) {
        console.error("Error fetching channel:", err);
        setError("Failed to load channel details.");
      } finally {
        setLoading(false);
      }
    };
    fetchChannel();
  }, [id]);

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (error)
    return (
      <div className="text-center text-danger mt-5 fw-bold">{error}</div>
    );
  if (!channel)
    return <div className="text-center mt-5">No channel data found.</div>;

  return (
    <>
      <header className="bg-primary text-white py-4 text-center">
        <div className="container">
          <h1 className="fw-bold">Channel Details</h1>
          <p className="lead">View complete configuration of the channel.</p>
        </div>
      </header>

      <section className="container mt-5">
        <div className="card shadow p-4 rounded">
          <h3 className="text-primary mb-4">{channel.name}</h3>

          <div className="row">
            {/* Channel Info */}
            <div className="col-md-6">
              <h5 className="mb-3">Channel Info</h5>
              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  <strong>Type:</strong> {channel.type}
                </li>
                <li className="list-group-item">
                  <strong>Email:</strong> {channel.email || "—"}
                </li>
                <li className="list-group-item">
                  <strong>Phone:</strong> {channel.phoneNumber || "—"}
                </li>
                <li className="list-group-item">
                  <strong>User Name:</strong> {channel.userName || "—"}
                </li>
              </ul>

              <h5 className="mt-4 mb-3">Sync Settings</h5>
              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  <strong>Sync Orders:</strong>{" "}
                  {channel.syncOrders ? "✅ Enabled" : "❌ Disabled"}
                </li>
                <li className="list-group-item">
                  <strong>Sync Inventory:</strong>{" "}
                  {channel.syncInventory ? "✅ Enabled" : "❌ Disabled"}
                </li>
                <li className="list-group-item">
                  <strong>Sync Products:</strong>{" "}
                  {channel.syncProducts ? "✅ Enabled" : "❌ Disabled"}
                </li>
              </ul>
            </div>

            {/* OAuth Details */}
            <div className="col-md-6">
              {channel.type === "NetSuite" ? (
                <>
                  <h5 className="mb-3 text-success">OAuth 1.0 (NetSuite)</h5>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                      <strong>Consumer Key:</strong>{" "}
                      {channel.oauthConsumerKey || "—"}
                    </li>
                    <li className="list-group-item">
                      <strong>Consumer Secret:</strong>{" "}
                      {channel.oauthConsumerSecret ? "••••••••" : "—"}
                    </li>
                    <li className="list-group-item">
                      <strong>Token:</strong>{" "}
                      {channel.oauthToken ? "••••••••" : "—"}
                    </li>
                    <li className="list-group-item">
                      <strong>Token Secret:</strong>{" "}
                      {channel.oauthTokenSecret ? "••••••••" : "—"}
                    </li>
                    <li className="list-group-item">
                      <strong>Realm:</strong> {channel.realm || "—"}
                    </li>
                    <li className="list-group-item">
                      <strong>Signature Method:</strong>{" "}
                      {channel.oauthSignatureMethod}
                    </li>
                  </ul>
                </>
              ) : (
                <>
                  <h5 className="mb-3 text-info">Shopify Channel</h5>
                  <div className="alert alert-info">
                    Shopify channel uses a secure backend OAuth 2.0 connection.
                    No credentials are stored in frontend.
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="text-center mt-4">
            <Link to="/channels" className="btn btn-secondary me-2">
              Back to Channels
            </Link>
            <Link
              to={`/channels/edit/${channel.id}`}
              className="btn btn-primary"
            >
              Edit Channel
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default ViewChannel;
