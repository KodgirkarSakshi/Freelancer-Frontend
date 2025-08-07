import { useEffect, useState } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const MyGigs = () => {
  const [gigs, setGigs] = useState([]);
  const navigate = useNavigate();

  const fetchGigs = async () => {
    try {
      const res = await axiosInstance.get('/gigs/my-gigs');
      setGigs(res.data);
    } catch (err) {
      toast.error('Failed to fetch gigs.');
    }
  };

  useEffect(() => {
    fetchGigs();
  }, []);

  const handleDelete = async (id) => {
   
    try {
      await axiosInstance.delete(`/gigs/${id}`);
      toast.success('Gig deleted successfully!');
      fetchGigs();
    } catch (err) {
      toast.error('Failed to delete gig.');
    }
  };

  const handleEdit = (gig) => {
    navigate('/freelancer/create-gig', { state: { gig } });
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">My Gigs</h2>
        <Link
          to="/freelancer/create-gig"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-cyan-500 transition"
        >
          + Create New Gig
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {gigs.length === 0 ? (
          <p className="text-gray-500 col-span-full">No gigs found.</p>
        ) : (
          gigs.map((gig) => (
            <div
              key={gig._id}
              className="bg-white border rounded-lg shadow p-4 flex flex-col justify-between"
            >
              <h3 className="text-lg font-semibold">{gig.title}</h3>
              <p className="text-sm text-gray-600">{gig.category}</p>
              <p className="text-sm mt-2">{gig.description}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-blue-700 font-bold">${gig.price}</span>
                <span className="text-sm text-gray-500">
                  {gig.deliveryTime} day(s)
                </span>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={() => handleEdit(gig)}
                  className="px-3 py-1 text-sm bg-yellow-500 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(gig._id)}
                  className="px-3 py-1 text-sm bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyGigs;
