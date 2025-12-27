import { useParams, Link } from "react-router-dom";
 import api from "../api"; 
import React, { useState, useEffect } from "react";
 function ViewOrder() {
const { id } = useParams();
const [order,setOrder] =useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchOrders = async () => {
    try {
      const response = await api.get("/orders/"+id);
      setOrder(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  fetchOrders();
}, []);

if (loading) {
  return <p className="text-center mt-5">Loading orders...</p>;
}else{
  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">📦 Order Details</h2>
      <div className="card shadow-lg">
        <div className="card-body">
          <h5 className="card-title">Order #{id}</h5>
          <p><strong>Shopify Order ID:</strong> {order.shopifyOrderId}</p>
          <p><strong>Currency:</strong> {order.currency}</p>
          <p><strong>Total Price:</strong> {order.totalPrice}</p>
        </div>
        <div className="card-footer">
          <Link to={`/orders/edit/${id}`} className="btn btn-warning btn-sm">Edit</Link>{" "}
          <Link to="/orders" className="btn btn-secondary btn-sm">Back</Link>
        </div>
      </div>
    </div>
  );
}
}

export default ViewOrder;