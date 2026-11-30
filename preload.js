const { contextBridge, ipcRenderer: ipc } = require('electron');
contextBridge.exposeInMainWorld('macha', {
  send: (ch, ...a) => ipc.send(ch, ...a),
  on: (ch, fn) => ipc.on(ch, (_e, ...a) => fn(...a)),
  invoke: (ch, ...a) => ipc.invoke(ch, ...a),
  firstRun: () => ipc.invoke('first-run'),
});
