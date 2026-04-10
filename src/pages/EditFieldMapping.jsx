import api from "../api";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditFieldMapping() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [errors, setErrors] = useState({});

  /* ================= FETCH MAPPING ================= */
  useEffect(() => {
    const fetchMapping = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/field-mappings/${id}`);
        setForm(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load field mapping.");
      } finally {
        setLoading(false);
      }
    };

    fetchMapping();
  }, [id]);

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

    if (!form.shopifyField?.trim())
      newErrors.shopifyField = "Shopify field is required";

    if (!form.netsuiteField?.trim())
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
      await api.put(`/field-mappings/${id}`, form);
      navigate(-1);
    } catch (err) {
      console.error(err);
      alert("Failed to update mapping.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" />
      </div>
    );

  if (error)
    return (
      <div className="text-center text-danger mt-5 fw-semibold">
        {error}
      </div>
    );

  return (
    <div className="bg-light min-vh-100">

      {/* ===== Header ===== */}
      <div className="bg-white shadow-sm border-bottom py-4 mb-4">
        <div className="container">
          <h4 className="fw-bold mb-1">Edit Field Mapping</h4>
          <small className="text-muted">
            Modify transformation configuration
          </small>
        </div>
      </div>

      <div className="container">

        <form onSubmit={handleSubmit}>

          <div className="card shadow-sm border-0 rounded-4 mb-4">
            <div className="card-body p-4">

              {/* Entity Type (Read Only) */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Entity Type
                </label>
                <input
                  className="form-control"
                  value={form.entityType}
                  disabled
                />
              </div>

              {/* Shopify Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Shopify Field
                </label>
                <input
                  name="shopifyField"
                  value={form.shopifyField}
                  onChange={handleChange}
                  className={`form-control ${
                    errors.shopifyField ? "is-invalid" : ""
                  }`}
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
                  value={form.netsuiteField}
                  onChange={handleChange}
                  className={`form-control ${
                    errors.netsuiteField ? "is-invalid" : ""
                  }`}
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
                  value={form.transformation || "NONE"}
                  onChange={handleChange}
                >
                  <option value="NONE">None</option>
                  <option value="UPPERCASE">Uppercase</option>
                  <option value="LOWERCASE">Lowercase</option>
                  <option value="DATE">Date Format</option>
                </select>
              </div>

              {/* Required Toggle */}
              <div className="form-check form-switch mb-3">
                <input
                  type="checkbox"
                  name="required"
                  className="form-check-input"
                  checked={form.required || false}
                  onChange={handleChange}
                />
                <label className="form-check-label">
                  Mark as Required
                </label>
              </div>

            </div>
          </div>

          {/* Actions */}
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
              {submitting ? "Updating..." : "Update Mapping"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default EditFieldMapping;
