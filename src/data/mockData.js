export const generateMockData = (dateRange, category, region) => {
  // Base multiplier to simulate different data sets based on filters
  let multiplier = 1;
  if (dateRange === 'Today') multiplier = 0.05;
  if (dateRange === 'This Week') multiplier = 0.2;
  if (dateRange === 'This Year') multiplier = 5;

  if (category !== 'All') multiplier *= 0.6;
  if (region !== 'All') multiplier *= 0.5;

  const baseRevenue = 124500 * multiplier;
  const baseSales = 845 * multiplier;

  return {
    summary: {
      totalSales: Math.floor(baseSales).toLocaleString(),
      salesChange: '+12.5%',
      totalRevenue: `$${Math.floor(baseRevenue).toLocaleString()}`,
      revenueChange: '+8.2%',
      profitMargin: '24.8%',
      profitChange: '+2.1%',
      topProduct: category === 'Software' ? 'Cloud Pro' : 'Nexus X1',
      topProductSales: `$${Math.floor(baseRevenue * 0.15).toLocaleString()}`
    },
    revenueData: [
      { name: 'Jan', revenue: 40000 * multiplier, profit: 24000 * multiplier },
      { name: 'Feb', revenue: 30000 * multiplier, profit: 13980 * multiplier },
      { name: 'Mar', revenue: 20000 * multiplier, profit: 9800 * multiplier },
      { name: 'Apr', revenue: 27800 * multiplier, profit: 3908 * multiplier },
      { name: 'May', revenue: 18900 * multiplier, profit: 4800 * multiplier },
      { name: 'Jun', revenue: 23900 * multiplier, profit: 3800 * multiplier },
      { name: 'Jul', revenue: 34900 * multiplier, profit: 4300 * multiplier },
    ],
    categoryData: [
      { name: 'Electronics', value: 400 * multiplier },
      { name: 'Software', value: 300 * multiplier },
      { name: 'Hardware', value: 300 * multiplier },
      { name: 'Services', value: 200 * multiplier },
    ],
    productData: [
      { name: 'Nexus X1', sales: 4000 * multiplier },
      { name: 'Cloud Pro', sales: 3000 * multiplier },
      { name: 'DataSync', sales: 2000 * multiplier },
      { name: 'CyberShield', sales: 2780 * multiplier },
      { name: 'Quantum CPU', sales: 1890 * multiplier },
    ]
  };
};
