const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('desktop',{check:()=>ipcRenderer.invoke('check')})
