// frontend/electron/preload.ts
import { contextBridge, ipcRenderer } from 'electron';
import * as path from 'path';

contextBridge.exposeInMainWorld('electronAPI', {
  importFile: () => ipcRenderer.invoke('dialog:openFile'),
  // 可以暴露更多安全的方法
});