import React from 'react';

interface CanvasFallbackProps {
  message?: string;
}

export const CanvasFallback: React.FC<CanvasFallbackProps> = ({ 
  message = "Canvas rendering is not supported in your browser" 
}) => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 bg-gray-50 dark:bg-gray-900">
      {/* Simple subtle pattern fallback */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{ 
          backgroundImage: 'linear-gradient(45deg, #0002 25%, transparent 25%), linear-gradient(135deg, #0002 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #0002 75%), linear-gradient(135deg, transparent 75%, #0002 75%)',
          backgroundPosition: '0 0, 10px 0, 10px -10px, 0px 10px',
          backgroundSize: '20px 20px',
          backgroundRepeat: 'repeat'
        }}></div>
      </div>
      
      {/* Discreet message shown only for screen readers */}
      <span className="sr-only">{message}</span>
    </div>
  );
};
