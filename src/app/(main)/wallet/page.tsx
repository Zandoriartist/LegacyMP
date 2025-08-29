import { PageHeader } from '@/components/layout/page-header';
import { NftCard } from '@/components/nft-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockNfts } from '@/lib/data';
import type { NFT } from '@/lib/types';

export default function WalletPage() {
  const createdNfts = mockNfts.filter(nft => nft.ownerId === 'user1');
  const collectedNfts = mockNfts.filter(nft => nft.ownerId !== 'user1');

  const NftGrid = ({ nfts }: { nfts: NFT[] }) => (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {nfts.map((nft) => (
        <NftCard key={nft.id} nft={nft} />
      ))}
    </div>
  );

  return (
    <div className="flex flex-col">
      <PageHeader title="My Wallet" subtitle="A gallery of your created and collected assets." />
      <div className="flex-1 p-6 md:p-8">
        <Tabs defaultValue="collected" className="space-y-4">
          <TabsList>
            <TabsTrigger value="collected">Collected</TabsTrigger>
            <TabsTrigger value="created">Created</TabsTrigger>
          </TabsList>
          <TabsContent value="collected">
            <NftGrid nfts={collectedNfts} />
          </TabsContent>
          <TabsContent value="created">
            <NftGrid nfts={createdNfts} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
