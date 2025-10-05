
import React from 'react';

interface TechIconProps {
  name: string;
  icon: React.ReactNode;
}

export const TechIcon: React.FC<TechIconProps> = ({ name, icon }) => {
  return (
    <div className="flex items-center gap-3 bg-slate-800 py-2 px-4 rounded-lg ring-1 ring-slate-700 hover:bg-slate-700/50 transition-colors">
      <div className="text-sky-400">{icon}</div>
      <span className="text-sm font-medium text-slate-300">{name}</span>
    </div>
  );
};
