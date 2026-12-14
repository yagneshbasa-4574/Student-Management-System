import React from 'react';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Settings,
  LogOut
} from 'lucide-react';

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <GraduationCap size={32} />
        <h2>StudentHub</h2>
      </div>

      <nav className="sidebar-menu">

        <a href="#" className="active">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </a>

        <a href="#">
          <Users size={20} />
          <span>Students</span>
        </a>

        <a href="#">
          <GraduationCap size={20} />
          <span>Courses</span>
        </a>

        <a href="#">
          <Settings size={20} />
          <span>Settings</span>
        </a>

      </nav>

      <div className="sidebar-bottom">
        <a href="#">
          <LogOut size={20} />
          <span>Logout</span>
        </a>
      </div>

    </aside>
  );
}

export default Sidebar;