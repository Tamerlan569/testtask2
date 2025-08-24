import React from 'react';

const RiskIndicator = ({ impact }) => {
  const colors = {
    'High': 'text-red-600 bg-red-50',
    'Medium': 'text-yellow-600 bg-yellow-50',
    'Low': 'text-green-600 bg-green-50',
    'Positive': 'text-blue-600 bg-blue-50'
  };
  
  return (
    <span className={`px-2 py-1 rounded text-sm font-medium ${colors[impact] || colors.Medium}`}>
      {impact}
    </span>
  );
};

export default RiskIndicator;