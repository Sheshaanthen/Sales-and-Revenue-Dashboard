import React, { useState } from 'react';
import {
  User, Mail, Shield, Calendar, MapPin, Briefcase,
  Activity, TrendingUp, Clock, FileText, BarChart3,
  Edit3, Camera, Check, X, Bell, Lock, Eye, Globe
} from 'lucide-react';

const ProfilePage = ({ setActivePage }) => {
  const [editMode, setEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [profile, setProfile] = useState({
    name: 'Alex Morgan',
    email: 'alex.morgan@nexus.io',
    role: 'Admin',
    location: 'San Francisco, CA',
    department: 'Analytics & Growth',
    joinDate: 'March 2024',
    bio: 'Data-driven growth leader passionate about turning insights into action. Leading the analytics team to uncover revenue opportunities.',
  });
  const [editedProfile, setEditedProfile] = useState({ ...profile });

  const handleSave = () => {
    setProfile({ ...editedProfile });
    setEditMode(false);
  };

  const handleCancel = () => {
    setEditedProfile({ ...profile });
    setEditMode(false);
  };

  const stats = [
    { label: 'Reports Generated', value: '247', icon: FileText, trend: '+12%', color: 'var(--accent-purple)' },
    { label: 'Dashboards Created', value: '18', icon: BarChart3, trend: '+3', color: 'var(--accent-blue)' },
    { label: 'Avg. Session Time', value: '42m', icon: Clock, trend: '+8%', color: 'var(--accent-cyan)' },
    { label: 'Data Queries', value: '1.2K', icon: Activity, trend: '+24%', color: 'var(--accent-green)' },
  ];

  const recentActivity = [
    { action: 'Generated Q4 Revenue Report', time: '2 hours ago', icon: FileText, color: 'var(--accent-purple)' },
    { action: 'Updated Sales Dashboard filters', time: '5 hours ago', icon: BarChart3, color: 'var(--accent-blue)' },
    { action: 'Imported new dataset (1,247 rows)', time: 'Yesterday', icon: TrendingUp, color: 'var(--accent-green)' },
    { action: 'Shared Customer Insights report', time: '2 days ago', icon: Globe, color: 'var(--accent-cyan)' },
    { action: 'Created Regional Sales breakdown', time: '3 days ago', icon: MapPin, color: 'var(--accent-yellow)' },
    { action: 'Updated notification preferences', time: '1 week ago', icon: Bell, color: 'var(--accent-red)' },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'activity', label: 'Activity' },
    { id: 'preferences', label: 'Preferences' },
  ];

  return (
    <div className="profile-page">
      {/* Profile Hero */}
      <div className="profile-hero card">
        <div className="profile-hero-bg" />
        <div className="profile-hero-content">
          <div className="profile-avatar-section">
            <div className="profile-avatar-wrapper">
              <img
                src="https://i.pravatar.cc/150?img=32"
                alt="Profile"
                className="profile-avatar"
              />
              <button className="avatar-edit-btn" title="Change photo">
                <Camera size={14} />
              </button>
            </div>
            <div className="profile-identity">
              {editMode ? (
                <input
                  className="profile-edit-input name-input"
                  value={editedProfile.name}
                  onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                />
              ) : (
                <h2 className="profile-name">{profile.name}</h2>
              )}
              <div className="profile-role-badge">
                <Shield size={14} />
                <span>{profile.role}</span>
              </div>
            </div>
          </div>
          <div className="profile-actions">
            {editMode ? (
              <>
                <button className="btn-profile-save" onClick={handleSave}>
                  <Check size={16} />
                  <span>Save</span>
                </button>
                <button className="btn-profile-cancel" onClick={handleCancel}>
                  <X size={16} />
                  <span>Cancel</span>
                </button>
              </>
            ) : (
              <button className="btn-profile-edit" onClick={() => setEditMode(true)}>
                <Edit3 size={16} />
                <span>Edit Profile</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="profile-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`profile-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          {/* Stats */}
          <div className="profile-stats-grid">
            {stats.map((stat, idx) => (
              <div key={idx} className="card profile-stat-card">
                <div className="profile-stat-icon" style={{ background: `${stat.color}15` }}>
                  <stat.icon size={20} color={stat.color} />
                </div>
                <div className="profile-stat-info">
                  <span className="profile-stat-label">{stat.label}</span>
                  <div className="profile-stat-row">
                    <span className="profile-stat-value">{stat.value}</span>
                    <span className="profile-stat-trend">{stat.trend}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Info + Activity */}
          <div className="profile-details-grid">
            {/* Personal Info */}
            <div className="card profile-info-card">
              <h3 className="profile-section-title">Personal Information</h3>
              <div className="profile-info-list">
                <div className="profile-info-item">
                  <Mail size={16} color="var(--text-secondary)" />
                  <div>
                    <span className="info-label">Email</span>
                    {editMode ? (
                      <input
                        className="profile-edit-input"
                        value={editedProfile.email}
                        onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                      />
                    ) : (
                      <span className="info-value">{profile.email}</span>
                    )}
                  </div>
                </div>
                <div className="profile-info-item">
                  <Briefcase size={16} color="var(--text-secondary)" />
                  <div>
                    <span className="info-label">Department</span>
                    {editMode ? (
                      <input
                        className="profile-edit-input"
                        value={editedProfile.department}
                        onChange={(e) => setEditedProfile({ ...editedProfile, department: e.target.value })}
                      />
                    ) : (
                      <span className="info-value">{profile.department}</span>
                    )}
                  </div>
                </div>
                <div className="profile-info-item">
                  <MapPin size={16} color="var(--text-secondary)" />
                  <div>
                    <span className="info-label">Location</span>
                    {editMode ? (
                      <input
                        className="profile-edit-input"
                        value={editedProfile.location}
                        onChange={(e) => setEditedProfile({ ...editedProfile, location: e.target.value })}
                      />
                    ) : (
                      <span className="info-value">{profile.location}</span>
                    )}
                  </div>
                </div>
                <div className="profile-info-item">
                  <Calendar size={16} color="var(--text-secondary)" />
                  <div>
                    <span className="info-label">Joined</span>
                    <span className="info-value">{profile.joinDate}</span>
                  </div>
                </div>
              </div>

              <div className="profile-bio-section">
                <span className="info-label">Bio</span>
                {editMode ? (
                  <textarea
                    className="profile-edit-textarea"
                    value={editedProfile.bio}
                    onChange={(e) => setEditedProfile({ ...editedProfile, bio: e.target.value })}
                    rows={3}
                  />
                ) : (
                  <p className="bio-text">{profile.bio}</p>
                )}
              </div>
            </div>

            {/* Quick Activity */}
            <div className="card profile-activity-card">
              <h3 className="profile-section-title">Recent Activity</h3>
              <div className="activity-list">
                {recentActivity.slice(0, 4).map((item, idx) => (
                  <div key={idx} className="activity-item">
                    <div className="activity-icon" style={{ background: `${item.color}15` }}>
                      <item.icon size={16} color={item.color} />
                    </div>
                    <div className="activity-details">
                      <span className="activity-action">{item.action}</span>
                      <span className="activity-time">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                className="view-all-btn"
                onClick={() => setActiveTab('activity')}
              >
                View All Activity →
              </button>
            </div>
          </div>
        </>
      )}

      {/* Activity Tab */}
      {activeTab === 'activity' && (
        <div className="card profile-full-activity">
          <h3 className="profile-section-title">All Activity</h3>
          <div className="activity-timeline">
            {recentActivity.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-line" />
                <div className="timeline-dot" style={{ background: item.color }} />
                <div className="timeline-content">
                  <div className="activity-icon" style={{ background: `${item.color}15` }}>
                    <item.icon size={16} color={item.color} />
                  </div>
                  <div className="activity-details">
                    <span className="activity-action">{item.action}</span>
                    <span className="activity-time">{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Preferences Tab */}
      {activeTab === 'preferences' && (
        <div className="profile-preferences-grid">
          <div className="card pref-card">
            <div className="pref-header">
              <Bell size={20} color="var(--accent-purple)" />
              <h3>Notifications</h3>
            </div>
            <div className="pref-list">
              <PrefToggle label="Email notifications" description="Receive daily report summaries" defaultOn={true} />
              <PrefToggle label="Push notifications" description="Get alerted on critical metric changes" defaultOn={true} />
              <PrefToggle label="Weekly digest" description="Summary of weekly analytics" defaultOn={false} />
            </div>
          </div>
          <div className="card pref-card">
            <div className="pref-header">
              <Lock size={20} color="var(--accent-blue)" />
              <h3>Security</h3>
            </div>
            <div className="pref-list">
              <PrefToggle label="Two-factor auth" description="Add an extra layer of security" defaultOn={true} />
              <PrefToggle label="Login alerts" description="Get notified on new device logins" defaultOn={true} />
              <PrefToggle label="Session timeout" description="Auto-logout after 30 min inactivity" defaultOn={false} />
            </div>
          </div>
          <div className="card pref-card">
            <div className="pref-header">
              <Eye size={20} color="var(--accent-cyan)" />
              <h3>Display</h3>
            </div>
            <div className="pref-list">
              <PrefToggle label="Dark mode" description="Use dark theme across the dashboard" defaultOn={true} />
              <PrefToggle label="Compact view" description="Reduce spacing for denser layouts" defaultOn={false} />
              <PrefToggle label="Animations" description="Enable smooth transitions" defaultOn={true} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const PrefToggle = ({ label, description, defaultOn }) => {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="pref-toggle-row">
      <div>
        <span className="pref-label">{label}</span>
        <span className="pref-desc">{description}</span>
      </div>
      <button
        className={`toggle-switch ${on ? 'on' : ''}`}
        onClick={() => setOn(!on)}
      >
        <span className="toggle-knob" />
      </button>
    </div>
  );
};

export default ProfilePage;
