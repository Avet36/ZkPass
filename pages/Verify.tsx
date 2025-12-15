import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  X,
  Check,
  Wallet,
  AlertCircle
} from 'lucide-react';

interface VerifyProps {
  walletConnected: boolean;
  onConnect: () => void;
}

interface WalletData {
  id: string;
  name: string;
  detail: string;
  placeholder: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor?: string;
  action: 'Manage' | 'Bind';
}

const Verify: React.FC<VerifyProps> = ({ walletConnected, onConnect }) => {
  // Initial State with famous Crypto Wallets and Official Logos
  const [wallets, setWallets] = useState<WalletData[]>([
    { 
      id: 'metamask', 
      name: 'MetaMask', 
      detail: '', 
      placeholder: 'Enter ETH Address', 
      icon: <img src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg" alt="MetaMask" className="w-6 h-6 object-contain" />, 
      iconBg: 'bg-transparent', 
      action: 'Bind' 
    },
    { 
      id: 'trust', 
      name: 'Trust Wallet', 
      detail: '', 
      placeholder: 'Enter Trust Wallet Address', 
      icon: <img src="https://assets.coingecko.com/coins/images/11085/standard/Trust.png" alt="Trust" className="w-full h-full object-cover" />, 
      iconBg: 'bg-transparent', 
      action: 'Bind' 
    },
    { 
      id: 'phantom', 
      name: 'Phantom', 
      detail: '', 
      placeholder: 'Enter Solana Address', 
      icon: <img src="https://avatars.githubusercontent.com/u/78782331?s=200" alt="Phantom" className="w-full h-full object-cover" />, 
      iconBg: 'bg-transparent', 
      action: 'Bind' 
    },
    { 
      id: 'walletconnect', 
      name: 'WalletConnect', 
      detail: '', 
      placeholder: 'Paste Connection URI', 
      icon: <img src="https://avatars.githubusercontent.com/u/37784886?s=200" alt="WalletConnect" className="w-full h-full object-cover" />, 
      iconBg: 'bg-transparent', 
      action: 'Bind' 
    },
    { 
      id: 'coinbase', 
      name: 'Coinbase Wallet', 
      detail: '', 
      placeholder: 'Enter Coinbase Wallet Address', 
      icon: <img src="https://avatars.githubusercontent.com/u/1885080?s=200" alt="Coinbase" className="w-full h-full object-cover" />, 
      iconBg: 'bg-transparent', 
      action: 'Bind' 
    },
    { 
      id: 'okx', 
      name: 'OKX Wallet', 
      detail: '', 
      placeholder: 'Enter OKX Address', 
      icon: <img src="https://static.okx.com/cdn/assets/imgs/232/6684074558265003.png" alt="OKX" className="w-full h-full object-cover rounded-full" />, 
      iconBg: 'bg-white', 
      action: 'Bind' 
    },
    { 
      id: 'bitget', 
      name: 'BitGet Wallet', 
      detail: '', 
      placeholder: 'Enter BitGet Address', 
      icon: <img src="https://assets.coingecko.com/coins/images/27976/standard/bgb.png" alt="BitGet" className="w-full h-full object-cover rounded-full" />, 
      iconBg: 'bg-transparent', 
      action: 'Bind' 
    },
    { 
      id: 'rainbow', 
      name: 'Rainbow', 
      detail: '', 
      placeholder: 'Enter Rainbow Address', 
      icon: <img src="https://avatars.githubusercontent.com/u/48327834?s=200" alt="Rainbow" className="w-full h-full object-cover" />, 
      iconBg: 'bg-transparent', 
      action: 'Bind' 
    },
  ]);

  const [editingWallet, setEditingWallet] = useState<WalletData | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [showConnectAlert, setShowConnectAlert] = useState(false);

  const handleActionClick = (wallet: WalletData) => {
    if (!walletConnected) {
      setShowConnectAlert(true);
      return;
    }
    setEditingWallet(wallet);
    setInputValue(wallet.detail);
  };

  const handleCloseModal = () => {
    setEditingWallet(null);
    setInputValue('');
  };

  const handleSave = () => {
    if (editingWallet) {
      setWallets(prev => prev.map(w => 
        w.id === editingWallet.id 
          ? { ...w, detail: inputValue, action: inputValue ? 'Manage' : 'Bind' } 
          : w
      ));
      handleCloseModal();
    }
  };

  const triggerConnect = () => {
    onConnect();
    setShowConnectAlert(false);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Breadcrumb Header */}
      <div className="flex items-center gap-2 mb-8 text-sm">
        <span className="text-gray-500">Profile</span>
        <span className="text-gray-700">{'<'}</span>
        <span className="text-white font-bold text-lg">Settings</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Inner Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-zk-800/30 rounded-xl transition-colors text-sm font-medium">
            <User className="w-4 h-4" />
            Edit Profile
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-zk-800/50 text-white rounded-xl transition-colors text-sm font-medium border border-zk-800">
            <Settings className="w-4 h-4" />
            Wallets
          </button>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 space-y-8">
          
          {/* Wallets Section */}
          <section>
             <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-bold text-sm">Wallets</h2>
                {!walletConnected && (
                  <div className="flex items-center gap-2 text-xs text-yellow-500 bg-yellow-500/10 px-3 py-1.5 rounded-lg border border-yellow-500/20">
                    <AlertCircle className="w-3 h-3" />
                    <span>Connect main wallet to manage</span>
                  </div>
                )}
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {wallets.map((wallet) => (
                  <WalletCard 
                    key={wallet.id}
                    data={wallet}
                    onAction={() => handleActionClick(wallet)}
                  />
                ))}
             </div>
          </section>

        </div>
      </div>

      {/* Connect Wallet Alert Modal */}
      {showConnectAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-zk-900 border border-zk-800 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl p-6 text-center">
             <div className="w-16 h-16 bg-zk-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wallet className="w-8 h-8 text-gray-400" />
             </div>
             <h3 className="text-xl font-bold text-white mb-2">Connect Wallet</h3>
             <p className="text-gray-400 text-sm mb-6">You need to connect your primary wallet before you can bind or manage other wallets.</p>
             <div className="flex gap-3">
               <button 
                 onClick={() => setShowConnectAlert(false)}
                 className="flex-1 py-2.5 bg-zk-800 hover:bg-zk-700 text-white rounded-xl text-sm font-medium transition-colors"
               >
                 Cancel
               </button>
               <button 
                 onClick={triggerConnect}
                 className="flex-1 py-2.5 bg-zk-accent hover:bg-zk-accentHover text-black rounded-xl text-sm font-bold transition-colors"
               >
                 Connect Now
               </button>
             </div>
          </div>
        </div>
      )}

      {/* Edit/Bind Modal */}
      {editingWallet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zk-900 border border-zk-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-zk-800">
              <h3 className="text-lg font-bold text-white">
                {editingWallet.detail ? `Manage ${editingWallet.name}` : `Bind ${editingWallet.name}`}
              </h3>
              <button onClick={handleCloseModal} className="text-gray-500 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-full ${editingWallet.iconBg} ${editingWallet.iconColor || 'text-white'} flex items-center justify-center overflow-hidden`}>
                  {editingWallet.icon}
                </div>
                <div>
                  <p className="text-white font-medium">{editingWallet.name}</p>
                  <p className="text-xs text-gray-500">Enter your wallet address to verify ownership.</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5">
                  Wallet Address / URI
                </label>
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={editingWallet.placeholder}
                  className="w-full bg-zk-950 border border-zk-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-zk-accent/50 transition-colors font-mono"
                  autoFocus
                />
              </div>

              <div className="flex gap-3 mt-6">
                <button 
                  onClick={handleCloseModal}
                  className="flex-1 py-2.5 bg-zk-800 hover:bg-zk-700 text-white rounded-xl text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  className="flex-1 py-2.5 bg-[#6366f1] hover:bg-[#4f46e5] text-white rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface WalletCardProps {
  data: WalletData;
  onAction: () => void;
}

const WalletCard: React.FC<WalletCardProps> = ({ data, onAction }) => {
  return (
    <div className="bg-zk-900 border border-zk-800 rounded-xl p-4 flex items-center justify-between group hover:border-zk-800/80 transition-all">
      <div className="flex items-center gap-3 overflow-hidden">
        <div className={`w-10 h-10 rounded-full ${data.iconBg} ${data.iconColor || 'text-white'} flex items-center justify-center flex-shrink-0 overflow-hidden`}>
          {data.icon}
        </div>
        <div className="min-w-0">
          <p className="text-white text-sm font-medium">{data.name}</p>
          {data.detail ? (
            <p className="text-gray-500 text-xs truncate font-mono">{data.detail}</p>
          ) : (
            <p className="text-gray-600 text-xs italic">Not connected</p>
          )}
        </div>
      </div>
      <button 
        onClick={onAction}
        className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-colors ml-2 ${
          data.action === 'Bind' 
            ? 'bg-zk-accent hover:bg-zk-accentHover text-black' 
            : 'bg-[#6366f1] hover:bg-[#4f46e5] text-white'
        }`}
      >
        {data.action}
      </button>
    </div>
  );
};

export default Verify;