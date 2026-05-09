import React, { useEffect } from 'react';
import { AlertCircle, X } from 'lucide-react';

const Alert = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-20 right-4 z-50 animate-fade-in-down">
      <div className="flex items-center gap-3 bg-red-50 border-l-4 border-red-500 p-4 rounded shadow-lg min-w-[300px]">
        <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
        <p className="text-sm font-medium text-red-800 flex-grow">{message}</p>
        <button 
          onClick={onClose}
          className="text-red-500 hover:text-red-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Alert;
