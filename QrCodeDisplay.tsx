import React from 'react';
import { DownloadIcon, TrashIcon, QrCodeIcon } from '../constants';

interface QrCodeDisplayProps {
  qrCodeDataUrl: string;
  onReset: () => void;
}

const Placeholder: React.FC = () => (
    <div className="w-64 h-64 border-2 border-dashed border-gray-600 rounded-xl flex flex-col items-center justify-center text-gray-500">
        <QrCodeIcon className="w-16 h-16 mb-4" />
        <span className="text-center font-medium">Your QR Code will appear here</span>
    </div>
);


export const QrCodeDisplay: React.FC<QrCodeDisplayProps> = ({ qrCodeDataUrl, onReset }) => {
  const handleDownload = () => {
    if (!qrCodeDataUrl) return;
    const link = document.createElement('a');
    link.href = qrCodeDataUrl;
    link.download = 'emergency-qr-code.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!qrCodeDataUrl) {
    return <Placeholder />;
  }
  
  return (
    <div className="flex flex-col items-center space-y-6 animate-fade-in">
        <div className="bg-white p-4 rounded-xl shadow-lg shadow-cyan-500/20">
            <img src={qrCodeDataUrl} alt="Generated QR Code" className="w-56 h-56" />
        </div>
        <div className="flex space-x-4">
            <button
            onClick={handleDownload}
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
            >
            <DownloadIcon className="w-5 h-5 mr-2" />
            Download
            </button>
            <button
            onClick={onReset}
            className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
            >
            <TrashIcon className="w-5 h-5 mr-2" />
            Clear
            </button>
        </div>
        <style>{`
            @keyframes fade-in {
                from { opacity: 0; transform: scale(0.9); }
                to { opacity: 1; transform: scale(1); }
            }
            .animate-fade-in {
                animation: fade-in 0.5s ease-out forwards;
            }
        `}</style>
    </div>
  );
};
