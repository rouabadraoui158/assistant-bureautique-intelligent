import React from 'react';
import { motion } from 'framer-motion';

const Widget = ({ title, value, color, description }) => {
  const bgColor = color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' : 
                 color === 'amber' ? 'bg-amber-100 dark:bg-amber-900/30' : 
                 'bg-emerald-100 dark:bg-emerald-900/30';
  
  const textColor = color === 'blue' ? 'text-blue-600 dark:text-blue-400' : 
                   color === 'amber' ? 'text-amber-600 dark:text-amber-400' : 
                   'text-emerald-600 dark:text-emerald-400';
  
  const borderColor = color === 'blue' ? 'border-blue-500' : 
                     color === 'amber' ? 'border-amber-500' : 
                     'border-emerald-500';

  // Icônes SVG pour les widgets
  const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );

  const TaskIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  );

  const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );

  const getIcon = () => {
    if (title.includes('Emails')) return <MailIcon />;
    if (title.includes('Tâches')) return <TaskIcon />;
    return <CalendarIcon />;
  };

  return (
    <motion.div 
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border-l-4 ${borderColor} transition-all hover:shadow-lg`}
      whileHover={{ y: -5 }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-medium text-gray-600 dark:text-gray-400 mb-2">{title}</h3>
          <p className={`text-4xl font-bold ${textColor}`}>{value}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{description}</p>
        </div>
        <div className={`${bgColor} p-3 rounded-lg`}>
          {getIcon()}
        </div>
      </div>
    </motion.div>
  );
};

export default Widget;