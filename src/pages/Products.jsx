import api from "../api";
import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [netsuiteProducts, setNetsuiteProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 10;

  // Fetch Shopify products (with pagination)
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

  // Fetch NetSuite products for dropdown
  const fetchNetsuiteProducts = async () => {
    try {
      const response = await api.get("/netsuite/products");
      setNetsuiteProducts(response.data || []);
    } catch (err) {
      console.error("Error fetching NetSuite products:", err);
    }
  };

  // Handle mapping save
  const handleMapSave = async (shopifyProductId, netsuiteProductId) => {
    if (!netsuiteProductId) {
      alert("Please select a NetSuite product to map.");
      return;
    }
    setSaving(true);
    try {
      await api.post("/products/map", {
        shopifyProductId,
        netsuiteProductId,
      });
      alert("Mapping saved successfully!");
    } catch (err) {
      console.error("Error saving mapping:", err);
      alert("Failed to save mapping. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    fetchProducts(currentPage);
    fetchNetsuiteProducts();
  }, [currentPage]);

  if (loading) {
    return <p className="text-center mt-5">Loading products...</p>;
  }

  return (
    <>
      <header className="bg-success text-white py-4 text-center">
        <div className="container">
          <h1 className="fw-bold">Products</h1>
          <p className="lead">
            Map your Shopify products with NetSuite products for sync.
          </p>
        </div>
      </header>

      <section className="container mt-5">
        <table className="table table-striped table-bordered align-middle shadow-sm">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Shopify Product ID</th>
              <th>Name</th>
              <th>Vendor</th>
              <th>Tags</th>
              <th>Status</th>
              <th>NetSuite Product</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center">
                  No products found
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.productId}</td>
                  <td>{p.name}</td>
                  <td>{p.vendor}</td>
                  <td>{p.tags}</td>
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
                  <td>
                    <select
                      className="form-select form-select-sm"
                      defaultValue={p.netsuiteProductId || ""}
                      onChange={(e) =>
                        handleMapSave(p.productId, e.target.value)
                      }
                      disabled={saving}
                    >
                      <option value="">Select NetSuite Product</option>
                      {netsuiteProducts.map((n) => (
                        <option key={n.id} value={n.id}>
                          {n.name} ({n.itemId})
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <Link
                      to={`/products/view/${p.id}`}
                      className="btn btn-info btn-sm"
                    >
                      View
                    </Link>{" "}
                    <Link
                      to={`/products/edit/${p.id}`}
                      className="btn btn-warning btn-sm"
                    >
                      Edit
                    </Link>{" "}
                    <button className="btn btn-danger btn-sm">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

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
      </section>
    </>
  );
}

export default Products;
