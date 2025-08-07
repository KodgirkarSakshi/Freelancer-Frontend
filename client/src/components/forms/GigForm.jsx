import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { toast } from 'react-toastify';

const popularCategories = [
  'Web Development',
  'Graphic Design',
  'Content Writing',
  'Digital Marketing',
  'Video Editing',
  'UI/UX Design',
  'SEO',
  'Virtual Assistant',
];

const GigForm = ({ onSuccess }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const editingGig = location.state?.gig || null;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    deliveryTime: '',
    category: '',
    image: '',
  });

  useEffect(() => {
    if (editingGig) {
      setFormData({
        title: editingGig.title || '',
        description: editingGig.description || '',
        price: editingGig.price || '',
        deliveryTime: editingGig.deliveryTime || '',
        category: editingGig.category || '',
        image: editingGig.image || '',
      });
    }
  }, [editingGig]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingGig) {
        await axiosInstance.put(`/gigs/${editingGig._id}`, formData);
        toast.success('Gig updated successfully!');
      } else {
        await axiosInstance.post('/gigs/create', formData);
        toast.success('Gig created successfully!');
      }

      setFormData({
        title: '',
        description: '',
        price: '',
        deliveryTime: '',
        category: '',
        image: '',
      });

      onSuccess?.();
      navigate('/freelancer/my-gigs');

    } catch (err) {
      toast.error('Failed to submit gig.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <input
        type="text"
        name="title"
        placeholder="Gig Title"
        value={formData.title}
        onChange={handleChange}
        className="input-field"
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        className="input-field"
        rows={4}
        required
      />
      <input
        type="number"
        name="price"
        placeholder="Price ($)"
        value={formData.price}
        onChange={handleChange}
        className="input-field"
        required
      />
      <input
        type="number"
        name="deliveryTime"
        placeholder="Delivery Time (in days)"
        value={formData.deliveryTime}
        onChange={handleChange}
        className="input-field"
        required
      />
      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        className="input-field"
        required
      >
        <option value="">Select Category</option>
        {popularCategories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={formData.image}
        onChange={handleChange}
        className="input-field"
        required
      />
      <button type="submit" className="submit-button">
        {editingGig ? 'Update Gig' : 'Create Gig'}
      </button>
    </form>
  );
};

export default GigForm;
