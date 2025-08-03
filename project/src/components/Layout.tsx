import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Home, Target, CheckSquare, Calendar, MessageCircle, User } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  
  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Home' },
    { path: '/goals', icon: Target, label: 'Goals' },
    { path: '/tasks', icon: CheckSquare, label: 'Tasks' },
    { path: '/cycle', icon: Calendar, label: 'Cycle' },
    { path: '/chat', icon: MessageCircle, label: 'Samanta' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F4] to-[#FADADD]/20">
      <main className="pb-20">
        {children}
      </main>
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-[#FADADD]/30 px-4 py-2">
        <div className="flex justify-around items-center max-w-md mx-auto">
          {navItems.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-[#FADADD]/20 text-[#FADADD] scale-105' 
                    : 'text-gray-500 hover:text-[#FADADD] hover:bg-[#FADADD]/10'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;