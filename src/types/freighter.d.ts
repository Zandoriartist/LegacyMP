type FreighterApi = {
  getPublicKey: () => Promise<string>;
};

declare global {
  interface Window {
    freighterApi?: FreighterApi;
  }
}

export {};
