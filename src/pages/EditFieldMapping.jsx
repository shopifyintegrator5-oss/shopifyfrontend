import api from "../api";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditFieldMapping() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    api.get(`/field-mappings/${id}`).then((res) => setForm(res.data));
  }, [id]);

  if (!form) return <p className="text-center mt-5">Loading...</p>;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.put(`/field-mappings/${id}`, form);
    navigate(-1);
  };

  return (
    <>
      <header className="bg-primary text-white py-4 text-center">
        <h1>Edit Field Mapping</h1>
      </header>

      <section className="container mt-4">
        <form onSubmit={handleSubmit} className="card shadow p-4">
          <input
            name="shopifyField"
            value={form.shopifyField}
            onChange={handleChange}
            className="form-control mb-3"
          />

          <input
            name="netsuiteField"
            value={form.netsuiteField}
            onChange={handleChange}
            className="form-control mb-3"
          />

          <button className="btn btn-warning">Update</button>
        </form>
      </section>
    </>
  );
}

export default EditFieldMapping;
