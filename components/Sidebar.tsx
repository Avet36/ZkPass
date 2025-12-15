import React from 'react';
import { LayoutDashboard, ShieldCheck, Box, Settings, FileText, Activity } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: ShieldCheck, label: 'Verify', path: '/verify' },
    { icon: Box, label: 'Projects', path: '/projects' },
    { icon: Activity, label: 'Ecosystem', path: '/ecosystem' },
  ];

  return (
    <div className="hidden md:flex flex-col w-64 h-screen bg-zk-950 border-r border-zk-800 fixed left-0 top-0">
      {/* Logo Area */}
      <div className="flex items-center gap-3 px-6 py-8">
        <div className="w-8 h-8 bg-zk-accent rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-zk-950 transform rotate-45"></div>
        </div>
        <span className="text-xl font-bold tracking-tight text-white">ZkPass<span className="text-zk-accent">.</span></span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              isActive(item.path)
                ? 'bg-zk-800/50 text-zk-accent'
                : 'text-gray-400 hover:text-white hover:bg-zk-800/30'
            }`}
          >
            <item.icon className={`w-5 h-5 ${isActive(item.path) ? 'text-zk-accent' : 'text-gray-500 group-hover:text-white'}`} />
            <span className="font-medium text-sm">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-zk-800">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-gray-400 hover:text-white transition-colors rounded-xl hover:bg-zk-800/30">
            <FileText className="w-5 h-5" />
            <span className="font-medium text-sm">Documentation</span>
        </button>
        <button className="flex items-center gap-3 px-4 py-3 w-full text-gray-400 hover:text-white transition-colors rounded-xl hover:bg-zk-800/30">
            <Settings className="w-5 h-5" />
            <span className="font-medium text-sm">Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;