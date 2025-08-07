import Sidebar from '../../components/Sidebar';
import { Outlet } from 'react-router-dom';

const FreelancerDashboardLayout = () => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 p-4 pt-20 md:pt-6 w-full max-w-6xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default FreelancerDashboardLayout;
