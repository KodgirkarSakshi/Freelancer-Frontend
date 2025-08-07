// client/src/dashboard/client/GigDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../../utils/axiosInstance";

const GigDetails = () => {
  const { id } = useParams();
  const [gig, setGig] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGig = async () => {
      try {
        const res = await axios.get(`/gig/${id}`);
        setGig(res.data);
      } catch (error) {
        console.error("Error fetching gig", error);
      }
    };
    fetchGig();
  }, [id]);

  const handleBook = async () => {
    try {
      const res = await axios.post("/order/create", {
        gigId: gig._id,
        freelancerId: gig.freelancerId, // ✅ FIXED
      });
      alert("Gig booked successfully!");
      navigate("/client/orders");
    } catch (error) {
      console.error("Booking failed", error);
      alert("Booking failed. Try again.");
    }
  };

  if (!gig) return <p>Loading...</p>;

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">{gig.title}</h2>
      <p className="mb-4">{gig.description}</p>
      <p className="font-semibold text-lg mb-4">₹{gig.price}</p>
      <button
        onClick={handleBook}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Book This Gig
      </button>
    </div>
  );
};

export default GigDetails;
