import React from 'react';

const StatusBadge = ({ status }) => {
  const colors = {
    excellent: 'bg-green-100 text-green-800',
    good: 'bg-blue-100 text-blue-800',
    acceptable: 'bg-yellow-100 text-yellow-800',
    poor: 'bg-red-100 text-red-800'
  };
  
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors[status] || colors.acceptable}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default StatusBadge;