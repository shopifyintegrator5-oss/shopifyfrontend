import api from "../api";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function CreateFieldMapping() {
  const navigate = useNavigate();

  const [channels, setChannels] = useState([]);
  const [channelId, setChannelId] = useState("");

  const [loadingChannels, setLoadingChannels] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    entityType: "ORDER",
    shopifyField: "",
    netsuiteField: "",
    transformation: "NONE",
    required: false,
  });

  const [errors, setErrors] = useState({});

  /* ================= FETCH CHANNELS ================= */
  useEffect(() => {
    const fetchChannels = async () => {
      try {
        const response = await api.get("/channels");
        const data = response.data || [];

        setChannels(data);

        // Auto-select first channel safely
        if (data.length > 0) {
          setChannelId(data[0].id);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingChannels(false);
      }
    };

    fetchChannels();
  }, []);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  /* ================= VALIDATION ================= */
  const validate = () => {
    const newErrors = {};

    if (!channelId) newErrors.channelId = "Channel is required";
    if (!form.shopifyField.trim())
      newErrors.shopifyField = "Shopify field is required";
    if (!form.netsuiteField.trim())
      newErrors.netsuiteField = "NetSuite field is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ================= HANDLE SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setSubmitting(true);

      await api.post(
        `/channels/${channelId}/field-mappings`,
        form
      );

      navigate(-1);
    } catch (err) {
      console.error(err);
      alert("Failed to create mapping.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-light min-vh-100">

      {/* ===== Header ===== */}
      <div className="bg-white shadow-sm border-bottom py-4 mb-4">
        <div className="container">
          <h4 className="fw-bold mb-1">Create Field Mapping</h4>
          <small className="text-muted">
            Configure source-to-target data transformation
          </small>
        </div>
      </div>

      <div className="container">

        <form onSubmit={handleSubmit}>

          <div className="card shadow-sm border-0 rounded-4 mb-4">
            <div className="card-body p-4">

              {/* Channel */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Select Channel
                </label>
                {loadingChannels ? (
                  <div className="spinner-border spinner-border-sm" />
                ) : (
                  <select
                    className={`form-select ${
                      errors.channelId ? "is-invalid" : ""
                    }`}
                    value={channelId}
                    onChange={(e) => setChannelId(e.target.value)}
                  >
                    <option value="">-- Select Channel --</option>
                    {channels.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.channelType})
                      </option>
                    ))}
                  </select>
                )}
                {errors.channelId && (
                  <div className="invalid-feedback">
                    {errors.channelId}
                  </div>
                )}
              </div>

              {/* Entity Type */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Entity Type
                </label>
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

              {/* Shopify Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Shopify Field
                </label>
                <input
                  name="shopifyField"
                  className={`form-control ${
                    errors.shopifyField ? "is-invalid" : ""
                  }`}
                  placeholder="billing_address.first_name"
                  value={form.shopifyField}
                  onChange={handleChange}
                />
                {errors.shopifyField && (
                  <div className="invalid-feedback">
                    {errors.shopifyField}
                  </div>
                )}
              </div>

              {/* NetSuite Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  NetSuite Field
                </label>
                <input
                  name="netsuiteField"
                  className={`form-control ${
                    errors.netsuiteField ? "is-invalid" : ""
                  }`}
                  placeholder="firstname"
                  value={form.netsuiteField}
                  onChange={handleChange}
                />
                {errors.netsuiteField && (
                  <div className="invalid-feedback">
                    {errors.netsuiteField}
                  </div>
                )}
              </div>

              {/* Transformation */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Transformation Rule
                </label>
                <select
                  name="transformation"
                  className="form-select"
                  value={form.transformation}
                  onChange={handleChange}
                >
                  <option value="NONE">None</option>
                  <option value="UPPERCASE">Uppercase</option>
                  <option value="LOWERCASE">Lowercase</option>
                  <option value="DATE">Date Format</option>
                </select>
              </div>

              {/* Required Switch */}
              <div className="form-check form-switch mb-4">
                <input
                  type="checkbox"
                  name="required"
                  className="form-check-input"
                  checked={form.required}
                  onChange={handleChange}
                />
                <label className="form-check-label">
                  Mark as Required Field
                </label>
              </div>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="d-flex justify-content-end gap-3">
            <button
              type="button"
              className="btn btn-outline-secondary px-4"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary px-5"
              disabled={submitting}
            >
              {submitting ? "Saving..." : "Save Mapping"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default CreateFieldMapping;
