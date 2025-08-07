import React from 'react';

const FreelancerDashboardHome = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div>
      <h1 className="text-2xl font-bold">Freelancer Dashboard</h1>
      <p>Welcome back, {user?.name}</p>
    </div>
  );
};

export default FreelancerDashboardHome;
