import React from 'react';
import {
  LayoutDashboard,
  Users,
  Droplet,
  CalendarHeart,
  ClipboardList,
  Settings,
  LogOut,
  HeartPulse
} from 'lucide-react';

const Sidebar = () => {

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Find Donors', icon: Users },
    { name: 'Blood Requests', icon: Droplet },
    { name: 'Donation Camps', icon: CalendarHeart },
    { name: 'My Donations', icon: ClipboardList },
    { name: 'Settings', icon: Settings }
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-header">
        <HeartPulse size={25} />
        <h2>LifeLink</h2>
      </div>

      <p className="sidebar-label">MAIN MENU</p>

      <div className="sidebar-menu">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <a
              href="#"
              key={index}
              className={`sidebar-link ${index === 0 ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </a>
          );
        })}
      </div>

      <div className="sidebar-bottom">
        <button className="logout-btn">
          <LogOut size={19} />
          Logout
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;