import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { UserStats } from '../types';
import { Clock, CheckCircle, Shield } from 'lucide-react';

const data = [
  { name: 'Mon', verifications: 4 },
  { name: 'Tue', verifications: 3 },
  { name: 'Wed', verifications: 7 },
  { name: 'Thu', verifications: 2 },
  { name: 'Fri', verifications: 6 },
  { name: 'Sat', verifications: 8 },
  { name: 'Sun', verifications: 5 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Manage your identity verifications and ZK proofs.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zk-900 border border-zk-800 p-6 rounded-2xl relative overflow-hidden group hover:border-zk-accent/30 transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <CheckCircle className="w-24 h-24 text-zk-accent" />
          </div>
          <div className="relative z-10">
            <p className="text-gray-400 text-sm font-medium mb-1">Total Verifications</p>
            <h3 className="text-3xl font-bold text-white">1,284</h3>
            <div className="mt-4 flex items-center text-xs text-green-400">
               <span className="bg-green-400/10 px-2 py-1 rounded">+12% this week</span>
            </div>
          </div>
        </div>

        <div className="bg-zk-900 border border-zk-800 p-6 rounded-2xl relative overflow-hidden group hover:border-purple-500/30 transition-all">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Shield className="w-24 h-24 text-purple-500" />
          </div>
           <div className="relative z-10">
            <p className="text-gray-400 text-sm font-medium mb-1">Active Schemas</p>
            <h3 className="text-3xl font-bold text-white">8</h3>
             <div className="mt-4 flex items-center text-xs text-purple-400">
               <span className="bg-purple-400/10 px-2 py-1 rounded">2 expiring soon</span>
            </div>
          </div>
        </div>

        <div className="bg-zk-900 border border-zk-800 p-6 rounded-2xl relative overflow-hidden group hover:border-blue-500/30 transition-all">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Clock className="w-24 h-24 text-blue-500" />
          </div>
           <div className="relative z-10">
            <p className="text-gray-400 text-sm font-medium mb-1">Avg. Generation Time</p>
            <h3 className="text-3xl font-bold text-white">1.2s</h3>
             <div className="mt-4 flex items-center text-xs text-blue-400">
               <span className="bg-blue-400/10 px-2 py-1 rounded">Optimized Groth16</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-zk-900 border border-zk-800 p-6 rounded-2xl">
        <h3 className="text-lg font-bold text-white mb-6">Verification Activity</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis 
                dataKey="name" 
                stroke="#6b7280" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
              />
              <YAxis 
                stroke="#6b7280" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip 
                cursor={{fill: '#1f2233'}}
                contentStyle={{ backgroundColor: '#0b0c15', borderColor: '#1f2233', color: '#fff' }}
              />
              <Bar dataKey="verifications" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 2 ? '#bef264' : '#374151'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-zk-900 border border-zk-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-zk-800">
          <h3 className="text-lg font-bold text-white">Recent Verifications</h3>
        </div>
        <div className="divide-y divide-zk-800">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-zk-800/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zk-950 border border-zk-800 flex items-center justify-center">
                  <span className="text-lg">🦄</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Uniswap Trader Tier 3</p>
                  <p className="text-xs text-gray-500">Verified via Ethereum Schema</p>
                </div>
              </div>
              <span className="text-xs font-mono text-zk-accent bg-zk-accent/10 px-2 py-1 rounded">
                Valid
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;