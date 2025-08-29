export type NFT = {
  id: string;
  ownerId: string;
  collectionId: string | null;
  name: string;
  description: string;
  media: {
    originalUrl: string;
    optimizedUrl: string;
    mime: string;
  };
  price: {
    amount: number;
    currency: string;
  };
  onSale: boolean;
  status: 'draft' | 'minting' | 'minted' | 'listed' | 'sold';
  createdAt: string;
};

export type Collection = {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  coverUrl: string;
  stats: {
    sales: number;
    volume: number;
  };
};

export type User = {
  id: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
  socials: {
    twitter?: string;
    github?: string;
  };
  wallets: { chain: string; addr: string }[];
  verified: boolean;
};

export type Stat = {
  label: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative';
};
