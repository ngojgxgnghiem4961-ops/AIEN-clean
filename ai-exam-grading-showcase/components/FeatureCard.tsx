
import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg hover:shadow-indigo-500/30 transition-shadow duration-300 ring-1 ring-slate-700 h-full">
      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-500/10 mb-4 ring-1 ring-indigo-500/30">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400">{description}</p>
    </div>
  );
};
