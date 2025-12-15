import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Verify from './pages/Verify';

const App: React.FC = () => {
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);

  const handleConnect = () => {
    if (!walletConnected) {
      setWalletConnected(true);
      setWalletAddress("0x71C...9A23");
    } else {
      setWalletConnected(false);
      setWalletAddress(null);
    }
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-zk-950 font-sans text-white selection:bg-zk-accent selection:text-black">
        <Sidebar />
        
        <div className="md:ml-64 min-h-screen flex flex-col">
          <Header 
            walletConnected={walletConnected} 
            onConnect={handleConnect} 
            walletAddress={walletAddress}
          />
          
          <main className="flex-1 overflow-x-hidden">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route 
                path="/verify" 
                element={
                  <Verify 
                    walletConnected={walletConnected} 
                    onConnect={handleConnect} 
                  />
                } 
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <footer className="p-8 border-t border-zk-800 text-center text-gray-600 text-sm">
            <p>© 2024 ZkPass Portal Clone. Built for demo purposes.</p>
          </footer>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;