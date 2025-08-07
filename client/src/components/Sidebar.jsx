import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FaBars,
  FaTimes,
  FaHome,
  FaClipboardList,
  FaThLarge,
  FaShoppingCart,
  FaEnvelope,
  FaStar,
  FaMoneyBillWave,
  FaCog,
  FaSignOutAlt,
} from 'react-icons/fa';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const role = user?.role || '';
  const name = user?.name || 'User';

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  const freelancerNav = [
    { label: 'Home', path: '.', icon: <FaHome /> },
    { label: 'Overview', path: 'overview', icon: <FaClipboardList /> },
    { label: 'My Gigs', path: 'my-gigs', icon: <FaThLarge /> },
    { label: 'Orders', path: 'orders', icon: <FaShoppingCart /> },
    { label: 'Messages', path: 'messages', icon: <FaEnvelope /> },
    { label: 'Reviews', path: 'reviews', icon: <FaStar /> },
    { label: 'Earnings', path: 'earnings', icon: <FaMoneyBillWave /> },
    { label: 'Settings', path: 'settings', icon: <FaCog /> },
  ];

  const clientNav = [
    { label: 'Home', path: '.', icon: <FaHome /> },
    { label: 'Overview', path: 'overview', icon: <FaClipboardList /> },
    { label: 'Orders', path: 'orders', icon: <FaShoppingCart /> },
    { label: 'Messages', path: 'messages', icon: <FaEnvelope /> },
    { label: 'Reviews', path: 'reviews', icon: <FaStar /> },
    { label: 'Settings', path: 'settings', icon: <FaCog /> },
  ];

  const navItems = role === 'freelancer' ? freelancerNav : clientNav;

  return (
    <>
      {/* Hamburger Header (Mobile) */}
      <div className="md:hidden flex items-center bg-cyan-600 p-4 shadow-md fixed top-0 left-0 w-full z-50">
        <button onClick={() => setIsOpen(!isOpen)} className="text-white">
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
        <h1 className="ml-4 font-semibold text-lg text-white">Dashboard</h1>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-cyan-600 text-white transform transition-transform z-40
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        <div className="p-6 border-b border-cyan-700">
          <h2 className="text-2xl font-bold mb-1">{role === 'freelancer' ? 'Freelancer' : 'Client'}</h2>
          <p className="text-sm">{name}</p>
        </div>
        <nav className="flex flex-col gap-2 p-4 flex-grow">
          {navItems.map(({ label, path, icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 py-2 px-3 rounded-md hover:bg-cyan-700 transition ${
                location.pathname.endsWith(path) ? 'bg-cyan-800' : ''
              }`}
            >
              {icon}
              {label}
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-cyan-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 bg-red-600 hover:bg-red-700 rounded-md transition"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>

      {/* Mobile padding fix (replace last line in return block) */}
<div className="md:ml-64 pt-16 md:pt-0 min-h-screen bg-gray-100" />

    </>
  );
};

export default Sidebar;
