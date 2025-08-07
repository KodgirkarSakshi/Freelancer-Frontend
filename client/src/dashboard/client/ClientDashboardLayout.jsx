import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';

const ClientDashboardLayout = () => {
  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default ClientDashboardLayout;
