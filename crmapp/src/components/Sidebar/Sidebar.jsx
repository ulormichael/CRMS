import React from 'react';
import { FaTachometerAlt, FaUsers, FaUserPlus, FaSignOutAlt } from 'react-icons/fa';
import "./Sidebar.css";

function Sidebar () {
    return (
        <div className="sidebar">
            <div className="sidebar-title">CRM Dashboard</div>
            <nav className="sidebar-nav">
                <a href="#" className="sidebar-link">
                    <FaTachometerAlt /> <span>Dashboard</span>
                </a>
                <a href="#" className="sidebar-link">
                    <FaUsers /> <span>Customers</span>
                </a>
                <a href="#" className="sidebar-link">
                    <FaUserPlus /> <span>Leads</span>
                </a>
                <a href="#" className="sidebar-link logout">
                    <FaSignOutAlt /> <span>Logout</span>
                </a>
            </nav>
        </div>
    );
};

export default Sidebar;