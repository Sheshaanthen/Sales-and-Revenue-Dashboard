import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import SummaryCards from './components/SummaryCards';
import Charts from './components/Charts';
import ImportModal from './components/ImportModal';
import ProfilePage from './components/ProfilePage';
import { PlaceholderPage, pages } from './components/PlaceholderPage';
import { generateMockData } from './data/mockData';
import { processImportedData } from './data/dataProcessor';
import './dashboard.css';
import './profile.css';

function App() {
  const [dateRange, setDateRange] = useState('This Year');
  const [category, setCategory] = useState('All');
  const [region, setRegion] = useState('All');
  const [activePage, setActivePage] = useState('dashboard');
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importedRows, setImportedRows] = useState(null);
  const [importedFileName, setImportedFileName] = useState(null);

  // Use imported data if available, otherwise fall back to mock data
  const data = useMemo(() => {
    if (importedRows && importedRows.length > 0) {
      return processImportedData(importedRows, dateRange, category, region);
    }
    return generateMockData(dateRange, category, region);
  }, [importedRows, dateRange, category, region]);

  const handleImport = (rows, headers, fileName) => {
    setImportedRows(rows);
    setImportedFileName(fileName);
  };

  const handleClearImport = () => {
    setImportedRows(null);
    setImportedFileName(null);
  };

  const handleLoadSample = async () => {
    try {
      const response = await fetch('/sample_sales_data.csv');
      const text = await response.text();
      const lines = text.split('\n').filter(l => l.trim());
      const headers = lines[0].split(',').map(h => h.trim());
      const rows = lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim());
        const obj = {};
        headers.forEach((h, i) => { obj[h] = values[i]; });
        return obj;
      });
      setImportedRows(rows);
      setImportedFileName('sample_sales_data.csv (Sample)');
    } catch (err) {
      console.error('Failed to load sample data:', err);
    }
  };

  const renderContent = () => {
    if (activePage === 'dashboard') {
      return (
        <>
          <SummaryCards data={data.summary} />
          <Charts data={data} />
        </>
      );
    }

    if (activePage === 'profile') {
      return <ProfilePage setActivePage={setActivePage} />;
    }

    const pageConfig = pages[activePage];
    if (pageConfig) {
      return <PlaceholderPage {...pageConfig} />;
    }

    return null;
  };

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        <Topbar 
          dateRange={dateRange} setDateRange={setDateRange}
          category={category} setCategory={setCategory}
          region={region} setRegion={setRegion}
          onImportClick={() => setImportModalOpen(true)}
          onProfileClick={() => setActivePage('profile')}
        />
        <div className="dashboard-content">
          {importedFileName && (
            <div className="imported-banner">
              <span>📂 Data loaded from: <strong>{importedFileName}</strong></span>
              <button onClick={handleClearImport}>✕</button>
            </div>
          )}
          {!importedRows && activePage === 'dashboard' && (
            <div className="sample-data-banner">
              <span>💡 No data imported yet. Try loading the sample dataset to see the dashboard in action.</span>
              <button className="btn-primary load-sample-btn" onClick={handleLoadSample}>
                Load Sample Data
              </button>
            </div>
          )}
          {renderContent()}
        </div>
      </main>
      <ImportModal 
        isOpen={importModalOpen} 
        onClose={() => setImportModalOpen(false)} 
        onImport={handleImport} 
      />
    </div>
  );
}

export default App;
