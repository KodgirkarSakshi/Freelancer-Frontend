import PrivateRoutes from './components/PrivateRoutes';
import { useRoutes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import ClientDashboardLayout from './dashboard/client/ClientDashboardLayout';
import ClientHome from './dashboard/client/ClientHome';
import FreelancerDashboardLayout from './dashboard/freelancer/FreelancerDashboardLayout';
import FreelancerHome from './dashboard/freelancer/FreelancerHome';
import Overview from './dashboard/freelancer/Overview';
import MyGigs from './dashboard/Freelancer/MyGigs';
import Orders from './dashboard/freelancer/Orders';
import CreateGig from './dashboard/Freelancer/CreateGig';
import ExploreGigs from './dashboard/client/ExploreGigs';
import GigDetails from './dashboard/client/GigDetails';
import ClientOrders from './dashboard/client/ClientOders';


const Router = () => {
  const routes = useRoutes([
    { path: '/login', element: <Login /> },
    { path: '/register', element: <Register /> },

    {
      element: <PrivateRoutes />,
      children: [
      {
          path: '/client',
          element: <ClientDashboardLayout />,
          children: [
            { index: true, element: <ClientHome /> },
            { path: 'orders', element: <ClientOrders /> },
            { path: 'explore', element: <ExploreGigs /> },
            { path: 'gig/:id', element: <GigDetails /> },
          ],
        },
        {
          path: '/freelancer',
          element: <FreelancerDashboardLayout />,
          children: [
            { index: true, element: <FreelancerHome /> },
            { path: 'overview', element: <Overview /> },
            { path: 'my-gigs', element: <MyGigs /> },
            { path: 'orders', element: <Orders /> },
            { path: 'create-gig', element: <CreateGig /> },
          ],
        },
        {
          path: "/client/explore",
          element: <ExploreGigs />,
        },
        {
          path: "/client/gig/:id",
          element: <GigDetails />,
        },

        { path: '*', element: <div>404: Not Found</div> }
      ],
    },
  ]);

  return routes;
};

export default Router;
