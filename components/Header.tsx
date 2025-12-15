import React from 'react';
import { Bell, Search, Wallet } from 'lucide-react';

interface HeaderProps {
  walletConnected: boolean;
  onConnect: () => void;
  walletAddress: string | null;
}

const Header: React.FC<HeaderProps> = ({ walletConnected, onConnect, walletAddress }) => {
  return (
    <header className="flex items-center justify-between h-20 px-8 border-b border-zk-800 bg-zk-950/50 backdrop-blur-md sticky top-0 z-40 ml-0 md:ml-64">
      {/* Search Bar */}
      <div className="flex items-center bg-zk-900 border border-zk-800 rounded-full px-4 py-2 w-96 focus-within:border-zk-accent/50 transition-colors">
        <Search className="w-4 h-4 text-gray-500 mr-3" />
        <input 
          type="text" 
          placeholder="Search schemas, projects..." 
          className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-gray-600"
        />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="h-6 w-px bg-zk-800"></div>

        <button 
          onClick={onConnect}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
            walletConnected 
              ? 'bg-zk-800 text-zk-accent border border-zk-700' 
              : 'bg-zk-accent text-black hover:bg-zk-accentHover'
          }`}
        >
          <Wallet className="w-4 h-4" />
          {walletConnected ? (
            <span>{walletAddress?.slice(0, 6)}...{walletAddress?.slice(-4)}</span>
          ) : (
            <span>Connect Wallet</span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;