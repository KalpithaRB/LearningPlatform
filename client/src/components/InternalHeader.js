import React from 'react';

const InternalHeader = ({ title, icon, setView }) => {
  return (
    <div className="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom">
      <div className="d-flex align-items-center gap-3">
        <div className="bg-primary bg-opacity-10 p-3 rounded-4 text-primary">
          {icon}
        </div>
        <div>
          <h1 className="h2 fw-bold text-dark mb-0">{title}</h1>
          <p className="text-muted small mb-0">BhashaSetu Engineering Portal</p>
        </div>
      </div>
      <button 
        onClick={() => setView('landing')} 
        className="btn btn-outline-secondary rounded-pill px-4"
      >
        ← Exit to Home
      </button>
    </div>
  );
};

export default InternalHeader;