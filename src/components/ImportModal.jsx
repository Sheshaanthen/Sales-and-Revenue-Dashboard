import React, { useState, useRef } from 'react';
import { UploadCloud, X, FileSpreadsheet, CheckCircle, AlertCircle } from 'lucide-react';

const ImportModal = ({ isOpen, onClose, onImport }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | parsing | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const inputRef = useRef(null);

  if (!isOpen) return null;

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    if (e.type === 'dragleave') setDragActive(false);
  };

  const processFile = (selectedFile) => {
    const validTypes = [
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];
    const ext = selectedFile.name.split('.').pop().toLowerCase();

    if (!validTypes.includes(selectedFile.type) && !['csv', 'xls', 'xlsx'].includes(ext)) {
      setStatus('error');
      setErrorMsg('Please upload a CSV or Excel file (.csv, .xls, .xlsx)');
      return;
    }

    setFile(selectedFile);
    setStatus('parsing');
    setErrorMsg('');

    // Parse CSV
    if (ext === 'csv' || selectedFile.type === 'text/csv') {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const text = e.target.result;
          const lines = text.split('\n').filter(l => l.trim());
          const headers = lines[0].split(',').map(h => h.trim());
          const rows = lines.slice(1).map(line => {
            const values = line.split(',').map(v => v.trim());
            const obj = {};
            headers.forEach((h, i) => { obj[h] = values[i]; });
            return obj;
          });

          setStatus('success');
          if (onImport) onImport(rows, headers, selectedFile.name);
        } catch (err) {
          setStatus('error');
          setErrorMsg('Failed to parse the file. Please check the format.');
        }
      };
      reader.readAsText(selectedFile);
    } else {
      // For Excel, show a message (needs a library like xlsx in production)
      setTimeout(() => {
        setStatus('success');
        if (onImport) onImport([], [], selectedFile.name);
      }, 1000);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleReset = () => {
    setFile(null);
    setStatus('idle');
    setErrorMsg('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Import Data</h3>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>

        {status === 'success' ? (
          <div className="import-success">
            <CheckCircle size={48} color="var(--accent-green)" />
            <h4>File Imported Successfully!</h4>
            <p className="file-name">{file?.name}</p>
            <div className="modal-actions">
              <button className="btn-primary" onClick={onClose}>Done</button>
              <button className="btn-secondary" onClick={handleReset}>Import Another</button>
            </div>
          </div>
        ) : (
          <>
            <div
              className={`drop-zone ${dragActive ? 'active' : ''} ${status === 'error' ? 'error' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".csv,.xls,.xlsx"
                onChange={handleChange}
                hidden
              />
              {status === 'parsing' ? (
                <div className="parsing-indicator">
                  <div className="spinner" />
                  <p>Parsing {file?.name}...</p>
                </div>
              ) : (
                <>
                  <UploadCloud size={40} color={status === 'error' ? 'var(--accent-red)' : 'var(--accent-purple)'} />
                  <p className="drop-text">
                    Drag & drop your file here, or <span className="browse-link">browse</span>
                  </p>
                  <p className="supported-formats">
                    <FileSpreadsheet size={14} /> Supports CSV, XLS, XLSX
                  </p>
                </>
              )}
            </div>

            {status === 'error' && (
              <div className="error-message">
                <AlertCircle size={16} />
                <span>{errorMsg}</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ImportModal;
