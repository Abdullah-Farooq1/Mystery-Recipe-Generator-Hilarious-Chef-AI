import React from 'react';

const WhiskIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 18h.01" />
        <path d="M12 18h.01" />
        <path d="M18 18h.01" />
        <path d="M12 12a5 5 0 0 0-5-5" />
        <path d="M12 12a5 5 0 0 1 5-5" />
        <path d="M12 2a5 5 0 0 0-5 5" />
        <path d="M12 2a5 5 0 0 1 5 5" />
    </svg>
);


export const LoadingSpinner: React.FC<{text: string}> = ({ text }) => (
  <div className="flex flex-col items-center justify-center space-y-4 p-8">
    <WhiskIcon className="w-16 h-16 text-amber-400 animate-spin" />
    <p className="text-slate-300 text-lg font-medium">{text}</p>
  </div>
);
