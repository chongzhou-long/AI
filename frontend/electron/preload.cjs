// frontend/electron/preload.js
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  importFile: () => ipcRenderer.invoke('dialog:openFile'),
});