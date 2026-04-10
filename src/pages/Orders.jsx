import api from "../api";
import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 10;

  const fetchOrders = async (page = 0) => {
    setLoading(true);
    try {
      const response = await api.get(`/orders?page=${page}&size=${pageSize}`);
      setOrders(response.data.content || []);
      setTotalPages(response.data.totalPages || 0);
      setCurrentPage(response.data.number || 0);
    } catch (err) {
      console.error("Orders API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(currentPage);
  }, [currentPage]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <h5 className="text-secondary">Loading orders...</h5>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <header
        className="text-white py-4 text-center"
        style={{
          background: "linear-gradient(135deg, #0d6efd, #20c997)",
        }}
      >
        <div className="container">
          <h1 className="fw-bold">Order Management</h1>
          <p className="lead opacity-75">
            Manage, track and sync Shopify orders seamlessly
          </p>
        </div>
      </header>

      {/* Table Section */}
      <section className="container my-5">
        <div className="card border-0 shadow-lg rounded-4">
          <div className="card-body p-4">

            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold mb-0">Orders List</h4>
              <span className="badge bg-primary px-3 py-2">
                Total Pages: {totalPages}
              </span>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Shopify ID</th>
                    <th>Order No.</th>
                    <th>Currency</th>
                    <th>Total Price</th>
                    <th>Netsuite order</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center text-muted py-4">
                        No orders found
                      </td>
                    </tr>
                  ) : (
                    orders.map((o) => (
                      <tr key={o.id}>
                        <td className="fw-semibold">{o.id}</td>
                        <td>{o.shopifyOrderId}</td>
                        <td>{o.orderNumber}</td>
                        <td>
                          <span className="badge bg-secondary">
                            {o.currency}
                          </span>
                        </td>
                        <td className="fw-bold text-success">
                          {o.totalPrice}
                        </td>
                        <td className="fw-bold text-success">
                         {o.netsuiteSalesOrder ? (
           <a
                     href={o.netsuiteSalesOrder}
                     title={o.netsuiteSalesOrder}
                     target="_blank"
                     rel="noreferrer"
                     className="text-success text-decoration-none"
    >
      {o.netsuiteSalesOrder.split("/").pop()}
    </a>
  ) : (
    "-"
  )}
</td>
                        <td className="text-center">
                          <Link
                            to={`/orders/view/${o.id}`}
                            className="btn btn-outline-info btn-sm me-2"
                          >
                            View
                          </Link>

                          <Link
                            to={`/orders/edit/${o.id}`}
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
                      className={`page-item ${currentPage === index ? "active" : ""}`}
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
          .table-hover tbody tr:hover {
            background-color: #f8f9fa;
            transition: 0.2s ease-in-out;
          }

          .btn-outline-info:hover,
          .btn-outline-warning:hover,
          .btn-outline-danger:hover {
            transform: translateY(-1px);
            transition: 0.2s;
          }

          .card {
            border-radius: 20px;
          }
        `}
      </style>
    </>
  );
}

export default Orders;
