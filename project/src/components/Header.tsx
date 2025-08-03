import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  action?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ title, showBack = false, action }) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-[#FADADD]/20 px-4 py-4">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {showBack ? (
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-[#FADADD]/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#FADADD]" />
          </button>
        ) : (
          <div className="w-9" />
        )}
        
        <h1 className="text-xl font-bold text-gray-800 text-center">{title}</h1>
        
        <div className="w-9 flex justify-end">
          {action}
        </div>
      </div>
    </header>
  );
};

export default Header;