
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('PDLIS', {
  version: '1.0.0'
});
