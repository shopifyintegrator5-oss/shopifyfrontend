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
    return <p className="text-center mt-5">Loading product...</p>;
  }

  if (!product) {
    return <p className="text-center mt-5">Product not found</p>;
  }

  return (
    <>
      <header className="bg-info text-white py-4 text-center">
        <h1 className="fw-bold">View Product</h1>
      </header>

      <div className="container mt-5">
        <div className="card shadow">
          <div className="card-body">
            <table className="table table-bordered">
              <tbody>
                <tr>
                  <th>ID</th>
                  <td>{product.id}</td>
                </tr>
                <tr>
                  <th>Shopify Product ID</th>
                  <td>{product.productId}</td>
                </tr>
                <tr>
                  <th>Name</th>
                  <td>{product.name}</td>
                </tr>
                <tr>
                  <th>Vendor</th>
                  <td>{product.vendor}</td>
                </tr>
                <tr>
                  <th>Tags</th>
                  <td>{product.tags}</td>
                </tr>
                <tr>
                  <th>Status</th>
                  <td>
                    <span
                      className={`badge ${
                        product.status === "Active"
                          ? "bg-success"
                          : "bg-secondary"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                </tr>
                <tr>
                  <th>Mapped NetSuite Product</th>
                  <td>{product.netsuiteProductId || "Not mapped"}</td>
                </tr>
              </tbody>
            </table>

            <div className="text-end">
              <Link
                to={`/products/edit/${product.id}`}
                className="btn btn-warning me-2"
              >
                Edit
              </Link>
              <Link to="/products" className="btn btn-secondary">
                Back
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ViewProduct;
