/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PACKETA_API_KEY?: string;
}

interface PacketaPoint {
  id: string | number;
  name: string;
  city?: string;
  street?: string;
  zip?: string;
}

interface Window {
  Packeta?: {
    Widget: {
      pick(
        apiKey: string,
        callback: (point: PacketaPoint | null) => void,
        options?: Record<string, unknown>,
      ): void;
    };
  };
}
