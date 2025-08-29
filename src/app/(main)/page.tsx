import { PageHeader } from '@/components/layout/page-header';
import { CollectionCard } from '@/components/collection-card';
import { NftCard } from '@/components/nft-card';
import { mockCollections, mockNfts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  const topSellers = [...mockNfts].sort((a, b) => b.price.amount - a.price.amount).slice(0, 4);
  const newCollections = [...mockCollections].slice(0, 3);

  return (
    <div className="flex flex-col">
      <PageHeader title="Legacy Marketplace" subtitle="The future of digital collectibles." />
      <div className="flex-1 space-y-8 p-6 md:p-8">
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold tracking-tight">Top Sellers</h2>
            <Button variant="ghost">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {topSellers.map((nft) => (
              <NftCard key={nft.id} nft={nft} />
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold tracking-tight">New Collections</h2>
            <Button variant="ghost">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {newCollections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
