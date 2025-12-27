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
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(currentPage);
  }, [currentPage]);

  if (loading) {
    return <p className="text-center mt-5">Loading orders...</p>;
  }

  return (
    <>
      <header className="bg-primary text-white py-4 text-center">
        <div className="container">
          <h1 className="fw-bold">Orders</h1>
          <p className="lead">
            Track, manage, and update customer orders in one place.
          </p>
        </div>
      </header>

      <section className="container mt-5">
        <table className="table table-striped table-bordered align-middle shadow-sm">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Shopify Order ID</th>
              <th>Order Number</th>
              <th>Currency</th>
              <th>Total Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.shopifyOrderId}</td>
                  <td>{o.orderNumber}</td>
                  <td>{o.currency}</td>
                  <td>{o.totalPrice}</td>
                  <td>
                    <Link
                      to={`/orders/view/${o.id}`}
                      className="btn btn-info btn-sm"
                    >
                      View
                    </Link>{" "}
                    <Link
                      to={`/orders/edit/${o.id}`}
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

        {/* Pagination controls */}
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

export default Orders;
