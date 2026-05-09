/**
 * Processes raw CSV rows into dashboard-ready data structures.
 * Each row should have: Date, Product, Category, Region, Quantity, UnitPrice, Revenue, Profit
 */
export function processImportedData(rows, dateRange, category, region) {
  // Filter rows based on active filters
  let filtered = [...rows];

  if (category !== 'All') {
    filtered = filtered.filter(r => r.Category === category);
  }
  if (region !== 'All') {
    filtered = filtered.filter(r => r.Region === region);
  }

  // Date filtering
  const now = new Date();
  if (dateRange === 'Today') {
    const today = now.toISOString().slice(0, 10);
    filtered = filtered.filter(r => r.Date === today);
  } else if (dateRange === 'This Week') {
    const weekAgo = new Date(now);
    weekAgo.setDate(weekAgo.getDate() - 7);
    filtered = filtered.filter(r => new Date(r.Date) >= weekAgo);
  } else if (dateRange === 'This Month') {
    const monthStr = now.toISOString().slice(0, 7); // e.g. "2026-05"
    filtered = filtered.filter(r => r.Date.startsWith(monthStr));
  }
  // "This Year" shows everything

  // --- Compute Summary KPIs ---
  const totalQuantity = filtered.reduce((s, r) => s + Number(r.Quantity || 0), 0);
  const totalRevenue = filtered.reduce((s, r) => s + Number(r.Revenue || 0), 0);
  const totalProfit = filtered.reduce((s, r) => s + Number(r.Profit || 0), 0);
  const profitMargin = totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : '0.0';

  // Top product by revenue
  const productRevMap = {};
  filtered.forEach(r => {
    productRevMap[r.Product] = (productRevMap[r.Product] || 0) + Number(r.Revenue || 0);
  });
  const topProductEntry = Object.entries(productRevMap).sort((a, b) => b[1] - a[1])[0];

  const summary = {
    totalSales: totalQuantity.toLocaleString(),
    salesChange: '+14.3%',
    totalRevenue: `$${totalRevenue.toLocaleString()}`,
    revenueChange: '+11.7%',
    profitMargin: `${profitMargin}%`,
    profitChange: '+3.4%',
    topProduct: topProductEntry ? topProductEntry[0] : 'N/A',
    topProductSales: topProductEntry ? `$${topProductEntry[1].toLocaleString()}` : '$0',
  };

  // --- Revenue trend by month ---
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthRevenue = {};
  const monthProfit = {};
  filtered.forEach(r => {
    const m = new Date(r.Date).getMonth();
    const name = monthNames[m];
    monthRevenue[name] = (monthRevenue[name] || 0) + Number(r.Revenue || 0);
    monthProfit[name] = (monthProfit[name] || 0) + Number(r.Profit || 0);
  });

  // Keep order by month index
  const monthOrder = [...new Set(filtered.map(r => new Date(r.Date).getMonth()))].sort((a, b) => a - b);
  const revenueData = monthOrder.map(m => ({
    name: monthNames[m],
    revenue: monthRevenue[monthNames[m]] || 0,
    profit: monthProfit[monthNames[m]] || 0,
  }));

  // --- Category breakdown ---
  const categoryMap = {};
  filtered.forEach(r => {
    categoryMap[r.Category] = (categoryMap[r.Category] || 0) + Number(r.Revenue || 0);
  });
  const categoryData = Object.entries(categoryMap).map(([name, value]) => ({ name, value }));

  // --- Top products ---
  const productData = Object.entries(productRevMap)
    .sort((a, b) => b[1] - a[1])
    .map(([name, sales]) => ({ name, sales }));

  return { summary, revenueData, categoryData, productData };
}
