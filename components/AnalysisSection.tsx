import React from 'react';
import { CheckCircleIcon } from './icons';

interface AnalysisSectionProps {
  title: string;
  items: string[];
  icon: React.ReactNode;
  color: 'yellow' | 'sky' | 'red';
}

const colorClasses = {
    yellow: {
        border: 'border-yellow-500/30',
        text: 'text-yellow-400',
        bg: 'bg-yellow-900/10'
    },
    sky: {
        border: 'border-sky-500/30',
        text: 'text-sky-400',
        bg: 'bg-sky-900/10'
    },
    red: {
        border: 'border-red-500/30',
        text: 'text-red-400',
        bg: 'bg-red-900/10'
    }
}

export const AnalysisSection: React.FC<AnalysisSectionProps> = ({ title, items, icon, color }) => {
    const classes = colorClasses[color];

    return (
    <div className={`flex flex-col h-full bg-gray-800/70 p-6 rounded-xl border ${classes.border} shadow-lg backdrop-blur-sm`}>
      <div className="flex items-center mb-4">
        {icon}
        <h3 className={`ml-3 text-xl font-semibold ${classes.text}`}>{title}</h3>
      </div>
      <ul className="space-y-4 text-gray-300 flex-grow">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <CheckCircleIcon className={`flex-shrink-0 w-5 h-5 mt-1 mr-3 ${classes.text}/70`} />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};