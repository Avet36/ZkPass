import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, CheckCircle2, Loader2, Lock, ArrowRight } from 'lucide-react';
import { Schema } from '../types';
import { generateMockZKProof } from '../services/geminiService';

interface SchemaModalProps {
  schema: Schema;
  isOpen: boolean;
  onClose: () => void;
}

const SchemaModal: React.FC<SchemaModalProps> = ({ schema, isOpen, onClose }) => {
  const [step, setStep] = useState< 'intro' | 'verifying' | 'success'>('intro');
  const [proofData, setProofData] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep('intro');
      setProofData(null);
    }
  }, [isOpen]);

  const handleVerify = async () => {
    setStep('verifying');
    
    // Simulate API delay + Gemini Generation
    const data = await generateMockZKProof(schema.title, schema.platform);
    
    setProofData(data);
    setStep('success');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-zk-900 border border-zk-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl shadow-black/50">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zk-800">
          <div className="flex items-center gap-3">
             <img src={schema.icon} alt={schema.platform} className="w-10 h-10 rounded-full bg-zk-800 object-cover" />
             <div>
               <h3 className="text-lg font-bold text-white">{schema.title}</h3>
               <p className="text-xs text-gray-500">Provided by {schema.platform}</p>
             </div>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 'intro' && (
            <div className="space-y-6">
              <div className="bg-zk-950/50 p-4 rounded-xl border border-zk-800/50">
                <h4 className="text-sm font-semibold text-gray-300 mb-2">Description</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{schema.description}</p>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-zk-accent" />
                    <span>Privacy Preserved</span>
                </div>
                <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-zk-accent" />
                    <span>Local Verification</span>
                </div>
              </div>

              <button 
                onClick={handleVerify}
                className="w-full py-3 bg-zk-accent hover:bg-zk-accentHover text-black font-bold rounded-xl transition-all flex items-center justify-center gap-2"
              >
                Start Verification <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 'verifying' && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
               <Loader2 className="w-12 h-12 text-zk-accent animate-spin" />
               <h3 className="text-lg font-medium text-white">Generating Zero-Knowledge Proof...</h3>
               <p className="text-sm text-gray-500 max-w-xs">Using Gemini AI to simulate circuit constraints and witness generation.</p>
            </div>
          )}

          {step === 'success' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="flex flex-col items-center justify-center text-center space-y-2">
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-2">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Verification Successful</h3>
                  <p className="text-sm text-gray-500">Your data has been verified without revealing sensitive info.</p>
               </div>

               <div className="bg-zk-950 p-4 rounded-xl border border-zk-800 font-mono text-xs text-gray-400 overflow-x-auto">
                 <div className="flex justify-between items-center mb-2 border-b border-zk-800 pb-2">
                    <span className="text-gray-500">Proof Output (Mock)</span>
                    <span className="text-zk-accent">Groth16</span>
                 </div>
                 <pre>{proofData}</pre>
               </div>

               <button 
                onClick={onClose}
                className="w-full py-3 bg-zk-800 hover:bg-zk-700 text-white font-medium rounded-xl transition-all"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SchemaModal;