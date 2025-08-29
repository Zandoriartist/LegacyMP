import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Collection } from '@/lib/types';

interface CollectionCardProps {
  collection: Collection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <Card className="overflow-hidden border-2 border-transparent hover:border-primary transition-all group">
      <CardHeader className="p-0">
        <div className="relative aspect-video w-full">
          <Image
            src={collection.coverUrl}
            alt={collection.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            data-ai-hint="collection abstract"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-lg truncate">{collection.name}</CardTitle>
        <p className="text-sm text-muted-foreground truncate">{collection.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 text-sm text-muted-foreground flex justify-between">
        <span>{collection.stats.sales.toLocaleString()} items</span>
        <span>Vol: {collection.stats.volume.toLocaleString()}</span>
      </CardFooter>
    </Card>
  );
}
