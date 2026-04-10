import api from "../api";
import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [netsuiteProducts, setNetsuiteProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 10;

  const fetchProducts = async (page = 0) => {
    setLoading(true);
    try {
      const response = await api.get(`/products?page=${page}&size=${pageSize}`);
      setProducts(response.data.content || []);
      setTotalPages(response.data.totalPages || 0);
      setCurrentPage(response.data.number || 0);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchNetsuiteProducts = async () => {
    try {
      const response = await api.get("/netsuite/products");
      setNetsuiteProducts(response.data || []);
    } catch (err) {
      console.error("Error fetching NetSuite products:", err);
    }
  };

  const handleMapSave = async (shopifyProductId, netsuiteProductId, rowId) => {
    if (!netsuiteProductId) {
      alert("Please select a NetSuite product.");
      return;
    }

    setSavingId(rowId);

    try {
      await api.post("/products/map", {
        shopifyProductId,
        netsuiteProductId,
      });

      alert("Mapping saved successfully!");
    } catch (err) {
      console.error("Error saving mapping:", err);
      alert("Failed to save mapping.");
    } finally {
      setSavingId(null);
    }
  };

  useEffect(() => {
    fetchProducts(currentPage);
    fetchNetsuiteProducts();
  }, [currentPage]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <h5 className="text-secondary">Loading products...</h5>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <header
        className="text-white py-4 text-center"
        style={{
          background: "linear-gradient(135deg, #198754, #0d6efd)",
        }}
      >
        <div className="container">
          <h1 className="fw-bold">Product Mapping</h1>
          <p className="lead opacity-75">
            Sync Shopify products with NetSuite items seamlessly
          </p>
        </div>
      </header>

      {/* Table Section */}
      <section className="container my-5">
        <div className="card border-0 shadow-lg rounded-4">
          <div className="card-body p-4">

            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold mb-0">Shopify Products</h4>
              <span className="badge bg-success px-3 py-2">
                Pages: {totalPages}
              </span>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Shopify ID</th>
                    <th>Name</th>
                    <th>Vendor</th>
                    <th>Status</th>
                    <th>NetSuite Mapping</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center text-muted py-4">
                        No products found
                      </td>
                    </tr>
                  ) : (
                    products.map((p) => (
                      <tr key={p.id}>
                        <td className="fw-semibold">{p.id}</td>
                        <td>{p.productId}</td>
                        <td>{p.name}</td>
                        <td>{p.vendor}</td>

                        <td>
                          <span
                            className={`badge ${
                              p.status === "Active"
                                ? "bg-success"
                                : "bg-secondary"
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>

                        <td style={{ minWidth: "220px" }}>
                          <select
                            className="form-select form-select-sm"
                            defaultValue={p.netsuiteProductId || ""}
                            disabled={savingId === p.id}
                            onChange={(e) =>
                              handleMapSave(
                                p.productId,
                                e.target.value,
                                p.id
                              )
                            }
                          >
                            <option value="">
                              Select NetSuite Product
                            </option>

                            {netsuiteProducts.map((n) => (
                              <option key={n.id} value={n.id}>
                                {n.name} ({n.itemId})
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="text-center">
                          <Link
                            to={`/products/view/${p.id}`}
                            className="btn btn-outline-info btn-sm me-2"
                          >
                            View
                          </Link>

                          <Link
                            to={`/products/edit/${p.id}`}
                            className="btn btn-outline-warning btn-sm me-2"
                          >
                            Edit
                          </Link>

                          <button className="btn btn-outline-danger btn-sm">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="mt-4">
                <ul className="pagination justify-content-center">

                  <li className={`page-item ${currentPage === 0 ? "disabled" : ""}`}>
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(currentPage - 1)}
                    >
                      Previous
                    </button>
                  </li>

                  {Array.from({ length: totalPages }, (_, index) => (
                    <li
                      key={index}
                      className={`page-item ${
                        currentPage === index ? "active" : ""
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(index)}
                      >
                        {index + 1}
                      </button>
                    </li>
                  ))}

                  <li
                    className={`page-item ${
                      currentPage === totalPages - 1 ? "disabled" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(currentPage + 1)}
                    >
                      Next
                    </button>
                  </li>

                </ul>
              </nav>
            )}
          </div>
        </div>
      </section>

      {/* Custom Styles */}
      <style>
        {`
          .card {
            border-radius: 20px;
          }

          .table-hover tbody tr:hover {
            background-color: #f8f9fa;
            transition: 0.2s ease-in-out;
          }

          .btn:hover {
            transform: translateY(-1px);
            transition: 0.2s ease;
          }
        `}
      </style>
    </>
  );
}

export default Products;
