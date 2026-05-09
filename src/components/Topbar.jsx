import React from 'react';
import { Bell, Search, UploadCloud, ChevronDown } from 'lucide-react';

const Topbar = ({ dateRange, setDateRange, category, setCategory, region, setRegion, onImportClick, onProfileClick }) => {
  return (
    <header className="topbar glass-panel">
      <div className="search-bar">
        <Search size={18} className="search-icon" />
        <input type="text" placeholder="Search analytics..." />
      </div>

      <div className="filters">
        <div className="filter-group">
          <select value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
            <option value="Today">Today</option>
            <option value="This Week">This Week</option>
            <option value="This Month">This Month</option>
            <option value="This Year">This Year</option>
          </select>
        </div>
        <div className="filter-group">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Software">Software</option>
            <option value="Hardware">Hardware</option>
          </select>
        </div>
        <div className="filter-group">
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="All">All Regions</option>
            <option value="North America">North America</option>
            <option value="Europe">Europe</option>
            <option value="Asia">Asia</option>
          </select>
        </div>
      </div>

      <div className="topbar-actions">
        <button className="btn-primary import-btn" onClick={onImportClick}>
          <UploadCloud size={18} />
          <span>Import Data</span>
        </button>
        
        <div className="notification-bell">
          <Bell size={20} />
          <span className="badge">3</span>
        </div>
        
        <div className="user-profile" onClick={onProfileClick} title="View Profile">
          <img src="https://i.pravatar.cc/150?img=32" alt="Profile" className="avatar" />
          <div className="user-info">
            <span className="name">Alex Morgan</span>
            <span className="role">Admin</span>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
