'use client';

import { useCallback, useEffect, useState } from 'react';

type WalletStatus = 'idle' | 'connecting' | 'connected' | 'unavailable' | 'error';

type WalletState = {
  status: WalletStatus;
  publicKey: string | null;
  error: string | null;
};

export function useFreighterWallet() {
  const [state, setState] = useState<WalletState>({
    status: 'idle',
    publicKey: null,
    error: null,
  });

  const isAvailable = useCallback(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    return Boolean(window.freighterApi);
  }, []);

  useEffect(() => {
    if (!isAvailable()) {
      setState((prev) => ({ ...prev, status: 'unavailable' }));
    }
  }, [isAvailable]);

  const connect = useCallback(async () => {
    if (!isAvailable()) {
      setState((prev) => ({ ...prev, status: 'unavailable' }));
      return;
    }

    setState((prev) => ({ ...prev, status: 'connecting', error: null }));

    try {
      const publicKey = await window.freighterApi!.getPublicKey();
      setState({ status: 'connected', publicKey, error: null });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to connect to Freighter.';
      setState({ status: 'error', publicKey: null, error: message });
    }
  }, [isAvailable]);

  return {
    ...state,
    connect,
    isAvailable: isAvailable(),
  };
}
