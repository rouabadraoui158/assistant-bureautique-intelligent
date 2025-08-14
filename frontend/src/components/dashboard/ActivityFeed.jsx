// src/components/dashboard/ActivityFeed.jsx
import React from 'react';

const ActivityFeed = () => {
  const activities = [
    {
      id: 1,
      title: "Nouvel email de Jean Dupont",
      time: "Il y a 15 minutes",
      category: "Email",
      priority: "high"
    },
    {
      id: 2,
      title: "Tâche 'Rapport trimestriel' en retard",
      time: "Il y a 2 heures",
      category: "Tâche",
      priority: "medium"
    },
    {
      id: 3,
      title: "Réunion d'équipe à 14h00",
      time: "Aujourd'hui",
      category: "Réunion",
      priority: "low"
    },
    {
      id: 4,
      title: "Document 'Contrat client' prêt à signer",
      time: "Hier",
      category: "Document",
      priority: "medium"
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">Activités récentes</h2>
        <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
          Voir tout
        </button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity) => (
          <div 
            key={activity.id} 
            className="flex items-start p-4 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <div className={`w-3 h-3 rounded-full mt-2 mr-4 ${
              activity.priority === 'high' ? 'bg-red-500' : 
              activity.priority === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
            }`}></div>
            <div className="flex-1">
              <p className="font-medium text-gray-800 dark:text-gray-200">{activity.title}</p>
              <div className="flex justify-between mt-1">
                <span className="text-sm text-gray-600 dark:text-gray-400">{activity.time}</span>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  activity.category === 'Email' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' : 
                  activity.category === 'Tâche' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                  activity.category === 'Réunion' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' :
                  'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
                }`}>
                  {activity.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;