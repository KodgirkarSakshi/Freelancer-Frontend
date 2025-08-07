import React, { useEffect, useState } from 'react';
import axios from '../../utils/axiosInstance';
import { toast } from 'react-toastify';

const Overview = () => {
  const [stats, setStats] = useState({
    totalGigs: 0,
    totalOrders: 0,
    totalEarnings: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/gigs/overview-stats');
        setStats(res.data);
      } catch (err) {
        toast.error('Failed to fetch overview stats.');
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border rounded p-4 shadow">
          <h3 className="text-lg">Total Gigs</h3>
          <p className="text-2xl font-bold">{stats.totalGigs}</p>
        </div>
        <div className="bg-white border rounded p-4 shadow">
          <h3 className="text-lg">Total Orders</h3>
          <p className="text-2xl font-bold">{stats.totalOrders}</p>
        </div>
        <div className="bg-white border rounded p-4 shadow">
          <h3 className="text-lg">Earnings</h3>
          <p className="text-2xl font-bold">₹{stats.totalEarnings}</p>
        </div>
      </div>
    </div>
  );
};

export default Overview;
