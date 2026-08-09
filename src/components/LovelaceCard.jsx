import React from 'react';

export default function LovelaceCard({ title, icon: Icon, badge, children, className = '' }) {
  return (
    <div className={`lovelace-card glass-panel ${className}`}>
      <div className="card-header">
        <div className="card-title-group">
          {Icon && <Icon className="card-icon" size={18} />}
          <h2 className="card-title">{title}</h2>
        </div>
        {badge && <span className="card-badge">{badge}</span>}
      </div>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}
