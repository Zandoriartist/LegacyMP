'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useFreighterWallet } from '@/hooks/use-freighter-wallet';

const STATUS_COPY = {
  idle: 'Ready to connect your Stellar wallet with Freighter.',
  connecting: 'Connecting to Freighter...',
  connected: 'Freighter wallet connected.',
  unavailable: 'Freighter extension not detected.',
  error: 'We could not connect to Freighter.',
} as const;

export function FreighterConnectCard() {
  const { status, publicKey, error, connect, isAvailable } = useFreighterWallet();

  const statusMessage = STATUS_COPY[status];
  const isConnected = status === 'connected';

  return (
    <Card>
      <CardHeader>
        <CardTitle>Freighter Wallet</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">{statusMessage}</p>
          {publicKey ? (
            <p className="mt-2 text-sm font-mono text-foreground">{publicKey}</p>
          ) : null}
          {error ? <p className="mt-2 text-sm text-destructive">{error}</p> : null}
        </div>
        {isAvailable ? (
          <Button type="button" onClick={connect} disabled={status === 'connecting'}>
            {isConnected ? 'Reconnect Wallet' : 'Connect Freighter'}
          </Button>
        ) : (
          <Button asChild variant="outline">
            <a
              href="https://www.freighter.app/"
              rel="noreferrer"
              target="_blank"
            >
              Install Freighter
            </a>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
