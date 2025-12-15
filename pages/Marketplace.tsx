import React, { useState } from 'react';
import { Schema } from '../types';
import { Filter, Search } from 'lucide-react';
import SchemaModal from '../components/SchemaModal';

const MOCK_SCHEMAS: Schema[] = [
  {
    id: '1',
    title: 'Binance KYC Level 2',
    category: 'Identity',
    platform: 'Binance',
    description: 'Prove you have completed KYC Level 2 on Binance without revealing your identity documents.',
    mints: 12500,
    icon: 'https://picsum.photos/seed/binance/100/100',
    isNew: true
  },
  {
    id: '2',
    title: 'Uber Rating > 4.8',
    category: 'Social',
    platform: 'Uber',
    description: 'Verify that your rider rating is above 4.8 stars to access premium DAO benefits.',
    mints: 3400,
    icon: 'https://picsum.photos/seed/uber/100/100'
  },
  {
    id: '3',
    title: 'Discord Server Owner',
    category: 'Social',
    platform: 'Discord',
    description: 'Prove ownership of a Discord server with more than 1000 members.',
    mints: 8900,
    icon: 'https://picsum.photos/seed/discord/100/100'
  },
  {
    id: '4',
    title: 'Steam Account Age > 5Y',
    category: 'Gaming',
    platform: 'Steam',
    description: 'Verify your Steam account is older than 5 years for veteran status in game guilds.',
    mints: 15200,
    icon: 'https://picsum.photos/seed/steam/100/100'
  },
  {
    id: '5',
    title: 'Coinbase Assets > $10k',
    category: 'Financial',
    platform: 'Coinbase',
    description: 'Prove you hold more than $10k in assets on Coinbase without revealing exact balance.',
    mints: 670,
    icon: 'https://picsum.photos/seed/coinbase/100/100',
    isNew: true
  },
  {
    id: '6',
    title: 'Twitter Blue Subscriber',
    category: 'Social',
    platform: 'Twitter',
    description: 'Verify you are an active Twitter Blue subscriber.',
    mints: 45000,
    icon: 'https://picsum.photos/seed/twitter/100/100'
  }
];

const Marketplace: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSchema, setSelectedSchema] = useState<Schema | null>(null);

  const categories = ['All', 'Identity', 'Financial', 'Social', 'Gaming'];

  const filteredSchemas = MOCK_SCHEMAS.filter(schema => {
    const matchesCategory = selectedCategory === 'All' || schema.category === selectedCategory;
    const matchesSearch = schema.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          schema.platform.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Schema Market</h1>
          <p className="text-gray-400">Explore and verify with thousands of data schemas.</p>
        </div>
        
        <div className="flex items-center gap-3">
             <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-zk-accent transition-colors" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search schemas..." 
                  className="bg-zk-900 border border-zk-800 text-sm text-white pl-10 pr-4 py-2.5 rounded-xl focus:border-zk-accent/50 focus:outline-none w-64 transition-all"
                />
             </div>
             <button className="bg-zk-900 border border-zk-800 p-2.5 rounded-xl text-gray-400 hover:text-white hover:border-gray-600 transition-colors">
                <Filter className="w-5 h-5" />
             </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat 
                ? 'bg-zk-accent text-black' 
                : 'bg-zk-900 text-gray-400 border border-zk-800 hover:border-gray-600 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredSchemas.map((schema) => (
          <div 
            key={schema.id}
            onClick={() => setSelectedSchema(schema)}
            className="group bg-zk-900 border border-zk-800 rounded-2xl p-5 hover:border-zk-accent/50 hover:shadow-[0_0_20px_rgba(190,242,100,0.1)] transition-all cursor-pointer flex flex-col h-full"
          >
            <div className="flex justify-between items-start mb-4">
              <img src={schema.icon} alt={schema.platform} className="w-12 h-12 rounded-xl object-cover bg-zk-950" />
              {schema.isNew && (
                <span className="bg-zk-accent/20 text-zk-accent text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                  New
                </span>
              )}
            </div>

            <h3 className="text-white font-bold text-lg mb-1 group-hover:text-zk-accent transition-colors">{schema.title}</h3>
            <p className="text-xs text-gray-500 mb-4">{schema.platform}</p>
            
            <p className="text-gray-400 text-sm line-clamp-2 mb-6 flex-grow">{schema.description}</p>

            <div className="flex items-center justify-between border-t border-zk-800 pt-4 mt-auto">
              <span className="text-xs text-gray-500 font-mono">
                {schema.mints.toLocaleString()} Mints
              </span>
              <span className="text-xs font-bold text-zk-accent">
                Free
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedSchema && (
        <SchemaModal 
            schema={selectedSchema} 
            isOpen={!!selectedSchema} 
            onClose={() => setSelectedSchema(null)} 
        />
      )}
    </div>
  );
};

export default Marketplace;