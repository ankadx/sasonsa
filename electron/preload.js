/* Sasonsa · masaüstü köprüsü: web uygulamasına yalnızca kaydetme işlevlerini açar */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('sasonsaDesktop', {
  saveFile: (name, bytes) => ipcRenderer.invoke('save-file', String(name), bytes),
  savePDF: (html, name) => ipcRenderer.invoke('save-pdf', String(html), String(name)),
  showInFolder: p => ipcRenderer.invoke('show-in-folder', String(p))
});
