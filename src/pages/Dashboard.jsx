import React from 'react';

import {
  Users,
  Droplet,
  HeartHandshake,
  CalendarHeart
} from 'lucide-react';

import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import SystemBanner from '../components/SystemBanner';
import TaskCard from '../components/TaskCard';

const Dashboard = () => {

  const dashboardData = [
    {
      title: 'Total Donors',
      value: '1,250',
      description: 'Registered donors',
      icon: Users,
      color: '#ffe0e5'
    },
    {
      title: 'Active Requests',
      value: '24',
      description: 'Blood requirements',
      icon: Droplet,
      color: '#ffe0e5'
    },
    {
      title: 'Completed Donations',
      value: '856',
      description: 'Successful donations',
      icon: HeartHandshake,
      color: '#ffe0e5'
    },
    {
      title: 'Upcoming Camps',
      value: '12',
      description: 'Donation events',
      icon: CalendarHeart,
      color: '#ffe0e5'
    }
  ];

  return (
    <>
      <Navbar />

      <div className="dashboard-container">

        <Sidebar />

        <main className="dashboard-main">

          <SystemBanner />

          <div className="dashboard-heading">
            <h1>Welcome to LifeLink ❤️</h1>
            <p>
              Manage blood donations and emergency requests
              from one place.
            </p>
          </div>

          <div className="task-grid">

            {dashboardData.map((item, index) => (
              <TaskCard
                key={index}
                title={item.title}
                value={item.value}
                description={item.description}
                icon={item.icon}
                color={item.color}
              />
            ))}

          </div>

        </main>

      </div>
    </>
  );
};

export default Dashboard;