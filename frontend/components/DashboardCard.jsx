import React from 'react';

const DashboardCard = ({
  title,
  number,
  icon,
  className,
}) => {
  return (
    <div className={`card ${className || ''}`}>
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <h6 className="mb-1 text-sm text-gray-600">{title}</h6>
          <h3 className="text-2xl fw-bold text-progress-blue">{number}</h3>
        </div>
        <div className="icon-wrapper">
          <icon className="w-6 h-6 text-progress-gray-100" />
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;