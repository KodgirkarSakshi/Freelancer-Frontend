import { useEffect, useState } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const ExploreGigs = () => {
  const [gigs, setGigs] = useState([]);
  const navigate = useNavigate();

  const fetchGigs = async () => {
    try {
      const res = await axiosInstance.get('/gigs');
      setGigs(res.data);
    } catch (err) {
      toast.error('Failed to load gigs.');
    }
  };

  useEffect(() => {
    fetchGigs();
  }, []);

  const handleGigClick = (gigId) => {
    navigate(`/client/gigs/${gigId}`);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Explore Gigs</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {gigs.map((gig) => (
          <div
            key={gig._id}
            className="bg-white p-4 shadow rounded cursor-pointer hover:ring-2 hover:ring-blue-500"
            onClick={() => handleGigClick(gig._id)}
          >
            <h3 className="font-semibold text-lg">{gig.title}</h3>
            <p className="text-sm text-gray-600">{gig.category}</p>
            <p className="text-sm mt-2">{gig.description}</p>
            <div className="flex justify-between mt-4">
              <span className="text-blue-600 font-bold">${gig.price}</span>
              <span className="text-sm text-gray-500">
                {gig.deliveryTime} day(s)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreGigs;
