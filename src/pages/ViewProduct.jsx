import api from "../api";
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ViewProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <h5 className="text-secondary">Loading product details...</h5>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <h5 className="text-danger">Product not found</h5>
        <Link to="/products" className="btn btn-outline-secondary mt-3">
          Back to Products
        </Link>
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
          <h1 className="fw-bold">Product Details</h1>
          <p className="lead opacity-75">
            Detailed view of Shopify product #{product.id}
          </p>
        </div>
      </header>

      {/* Content */}
      <section className="container my-5">
        <div className="card border-0 shadow-lg rounded-4">
          <div className="card-body p-5">

            <div className="row mb-4">
              <div className="col-md-6">
                <h6 className="text-muted">Shopify Product ID</h6>
                <p className="fw-semibold fs-5">{product.productId}</p>
              </div>

              <div className="col-md-6">
                <h6 className="text-muted">Name</h6>
                <p className="fw-semibold fs-5">{product.name}</p>
              </div>
            </div>

            <div className="row mb-4">
              <div className="col-md-6">
                <h6 className="text-muted">Vendor</h6>
                <p className="fw-semibold">{product.vendor}</p>
              </div>

              <div className="col-md-6">
                <h6 className="text-muted">Tags</h6>
                <p>{product.tags || "—"}</p>
              </div>
            </div>

            <div className="row mb-4">
              <div className="col-md-6">
                <h6 className="text-muted">Status</h6>
                <span
                  className={`badge px-3 py-2 ${
                    product.status === "Active"
                      ? "bg-success"
                      : "bg-secondary"
                  }`}
                >
                  {product.status}
                </span>
              </div>

              <div className="col-md-6">
                <h6 className="text-muted">Mapped NetSuite Product</h6>
                <p className="fw-semibold">
                  {product.netsuiteProductId
                    ? product.netsuiteProductId
                    : "Not mapped"}
                </p>
              </div>
            </div>

          </div>

          <div className="card-footer bg-white border-0 p-4 text-end">
            <Link
              to={`/products/edit/${product.id}`}
              className="btn btn-outline-warning me-2"
            >
              Edit Product
            </Link>

            <Link
              to="/products"
              className="btn btn-outline-secondary"
            >
              Back to Products
            </Link>
          </div>
        </div>
      </section>

      {/* Custom Styles */}
      <style>
        {`
          .card {
            border-radius: 20px;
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

export default ViewProduct;
