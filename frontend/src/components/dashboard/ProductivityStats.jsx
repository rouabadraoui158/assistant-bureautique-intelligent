// src/components/dashboard/ProductivityStats.jsx
import React from 'react';

const ProductivityStats = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Statistiques de productivité</h2>
        <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
          Ce mois-ci
        </button>
      </div>
      
      <div className="space-y-5">
        <ProgressBar 
          title="Tâches complétées" 
          percentage={78} 
          color="blue"
        />
        <ProgressBar 
          title="Emails traités" 
          percentage={65} 
          color="emerald"
        />
        <ProgressBar 
          title="Objectifs mensuels" 
          percentage={42} 
          color="amber"
        />
        <ProgressBar 
          title="Documents créés" 
          percentage={92} 
          color="purple"
        />
      </div>
    </div>
  );
};

const ProgressBar = ({ title, percentage, color }) => {
  const barColor = color === 'blue' ? 'bg-blue-500' : 
                  color === 'emerald' ? 'bg-emerald-500' : 
                  color === 'amber' ? 'bg-amber-500' : 'bg-purple-500';
  
  const textColor = color === 'blue' ? 'text-blue-700 dark:text-blue-400' : 
                   color === 'emerald' ? 'text-emerald-700 dark:text-emerald-400' : 
                   color === 'amber' ? 'text-amber-700 dark:text-amber-400' : 'text-purple-700 dark:text-purple-400';
  
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600 dark:text-gray-400">{title}</span>
        <span className={`font-medium ${textColor}`}>{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
        <div 
          className={`h-2.5 rounded-full ${barColor}`} 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProductivityStats;