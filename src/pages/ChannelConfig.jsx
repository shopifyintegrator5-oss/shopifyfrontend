import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../api"; // Your axios/fetch instance

function ChannelConfig() {
  const { id } = useParams(); // get ID from route param
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    channelType: "",
    name: "",
    email: "",
    phoneNumber: "",
    userName: "",
    syncOrders: false,
    syncInventory: false,
    syncProducts: false,
    oauthConsumerKey: "",
    oauthConsumerSecret: "",
    oauthToken: "",
    oauthTokenSecret: "",
    oauthSignatureMethod: "HMAC-SHA256",
    realm: ""
  });

  // Fetch existing data if ID is present
  useEffect(() => {
    if (id) {
      setLoading(true);
      api
        .get(`/channels/${id}`) // Adjust endpoint to your backend
        .then((res) => {
          setFormData({
            ...formData,
            ...res.data
          });
        })
        .catch((err) => console.error("Error fetching channel:", err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      // Update existing channel
      api
        .put(`/channels/${id}`, formData)
        .then(() => console.log("Channel updated:", formData))
        .catch((err) => console.error(err));
    } else {
      // Create new channel
      api
        .post("/channels", formData)
        .then(() => console.log("Channel created:", formData))
        .catch((err) => console.error(err));
    }
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return (
    <>
      <header className="bg-primary text-white py-4 text-center">
        <div className="container">
          <h1 className="fw-bold">{id ? "Edit Channel" : "Create Channel"}</h1>
          <p className="lead">
            Manage channel details, sync settings, and OAuth credentials.
          </p>
        </div>
      </header>

      <section className="container mt-5">
        <form
          className="row g-4 shadow p-4 rounded bg-light"
          onSubmit={handleSubmit}
        >
          {/* Left Column */}
          <div className="col-md-6">
            <h4 className="mb-3">Channel Info</h4>
            <div className="mb-3">
              <label className="form-label">Channel Type</label>
              <select
                className="form-select"
                name="channelType"
                value={formData.channelType}
                onChange={handleChange}
              >
                <option value="">Select Channel</option>
                <option value="netsuite">NetSuite</option>
                <option value="shopify">Shopify</option>
                <option value="magento">Magento</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                className="form-control"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone</label>
              <input
                className="form-control"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">User Name</label>
              <input
                className="form-control"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
              />
            </div>

            <h4 className="mt-4 mb-3">Sync Settings</h4>
            {["Orders", "Inventory", "Products"].map((syncField) => {
              const key = `sync${syncField}`;
              return (
                <div className="form-check" key={key}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name={key}
                    checked={formData[key]}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">Sync {syncField}</label>
                </div>
              );
            })}
          </div>

          {/* Right Column for NetSuite OAuth */}
          {formData.channelType === "netsuite" && (
            <div className="col-md-6">
              <h4 className="mb-3">NetSuite OAuth 1.0 Config</h4>
              {[
                { label: "Consumer Key", name: "oauthConsumerKey" },
                { label: "Consumer Secret", name: "oauthConsumerSecret" },
                { label: "Token", name: "oauthToken" },
                { label: "Token Secret", name: "oauthTokenSecret" },
                { label: "Signature Method", name: "oauthSignatureMethod" },
                { label: "Realm", name: "realm" }
              ].map((field) => (
                <div className="mb-3" key={field.name}>
                  <label className="form-label">{field.label}</label>
                  <input
                    className="form-control"
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="col-12 text-center mt-4">
            <button type="submit" className="btn btn-success px-5">
              {id ? "Update Channel" : "Save Configuration"}
            </button>
          </div>
        </form>
      </section>
    </>
  );
}

export default ChannelConfig;
