export interface Schema {
  id: string;
  title: string;
  category: 'Identity' | 'Financial' | 'Social' | 'Gaming';
  platform: string; // e.g., "Discord", "Binance", "Uber"
  description: string;
  mints: number;
  isNew?: boolean;
  icon: string; // URL or Lucide icon name placeholder
}

export interface UserStats {
  totalVerifications: number;
  schemasUsed: number;
  walletAddress: string | null;
  balance: number;
}

export interface VerificationResult {
  verified: boolean;
  proof: string;
  timestamp: string;
  details: string;
}