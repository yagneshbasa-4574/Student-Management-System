import React from 'react';
import { Search, Bell, UserCircle } from 'lucide-react';

function Navbar() {
  return (
    <header className="navbar">

      <div className="navbar-title">
        <h2>Dashboard</h2>
        <p>Welcome back! Here's your student overview.</p>
      </div>

      <div className="navbar-right">

        <div className="navbar-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search anything..."
          />
        </div>

        <button className="notification-btn">
          <Bell size={21} />
        </button>

        <div className="profile">
          <UserCircle size={35} />
          <div>
            <h4>Admin</h4>
            <span>Administrator</span>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Navbar;