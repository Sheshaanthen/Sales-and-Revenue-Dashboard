import React from 'react';
import { DollarSign, TrendingUp, ShoppingBag, Award } from 'lucide-react';

const SummaryCard = ({ title, value, change, icon: Icon, trend }) => {
  const isPositive = trend === 'up';
  
  return (
    <div className="card summary-card">
      <div className="summary-header">
        <span className="title">{title}</span>
        <div className="icon-wrapper">
          <Icon size={20} />
        </div>
      </div>
      <div className="summary-body">
        <h3 className="value">{value}</h3>
        <div className={`trend ${isPositive ? 'positive' : 'negative'}`}>
          <TrendingUp size={14} className={isPositive ? '' : 'down'} />
          <span>{change} vs last period</span>
        </div>
      </div>
    </div>
  );
};

const SummaryCards = ({ data }) => {
  return (
    <div className="summary-cards-container">
      <SummaryCard 
        title="Total Sales" 
        value={data.totalSales} 
        change={data.salesChange} 
        icon={ShoppingBag} 
        trend={data.salesChange.startsWith('+') ? 'up' : 'down'} 
      />
      <SummaryCard 
        title="Total Revenue" 
        value={data.totalRevenue} 
        change={data.revenueChange} 
        icon={DollarSign} 
        trend={data.revenueChange.startsWith('+') ? 'up' : 'down'} 
      />
      <SummaryCard 
        title="Profit Margin" 
        value={data.profitMargin} 
        change={data.profitChange} 
        icon={TrendingUp} 
        trend={data.profitChange.startsWith('+') ? 'up' : 'down'} 
      />
      <SummaryCard 
        title="Top Product" 
        value={data.topProduct} 
        change={data.topProductSales} 
        icon={Award} 
        trend="up" 
      />
    </div>
  );
};

export default SummaryCards;
