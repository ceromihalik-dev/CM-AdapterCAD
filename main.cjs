const {app,BrowserWindow,dialog,net,shell,ipcMain,session}=require('electron');
const path=require('path'),fs=require('fs/promises'),{select,verify,repo}=require('./updates.cjs');
let win,busy=false;
async function check(){
 if(busy)return;busy=true;
 const say=(message,buttons=['OK'])=>dialog.showMessageBox(win,{title:'CM AdapterCAD · GitHub',message,buttons,cancelId:buttons.length-1});
 try{
  let res=await net.fetch('https://api.github.com/repos/'+repo+'/releases/latest',{signal:AbortSignal.timeout(20000),headers:{Accept:'application/vnd.github+json'}});
  if(res.status===404)return await say('Noch keine öffentliche Version auf GitHub gefunden.');
  if(!res.ok)throw Error('GitHub HTTP '+res.status);
  let a=select(await res.json(),app.getVersion());
  if(!a)return await say('Version '+app.getVersion()+' ist aktuell.');
  if((await say('Version '+a.v+' herunterladen? '+Math.ceil(a.size/1e6)+' MB. Bitte zuerst offene Projekte speichern.',['Herunterladen','Abbrechen'])).response!==0)return;
  win.setProgressBar(2);
  let r=await net.fetch(a.url,{signal:AbortSignal.timeout(240000)});
  if(!r.ok)throw Error('Download HTTP '+r.status);
  const bytes=Buffer.from(await r.arrayBuffer());verify(bytes,a);
  const file=path.join(await fs.mkdtemp(path.join(app.getPath('temp'),'cmcad-')),a.name);
  await fs.writeFile(file,bytes,{flag:'wx'});verify(await fs.readFile(file),a);win.setProgressBar(-1);
  if((await say('SHA-256 stimmt mit GitHub überein. Programm schließen und Installation starten? Ungespeicherte Eingaben gehen verloren.',['Installieren','Abbrechen'])).response===0){
   const err=await shell.openPath(file);if(err)throw Error(err);app.quit()
  }else await fs.unlink(file)
 }catch(e){if(!win.isDestroyed())await say('Update fehlgeschlagen. '+e.message)}
 finally{busy=false;if(!win.isDestroyed())win.setProgressBar(-1)}
}
if(!app.requestSingleInstanceLock())app.quit();
else app.whenReady().then(()=>{
 app.setAppUserModelId('CM.AdapterCAD');
 win=new BrowserWindow({icon:path.join(__dirname,"adapter.ico"),width:1400,height:910,minWidth:1060,minHeight:670,backgroundColor:'#181b20',autoHideMenuBar:true,webPreferences:{preload:path.join(__dirname,'preload.cjs'),sandbox:true,contextIsolation:true,nodeIntegration:false}});
 win.removeMenu();app.on('second-instance',()=>{if(win.isMinimized())win.restore();win.focus()});
 ipcMain.handle('check',e=>{if(e.senderFrame===win.webContents.mainFrame)return check()});
 session.defaultSession.setPermissionRequestHandler((wc,p,cb)=>cb(false));
 win.webContents.on('will-navigate',e=>e.preventDefault());
 win.webContents.setWindowOpenHandler(({url})=>{
  const u=new URL(url);if(u.protocol==='https:'&&['github.com','www.paypal.com','cdn.citiesapps.com','triton.manymanuals.com','www.festool.de','www.bosch-professional.com','www.metabo-service.com','www.metabo.com','www.kamody.cz','www.skil.com','www.einhell.de','www.dewalt.de','www.mirka.com','de.milwaukeetool.eu','www.milwaukeetool.eu'].includes(u.hostname))shell.openExternal(url);
  return {action:'deny'}
 });
 win.loadFile('index.html')
});
app.on('window-all-closed',()=>app.quit())
