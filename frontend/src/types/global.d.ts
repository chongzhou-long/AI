// frontend/src/types/global.d.ts
export {};

declare global {
  interface Window {
    electronAPI: {
      importFile: () => Promise<string | null>;
    };
  }
}