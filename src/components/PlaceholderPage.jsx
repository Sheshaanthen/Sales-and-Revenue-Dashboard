import React from 'react';
import { ShoppingCart, TrendingUp, Package, MapPin } from 'lucide-react';

const PlaceholderPage = ({ title, icon: Icon, description, stats }) => {
  return (
    <div className="placeholder-page">
      <div className="placeholder-header">
        <Icon size={32} color="var(--accent-purple)" />
        <div>
          <h2>{title}</h2>
          <p className="placeholder-desc">{description}</p>
        </div>
      </div>
      
      <div className="placeholder-stats">
        {stats.map((stat, idx) => (
          <div key={idx} className="card placeholder-stat-card">
            <div className="stat-icon-wrap" style={{ background: stat.bg }}>
              <stat.icon size={20} color={stat.color} />
            </div>
            <div>
              <p className="stat-label">{stat.label}</p>
              <h3 className="stat-value">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="card placeholder-content">
        <div className="coming-soon">
          <div className="pulse-ring" />
          <p>Detailed {title.toLowerCase()} analytics coming soon</p>
          <span className="sub-text">This section is under development</span>
        </div>
      </div>
    </div>
  );
};

const pages = {
  sales: {
    title: 'Sales Analytics',
    icon: ShoppingCart,
    description: 'Deep dive into sales performance and order analysis',
    stats: [
      { label: 'Orders Today', value: '142', icon: Package, bg: 'rgba(139,92,246,0.1)', color: 'var(--accent-purple)' },
      { label: 'Avg. Order Value', value: '$284', icon: TrendingUp, bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-green)' },
      { label: 'Regions Active', value: '12', icon: MapPin, bg: 'rgba(59,130,246,0.1)', color: 'var(--accent-blue)' },
    ],
  },
  customers: {
    title: 'Customer Insights',
    icon: () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    description: 'Understand your customer base and retention metrics',
    stats: [
      { label: 'Total Customers', value: '3,482', icon: Package, bg: 'rgba(6,182,212,0.1)', color: 'var(--accent-cyan)' },
      { label: 'New This Month', value: '+218', icon: TrendingUp, bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-green)' },
      { label: 'Retention Rate', value: '94.2%', icon: TrendingUp, bg: 'rgba(245,158,11,0.1)', color: 'var(--accent-yellow)' },
    ],
  },
  settings: {
    title: 'Settings',
    icon: () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    description: 'Configure your dashboard preferences and integrations',
    stats: [
      { label: 'Data Sources', value: '4', icon: Package, bg: 'rgba(139,92,246,0.1)', color: 'var(--accent-purple)' },
      { label: 'API Calls Today', value: '1,247', icon: TrendingUp, bg: 'rgba(59,130,246,0.1)', color: 'var(--accent-blue)' },
      { label: 'Uptime', value: '99.9%', icon: TrendingUp, bg: 'rgba(16,185,129,0.1)', color: 'var(--accent-green)' },
    ],
  },
};

export { PlaceholderPage, pages };
