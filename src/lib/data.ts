import type { NFT, Collection, Stat, User } from '@/lib/types';

export const mockNfts: NFT[] = [
  {
    id: '1',
    ownerId: 'user1',
    collectionId: 'col1',
    name: 'Cyber Orb',
    description: 'A glowing orb from a digital future.',
    media: {
      originalUrl: 'https://picsum.photos/seed/a/600/600',
      optimizedUrl: 'https://picsum.photos/seed/a/600/600',
      mime: 'image/jpeg',
    },
    price: { amount: 150.5, currency: 'XLM' },
    onSale: true,
    status: 'listed',
    createdAt: '2024-05-20T10:00:00Z',
  },
  {
    id: '2',
    ownerId: 'user2',
    collectionId: 'col2',
    name: 'Gilded Skull',
    description: 'A rare artifact from a forgotten kingdom.',
    media: {
      originalUrl: 'https://picsum.photos/seed/b/600/600',
      optimizedUrl: 'https://picsum.photos/seed/b/600/600',
      mime: 'image/jpeg',
    },
    price: { amount: 520, currency: 'XLM' },
    onSale: true,
    status: 'listed',
    createdAt: '2024-05-19T14:30:00Z',
  },
  {
    id: '3',
    ownerId: 'user1',
    collectionId: 'col1',
    name: 'Quantum Flux',
    description: 'A visual representation of quantum energy.',
    media: {
      originalUrl: 'https://picsum.photos/seed/c/600/600',
      optimizedUrl: 'https://picsum.photos/seed/c/600/600',
      mime: 'image/jpeg',
    },
    price: { amount: 210.0, currency: 'XLM' },
    onSale: false,
    status: 'minted',
    createdAt: '2024-05-18T18:00:00Z',
  },
  {
    id: '4',
    ownerId: 'user3',
    collectionId: 'col3',
    name: 'Legacy Code',
    description: 'The first lines of code for the new world.',
    media: {
      originalUrl: 'https://picsum.photos/seed/d/600/600',
      optimizedUrl: 'https://picsum.photos/seed/d/600/600',
      mime: 'image/jpeg',
    },
    price: { amount: 1000.0, currency: 'XLM' },
    onSale: true,
    status: 'listed',
    createdAt: '2024-05-21T09:00:00Z',
  },
  {
    id: '5',
    ownerId: 'user4',
    collectionId: null,
    name: 'Solitary Monk',
    description: 'A 1-of-1 piece representing solitude.',
    media: {
      originalUrl: 'https://picsum.photos/seed/e/600/600',
      optimizedUrl: 'https://picsum.photos/seed/e/600/600',
      mime: 'image/jpeg',
    },
    price: { amount: 880.0, currency: 'XLM' },
    onSale: true,
    status: 'listed',
    createdAt: '2024-05-17T11:45:00Z',
  },
    {
    id: '6',
    ownerId: 'user2',
    collectionId: 'col2',
    name: 'Cosmic Dream',
    description: 'A dream captured from the cosmos.',
    media: {
      originalUrl: 'https://picsum.photos/seed/f/600/600',
      optimizedUrl: 'https://picsum.photos/seed/f/600/600',
      mime: 'image/jpeg',
    },
    price: { amount: 350.0, currency: 'XLM' },
    onSale: true,
    status: 'listed',
    createdAt: '2024-05-22T12:00:00Z',
  },
];

export const mockCollections: Collection[] = [
  {
    id: 'col1',
    ownerId: 'user1',
    name: 'Digital Relics',
    description: 'Artifacts from the digital age.',
    coverUrl: 'https://picsum.photos/seed/g/800/400',
    stats: { sales: 120, volume: 45000 },
  },
  {
    id: 'col2',
    ownerId: 'user2',
    name: 'Gilded Age',
    description: 'A collection of golden treasures.',
    coverUrl: 'https://picsum.photos/seed/h/800/400',
    stats: { sales: 50, volume: 80000 },
  },
  {
    id: 'col3',
    ownerId: 'user3',
    name: 'Genesis Blocks',
    description: 'The foundational pieces of the blockchain.',
    coverUrl: 'https://picsum.photos/seed/i/800/400',
    stats: { sales: 5, volume: 150000 },
  },
];

export const mockUser: User = {
  id: 'user1',
  displayName: 'Creator One',
  bio: 'Building the future on the Stellar network.',
  avatarUrl: 'https://picsum.photos/seed/j/200/200',
  socials: { twitter: 'creator_one', github: 'creatorone' },
  wallets: [{ chain: 'Stellar', addr: 'GABC...DXYZ' }],
  verified: true,
};

export const creatorStats: Stat[] = [
    { label: 'Total Volume', value: '125,000 XLM', change: '+15.2%', changeType: 'positive' },
    { label: 'Total Sales', value: '85', change: '+5', changeType: 'positive' },
    { label: 'NFTs Minted', value: '120', change: '+10', changeType: 'positive' },
    { label: 'Gifts Sent', value: '15' },
];

export const collectorStats: Stat[] = [
    { label: 'Total Spent', value: '89,000 XLM' },
    { label: 'NFTs Purchased', value: '62' },
    { label: 'Collections Owned', value: '12' },
    { label: 'Gifts Received', value: '8' },
];


export const salesData = [
  { date: 'Jan', sales: 4000 },
  { date: 'Feb', sales: 3000 },
  { date: 'Mar', sales: 5000 },
  { date: 'Apr', sales: 4500 },
  { date: 'May', sales: 6000 },
  { date: 'Jun', sales: 5500 },
];
