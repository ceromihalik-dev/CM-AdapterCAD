const repo='ceromihalik-dev/CM-AdapterCAD',base='https://github.com/'+repo;
function select(release,current){
 const v=release.tag_name?.match(/^v(\d+\.\d+\.\d+)$/)?.[1];
 if(!v||release.draft||release.prerelease)throw Error('Keine reguläre Version gefunden.');
 const parts=v.split('.').map(Number),old=current.split('.').map(Number);
 const i=parts.findIndex((x,i)=>x!==old[i]);if(i<0||parts[i]<old[i])return null;
 const name='CM-AdapterCAD-'+v+'-Setup-x64.exe',url=base+'/releases/download/v'+v+'/'+name;
 const a=release.assets.find(a=>a.name===name&&a.browser_download_url===url);
 if(!a||!/^sha256:[0-9a-f]{64}$/.test(a.digest)||!(a.size>0&&a.size<350000000))throw Error('Setup oder GitHub-Prüfsumme fehlt.');
 return {name,url,v,size:a.size,hash:a.digest.slice(7)}
}
function verify(data,a){if(data.length!==a.size||require('crypto').createHash('sha256').update(data).digest('hex')!==a.hash)throw Error('Dateiprüfung fehlgeschlagen.')}
module.exports={select,verify,repo,base}
