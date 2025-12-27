import api from "../api";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function CreateFieldMapping() {

  const navigate = useNavigate();

  const [channels, setChannels] = useState([]);
  const [channelId, setChannelId] = useState(null);
 
  const [form, setForm] = useState({
    entityType: "ORDER",
    shopifyField: "",
    netsuiteField: "",
    transformation: "NONE",
    required: false,
  });

  // 🔹 Fetch channels and auto-pick NetSuite channel
  useEffect(() => {
    const fetchChannels = async () => {
      try {
        const response = await api.get("/channels");
        const data = response.data;

        setChannels(data);

        const netsuiteChannel = data.find(
          (c) => c.channelType === "netsuite"
        );

        if (netsuiteChannel) {
          setChannelId(netsuiteChannel.id);
        }

      } catch (err) {
        console.error(err);
      }
    };

    fetchChannels();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!channelId) {
      alert("NetSuite channel not found");
      return;
    }

    await api.post(
      `/channels/${channelId}/field-mappings`,
      form
    );

    navigate(-1);
  };

  return (
    <>
      <header className="bg-primary text-white py-4 text-center">
        <h1>Create Field Mapping</h1>
      </header>

      <section className="container mt-4">
        <form onSubmit={handleSubmit} className="card shadow p-4">

          <div className="mb-3">
            <label className="form-label">Entity Type</label>
            <select
              name="entityType"
              className="form-select"
              value={form.entityType}
              onChange={handleChange}
            >
              <option value="ORDER">ORDER</option>
              <option value="CUSTOMER">CUSTOMER</option>
              <option value="PRODUCT">PRODUCT</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Shopify Field</label>
            <input
              name="shopifyField"
              className="form-control"
              placeholder="billing_address.first_name"
              value={form.shopifyField}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">NetSuite Field</label>
            <input
              name="netsuiteField"
              className="form-control"
              placeholder="firstname"
              value={form.netsuiteField}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Transformation</label>
            <select
              name="transformation"
              className="form-select"
              value={form.transformation}
              onChange={handleChange}
            >
              <option value="NONE">NONE</option>
              <option value="UPPERCASE">UPPERCASE</option>
              <option value="LOWERCASE">LOWERCASE</option>
              <option value="DATE">DATE</option>
            </select>
          </div>

          <div className="form-check mb-3">
            <input
              type="checkbox"
              name="required"
              className="form-check-input"
              checked={form.required}
              onChange={handleChange}
            />
            <label className="form-check-label">Required</label>
          </div>

          <button className="btn btn-success">
            Save Mapping
          </button>
        </form>
      </section>
    </>
  );
}

export default CreateFieldMapping;
