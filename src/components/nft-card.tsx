import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { NFT } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

interface NftCardProps {
  nft: NFT;
}

export function NftCard({ nft }: NftCardProps) {
  return (
    <Card className="overflow-hidden border-2 border-transparent hover:border-primary transition-all group">
      <CardHeader className="p-0">
        <div className="relative aspect-square w-full">
          <Image
            src={nft.media.optimizedUrl}
            alt={nft.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            data-ai-hint="nft abstract"
          />
           <Button variant="ghost" size="icon" className="absolute top-2 right-2 bg-card/50 backdrop-blur-sm text-accent hover:bg-card hover:text-accent/80">
              <Heart className="size-4" />
            </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4 grid gap-1">
        <CardTitle className="text-lg truncate">{nft.name}</CardTitle>
        <p className="text-sm text-muted-foreground truncate">{nft.description}</p>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center">
        <div>
            <p className="text-xs text-muted-foreground">Price</p>
            <p className="font-bold text-accent">{nft.price.amount} {nft.price.currency}</p>
        </div>
        <Button>Buy Now</Button>
      </CardFooter>
    </Card>
  );
}
