import { useEffect, useState } from "react";
import "./AdminDash.css";

const API_URL = import.meta.env.VITE_BACKEND_URL;

export default function AdminDash() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(`${API_URL}/api/admin/getOrders`);
        const data = await response.json();
        if (response.ok && data.orders) {
          setOrders(data.orders);
        } else {
          alert("No orders found");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        alert("Error in fetching data");
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard – Orders</h1>

      {orders.length === 0 ? (
        <p className="no-orders">No orders available.</p>
      ) : (
        <div className="order-grid">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <h2>Order #{order.orderNumber}</h2>
                <span className={`status ${order.status}`}>{order.status}</span>
              </div>

              <div className="order-details">
                <p>
                  <strong>Total Price:</strong> ₹{order.totalPrice}
                </p>
                <p>
                  <strong>Paid:</strong> {order.isPaid ? "✅ Yes" : "❌ No"}
                </p>
                {order.paidAt && (
                  <p>
                    <strong>Paid At:</strong>{" "}
                    {new Date(order.paidAt).toLocaleString()}
                  </p>
                )}
              </div>

              <div className="order-items">
                <h3>Items:</h3>
                <ul>
                  {order.items.map((item, index) => (
                    <li key={index}>
                      <span>{item.name}</span>
                      <span>x{item.quantity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="order-date">
                Created: {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
