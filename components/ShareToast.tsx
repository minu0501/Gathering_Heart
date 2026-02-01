import React, { useEffect } from 'react';

interface ShareToastProps {
  message: string;
  onClose: () => void;
  onShare: () => void;
}

export const ShareToast: React.FC<ShareToastProps> = ({ message, onClose, onShare }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000); // Auto close after 5 seconds
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up w-[90%] max-w-sm">
      <div className="bg-slate-800/90 backdrop-blur-md text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between gap-4 border border-slate-700">
        <div className="flex-1 text-sm font-medium">
          {message}
        </div>
        <button 
          onClick={onShare}
          className="bg-[#FAE100] hover:bg-[#FEE500] text-[#371D1E] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-1.5"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M12 3c-4.97 0-9 3.185-9 7.115 0 2.555 1.706 4.8 4.27 6.096-.18.665-.65 2.417-.744 2.784-.117.464.17.456.357.332.274-.18 4.364-2.97 5.116-3.49.566.082 1.15.127 1.751.127 4.97 0 9-3.185 9-7.115S17.22 3 12 3z"/>
          </svg>
          공유
        </button>
        <button 
          onClick={onClose}
          className="text-slate-400 hover:text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18"/><path d="m6 6 18 12"/>
          </svg>
        </button>
      </div>
    </div>
  );
};