// client/src/dashboard/client/ClientOrders.jsx

import React, { useEffect, useState } from 'react';
import axios from '../../utils/axiosInstance';

const ClientOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('/orders/my-orders'); // ✅ CORRECTED ENDPOINT
        setOrders(res.data);
      } catch (error) {
        console.error('Failed to fetch orders', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Your Orders</h2>
      {orders.length === 0 ? (
        <p className="text-gray-600">You haven’t placed any orders yet.</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {orders.map((order) => (
            <li key={order._id} className="py-2">
              <p className="font-semibold">{order.gigTitle}</p>
              <p className="text-sm text-gray-500">Status: {order.status}</p>
              <p className="text-sm text-gray-500">Amount: ₹{order.amount}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ClientOrders;
