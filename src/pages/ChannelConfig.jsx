import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api";

function ChannelConfig() {
  const { id } = useParams();
  const navigate = useNavigate();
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

  /* ================= FETCH ================= */
  // useEffect(() => {
  //   if (!id) return;

  //   setLoading(true);
  //   api.get(`/channels/${id}`)
  //     .then(res => setFormData(res.data))
  //     .catch(err => console.error(err))
  //     .finally(() => setLoading(false));
  // }, [id]);

  useEffect(() => {
    if (!id) return;
  
    const fetchChannel = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/channels/${id}`);
  
        const data = res.data || {};
  
        setFormData(prev => ({
          ...prev,
          ...data,
          channelType: normalizeChannelType(data.channelType)
        }));
  
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
  
    fetchChannel();
  }, [id]);
  
  
  const normalizeChannelType = (type) => {
    if (!type) return "";
  
    const map = {
      netsuite: "NetSuite",
      shopify: "Shopify",
      magento: "Magento"
    };
  
    return map[type.toLowerCase()] || "";
  };
  

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  /* ================= HANDLE SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (id) {
        await api.put(`/channels/${id}`, formData);
      } else {
        await api.post("/channels", formData);
      }
      navigate("/channels");
    } catch (err) {
      console.error(err);
      alert("Failed to save channel configuration.");
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <h5 className="text-secondary">Loading configuration...</h5>
      </div>
    );
  }

  return (
    <>
      {/* ================= HEADER ================= */}
      <header
        className="text-white py-5 text-center shadow-sm"
        style={{
          background: "linear-gradient(135deg, #0d6efd, #4e73df)"
        }}
      >
        <div className="container">
          <h1 className="fw-bold display-6">
            {id ? "Edit Channel Configuration" : "Create New Channel"}
          </h1>
          <p className="lead opacity-75">
            Configure integration settings, synchronization rules and credentials
          </p>
        </div>
      </header>

      {/* ================= MAIN FORM ================= */}
      <section className="container my-5">
        <form onSubmit={handleSubmit}>

          <div className="row g-4">

            {/* ================= LEFT COLUMN ================= */}
            <div className="col-lg-6">

              {/* Channel Info Card */}
              <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4">
                  <h5 className="fw-semibold mb-4 text-primary">
                    Channel Information
                  </h5>

                  <div className="mb-3">
                    <label className="form-label">Channel Type</label>
                    <select
                      className="form-select"
                      name="channelType"
                      value={formData.channelType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Channel</option>
                      <option value="NetSuite">NetSuite</option>
                      <option value="Shopify">Shopify</option>
                      <option value="Magento">Magento</option>
                    </select>
                  </div>

                  {["name", "email", "phoneNumber", "userName"].map(field => (
                    <div className="mb-3" key={field}>
                      <label className="form-label text-capitalize">
                        {field === "phoneNumber" ? "Phone Number" : field}
                      </label>
                      <input
                        className="form-control"
                        name={field}
                        value={formData[field] || ""}
                        onChange={handleChange}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Sync Settings Card */}
              <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <h5 className="fw-semibold mb-4 text-success">
                    Synchronization Settings
                  </h5>

                  {["Orders", "Inventory", "Products"].map(sync => {
                    const key = `sync${sync}`;
                    return (
                      <div className="form-check form-switch mb-3" key={key}>
                        <input
                          className="form-check-input"
                          type="checkbox"
                          name={key}
                          checked={formData[key] || false}
                          onChange={handleChange}
                        />
                        <label className="form-check-label">
                          Enable {sync} Sync
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* ================= RIGHT COLUMN ================= */}
            <div className="col-lg-6">

              {formData.channelType === "NetSuite" && (
                <div className="card border-0 shadow-sm rounded-4">
                  <div className="card-body p-4">
                    <h5 className="fw-semibold mb-4 text-info">
                      NetSuite OAuth 1.0 Credentials
                    </h5>

                    {[
                      { label: "Consumer Key", name: "oauthConsumerKey" },
                      { label: "Consumer Secret", name: "oauthConsumerSecret" },
                      { label: "Token", name: "oauthToken" },
                      { label: "Token Secret", name: "oauthTokenSecret" },
                      { label: "Signature Method", name: "oauthSignatureMethod" },
                      { label: "Realm", name: "realm" }
                    ].map(field => (
                      <div className="mb-3" key={field.name}>
                        <label className="form-label">
                          {field.label}
                        </label>
                        <input
                          className="form-control"
                          name={field.name}
                          value={formData[field.name] || ""}
                          onChange={handleChange}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>

          {/* ================= ACTION BAR ================= */}
          <div className="d-flex justify-content-end mt-5">
            <Link
              to="/channels"
              className="btn btn-outline-secondary me-3 px-4"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="btn btn-primary px-5 shadow-sm"
            >
              {id ? "Update Channel" : "Create Channel"}
            </button>
          </div>

        </form>
      </section>

      {/* ================= ENTERPRISE STYLING ================= */}
      <style>
        {`
          .card {
            border-radius: 18px;
          }

          .form-control:focus,
          .form-select:focus {
            box-shadow: 0 0 0 0.15rem rgba(13,110,253,.25);
            border-color: #0d6efd;
          }

          .btn:hover {
            transform: translateY(-1px);
            transition: all 0.2s ease;
          }
        `}
      </style>
    </>
  );
}

export default ChannelConfig;
