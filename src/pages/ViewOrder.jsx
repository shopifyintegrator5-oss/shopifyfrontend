import { useParams, Link } from "react-router-dom";
import api from "../api";
import React, { useState, useEffect } from "react";

function ViewOrder() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await api.get(`/orders/${id}`);
        setOrder(response.data);
      } catch (err) {
        console.error("Order Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <h5 className="text-secondary">Loading order details...</h5>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mt-5 text-center">
        <h5 className="text-danger">Order not found</h5>
        <Link to="/orders" className="btn btn-outline-secondary mt-3">
          Back to Orders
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
          background: "linear-gradient(135deg, #0d6efd, #6610f2)",
        }}
      >
        <div className="container">
          <h1 className="fw-bold">Order Details</h1>
          <p className="lead opacity-75">
            Detailed information for Order #{id}
          </p>
        </div>
      </header>

      {/* Order Details */}
      <section className="container my-5">
        <div className="card border-0 shadow-lg rounded-4">
          <div className="card-body p-5">

            <div className="row mb-4">
              <div className="col-md-6">
                <h6 className="text-muted">Shopify Order ID</h6>
                <p className="fw-semibold fs-5">{order.shopifyOrderId}</p>
              </div>

              <div className="col-md-6">
                <h6 className="text-muted">Order Number</h6>
                <p className="fw-semibold fs-5">{order.orderNumber}</p>
              </div>
            </div>

            <div className="row mb-4">
              <div className="col-md-6">
                <h6 className="text-muted">Currency</h6>
                <span className="badge bg-secondary px-3 py-2">
                  {order.currency}
                </span>
              </div>

              <div className="col-md-6">
                <h6 className="text-muted">Total Price</h6>
                <p className="fw-bold fs-4 text-success">
                  {order.totalPrice}
                </p>
              </div>
            </div>

          </div>

          <div className="card-footer bg-white border-0 p-4 text-end">
            <Link
              to={`/orders/edit/${id}`}
              className="btn btn-outline-warning me-2"
            >
              Edit Order
            </Link>

            <Link to="/orders" className="btn btn-outline-secondary">
              Back to Orders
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

export default ViewOrder;
