'use client';

import freighterApi from '@stellar/freighter-api';
import { useCallback, useEffect, useState } from 'react';

type WalletStatus = 'idle' | 'connecting' | 'connected' | 'unavailable' | 'error';

type WalletState = {
  status: WalletStatus;
  publicKey: string | null;
  error: string | null;
  isAvailable: boolean;
};

const DEFAULT_STATE: WalletState = {
  status: 'idle',
  publicKey: null,
  error: null,
  isAvailable: true,
};

export function useFreighterWallet() {
  const [state, setState] = useState<WalletState>(DEFAULT_STATE);

  useEffect(() => {
    let cancelled = false;

    const checkAvailability = async () => {
      try {
        const connected = await freighterApi.isConnected();
        if (!cancelled) {
          setState((prev) => ({
            ...prev,
            status: connected ? 'connected' : 'idle',
            isAvailable: true,
          }));
        }
        if (connected) {
          const publicKey = await freighterApi.getPublicKey();
          if (!cancelled) {
            setState((prev) => ({
              ...prev,
              publicKey,
            }));
          }
        }
      } catch (error) {
        if (!cancelled) {
          const message = error instanceof Error ? error.message : 'Freighter is not available.';
          setState({
            status: 'unavailable',
            publicKey: null,
            error: message,
            isAvailable: false,
          });
        }
      }
    };

    checkAvailability();

    return () => {
      cancelled = true;
    };
  }, []);

  const connect = useCallback(async () => {
    setState((prev) => ({ ...prev, status: 'connecting', error: null }));

    try {
      const publicKey =
        (await freighterApi.requestAccess()) ?? (await freighterApi.getPublicKey());
      setState({ status: 'connected', publicKey, error: null, isAvailable: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to connect to Freighter.';
      setState({ status: 'error', publicKey: null, error: message, isAvailable: true });
    }
  }, []);

  return {
    ...state,
    connect,
  };
}
