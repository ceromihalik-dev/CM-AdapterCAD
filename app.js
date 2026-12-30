const $=id=>document.getElementById(id),defaults={ao:40,ai:36,al:32,bo:32,bi:28,bl:30,t:24,w:45,r:42,y:70,f:76,c:58,d:5,n:4,h:5,x:60,z:36,m:2,p:6,e:1.2,k:4},fields=Object.keys(defaults);
function field(k,title,min=1,max=500){return '<label>'+title+'<input type="number" step="any" min="'+min+'" max="'+max+'" id="'+k+'" value="'+defaults[k]+'"></label>'}
for(let s of ['a','b']) $('ends').insertAdjacentHTML('beforeend','<section class="'+(s==='b'?'blue':'')+'"><h3><b class="tag">'+s.toUpperCase()+'</b> Anschluss '+s.toUpperCase()+'</h3>'+field(s+'o','Außen-Ø')+field(s+'i','Innen-Ø')+field(s+'l','Stecklänge')+'<div class="stat">Wandstärke<b id="'+s+'wall"></b></div></section>');
const fmt=n=>n.toLocaleString('de-DE',{maximumFractionDigits:2}),val=()=>Object.fromEntries(fields.map(k=>[k,$(k).valueAsNumber]));
function download(name,data){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
let full=[],half=[],zoom=1,yaw=.57,pitch=.38,cut=false;
function bounds(pts){let lo=[Infinity,Infinity,Infinity],hi=lo.map(v=>-v);for(let p of pts)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],p[k]);hi[k]=Math.max(hi[k],p[k])}return hi.map((v,k)=>[v-lo[k],(v+lo[k])/2])}
const cv=$('view'),ctx=cv.getContext('2d');
function draw(){
let d=Math.min(devicePixelRatio,1.6),W=cv.width=Math.round(cv.clientWidth*d),H=cv.height=Math.round(cv.clientHeight*d);
$('percent').textContent=Math.round(zoom*100)+' %';let faces=cut?half:full;if(!faces.length||!W||!H)return;
let a=cut?0:yaw,b=cut?0:pitch,C=Math.cos(a),S=Math.sin(a),U=Math.cos(b),V=Math.sin(b);
function rot([x,y,z]){let h=x*S-y*C;return [x*C+y*S,-z*U+h*V,h*U+z*V]}
let pts=new Map();for(let f of faces)for(let k=0;k<3;k++)if(!pts.has(f[k]))pts.set(f[k],rot(f[k]));
let [[dx,mx],[dy,my]]=bounds(pts.values()),s=Math.min((W-84*d)/dx,(H-150*d)/dy)*zoom;
function project([x,y,z]){return [(x-mx)*s+W/2,(y-my)*s+H/2,z]}
for(let [k,v] of pts)pts.set(k,project(v));
let img=ctx.createImageData(W,H),pix=img.data,Z=new Float32Array(W*H).fill(-Infinity);
for(let [p,q,r,t] of faces){

let A=pts.get(p),B=pts.get(q),D=pts.get(r),[x,y,z]=A,u=B[0]-x,v=B[1]-y,g=D[0]-x,h=D[1]-y,det=u*h-v*g;
if(det>=-1e-10)continue;
let n=rot(normal(p,q,r)),l=Math.hypot(...n),light=(-.46*n[0]-.77*n[1]+.44*n[2])/l;
let k=.51+.52*Math.max(0,light)+.19*Math.pow(Math.max(0,(-.27*n[0]-.43*n[1]+.86*n[2])/l),22);
if(cut&&[p,q,r].every(x=>Math.abs(x[1])<.00001)){t=2;k=1}let [red,green,blue]=[[190,206,222],[91,111,135],[255,172,85],[130,195,255]][t].map(c=>c*k);
let x0=Math.max(0,Math.floor(Math.min(x,B[0],D[0]))),x1=Math.min(W-1,Math.ceil(Math.max(x,B[0],D[0]))),y1=Math.min(H-1,Math.ceil(Math.max(y,B[1],D[1])));
for(let j=Math.max(0,Math.floor(Math.min(y,B[1],D[1])));j<=y1;j++)for(let i=x0;i<=x1;i++){
let m=((i-x)*h-(j-y)*g)/det,o=((j-y)*u-(i-x)*v)/det;if(m< -1e-7||o< -1e-7||m+o>1.0000001)continue;
let dep=z+m*(B[2]-z)+o*(D[2]-z),index=j*W+i;if(dep<Z[index])continue;Z[index]=dep;index*=4;pix[index]=red;pix[index+1]=green;pix[index+2]=blue;pix[index+3]=255}}
ctx.putImageData(img,0,0);
}
function mode(c){cut=c;$('solid').classList.toggle('active',!c);$('cut').classList.toggle('active',c);zoom=1;draw()}
$('cut').onclick=()=>mode(true);$('solid').onclick=()=>mode(false);
$('home').onclick=()=>{yaw=.57;pitch=.38;zoom=1;draw()};
function scale(q){zoom=Math.max(.35,Math.min(5,q));draw()}
$('percent').onclick=()=>scale(1);$('plus').onclick=()=>scale(zoom*1.2);$('minus').onclick=()=>scale(zoom/1.2);
cv.onwheel=e=>{e.preventDefault();scale(zoom*(e.deltaY>0?.9:1.1))};
let prev;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);prev=e};
cv.onpointermove=e=>{if(cut||!cv.hasPointerCapture(e.pointerId))return;yaw+=(e.clientX-prev.clientX)*.012;pitch=Math.max(-1.56,Math.min(1.56,pitch+(e.clientY-prev.clientY)*.012));prev=e;draw()};
const types={round:['Rundadapter / Bogen','wr','Der Bogen folgt nach dem Übergang. Der Radius bezieht sich auf die Mittellinie.'],Y:['Y-Verteiler','y','A ist der Stamm. Beide Abgänge verwenden die Maße von B. Der Winkel liegt zwischen den Abgängen.'],T:['T-Stück','','A ist der Zulauf. Beide Abgänge haben die Maße von B. Für den Durchgang mit gleichem Ø A und B gleich einstellen.'],barb:['Schlauchtülle','ke','Rippen auf B. Außen-Ø B bezeichnet den Grundkörper, die Höhe gilt pro Seite.'],flange:['Rundflansch','fhcdn','Platte am Ende A. Ihre Dicke ist in der Stecklänge A enthalten.'],rect:['Rund auf Rechteck','xzm','B ist rechteckig. Breite und Höhe sind Außenmaße.'],thread:['Außengewinde','pe','Experimentelles eingängiges Trapezprofil auf A. Außen-Ø A ist der größte Ø. Kein Normgewinde. Steigung und Profil am Original prüfen.']};
for(let [id,[name]] of Object.entries(types))$('type').add(new Option(name,id));
const extra={t:['Übergang (mm)'],w:['Winkel (°)',0,120],r:['Radius (mm)',1,1000],y:['Öffnung (°)',25,120],f:['Flansch-Ø'],c:['Lochkreis-Ø'],d:['Bohrung Ø'],n:['Bohrungen',2,24],h:['Plattendicke'],x:['Breite B'],z:['Höhe B'],m:['Wand B',.4,50],p:['Steigung (mm)',.5,50],e:['Profilhöhe (mm)',.15,20],k:['Rippen',1,20]};
$('shape').innerHTML=Object.entries(extra).map(([id,args])=>field(id,...args)).join('')+'<label>Gewinderichtung<select id="hand" style="width:100px"><option>Links</option><option>Rechts</option></select></label>';
for(let w of [0,30,45,60,90]){let b=document.createElement('button');b.textContent=w+'°';b.onclick=()=>{$('w').value=w;update()};$('quick').append(b)}
let kernel,timer,ref='';
const type=()=>$('type').value;
function switchType(){
 let id=type(),[,keys,hint]=types[id];
 for(let k in extra)$(k).parentNode.hidden=k!=='t'&&!keys.includes(k);
 $('hand').parentNode.hidden=id!=='thread';$('quick').hidden=id!=='round';
 for(let k of ['bo','bi','bwall'])$(k).parentNode.hidden=id==='rect';
 $('pb').hidden=$('swap').hidden=id==='rect';
 $('description').textContent=hint+(ref?'\n'+ref:'');
 $('pa').textContent=id==='thread'?'Probe A':'Ring A';zoom=1;update()
}
function lock(flag){for(let id of ['save','export','pa','pb'])$(id).disabled=flag}
function update(){
 clearTimeout(timer);lock(true);full=[];half=[];$('alert').hidden=true;$('data').innerHTML='';$('note').textContent='';
 if(!kernel)return;
 let p=val(),id=type();p.left=$('hand').selectedIndex===0;
 $('r').disabled=p.w===0;for(let b of $('quick').children)b.classList.toggle('active',parseInt(b.textContent)===p.w);
 try{
 for(let k of fields){
  let el=$(k);if(el.parentNode.hidden||el.disabled){if(!Number.isFinite(p[k]))p[k]=defaults[k];continue}
  if(!el.checkValidity()||!Number.isFinite(p[k]))throw Error(el.parentNode.firstChild.data+' zwischen '+el.min+' und '+el.max+' eingeben.')
 }
 for(let s of ['a','b']){
  if(id==='rect'&&s==='b')continue;
  let wall=(p[s+'o']-p[s+'i'])/2;$(s+'wall').textContent=fmt(wall)+' mm';
  if(wall<.399999)throw Error('Anschluss '+s.toUpperCase()+' benötigt mindestens 0,4 mm Wand.')
 }
 if(id==='thread'&&((p.ao-p.ai)/2-p.e<.39999||p.al<2*p.p))throw Error('Mindestens 0,4 mm Restwand und zwei Gewindegänge vorsehen.');
 if(id==='rect'&&Math.min(p.x,p.z)<=2*p.m+1)throw Error('Rechteck vergrößern oder Wand reduzieren.');
 if(id==='barb'&&p.bl/(p.k+1)<1)throw Error('Stecklänge B für die Rippen erhöhen.');
 let res=construct(kernel,p,id);full=res.full;half=res.half;
 let dims=bounds(full.map(f=>f[0]));
 for(let [k,v] of [['Breite X',dims[0][0]],['Tiefe Y',dims[1][0]],['Höhe Z',dims[2][0]],['Volumen',res.volume]])$('data').innerHTML+='<div class="stat">'+k+'<b>'+fmt(v)+(k==='Volumen'?' cm³':' mm')+'</b></div>';
 let min=Math.min((p.ao-p.ai)/2-(id==='thread'?p.e:0),id==='rect'?p.m:(p.bo-p.bi)/2);
 $('note').textContent=(min<1.2?'Dünne Wand am Anschluss. ':'')+(id==='barb'?'Rippen-Ø '+fmt(p.bo+2*p.e)+' mm. ':'')+'Überhänge im Slicer prüfen.';
 $('state').textContent='●  Modell bereit';$('state').style.color='';lock(false)
 }catch(e){$('alert').textContent=e.message||'Konstruktion nicht möglich. Maße prüfen.';$('alert').hidden=false;$('state').textContent='Maße prüfen';$('state').style.color='salmon'}
 draw()
}
for(let k of fields){$(k).required=true;if('nk'.includes(k))$(k).step=1;$(k).oninput=()=>{clearTimeout(timer);lock(true);$('state').textContent='Berechnung …';timer=setTimeout(update,160)}}
$('type').onchange=()=>{ref='';switchType()};$('hand').onchange=update;
const getProject=()=>({adaptercad:2,type:type(),left:$('hand').selectedIndex===0,ref,mm:Object.fromEntries(fields.map(k=>[k,Number.isFinite(val()[k])?val()[k]:defaults[k]]))});
function load(obj){
 if(obj.vacfit===1)obj={adaptercad:2,type:'round',mm:{...defaults,...obj.mm}};
 if(obj.adaptercad!==2||!Object.hasOwn(types,obj.type)||!fields.every(k=>Number.isFinite(obj.mm[k])))throw Error();
 for(let k of fields)$(k).value=obj.mm[k];$('type').value=obj.type;$('hand').selectedIndex=obj.left===false?1:0;ref=String(obj.ref||'').slice(0,200);switchType()
}
$('export').onclick=()=>download('CM-AdapterCAD-'+type()+'-A'+val().ao+'.stl',stl(full));
for(let s of ['a','b'])$('p'+s).onclick=()=>{
 let p=val(),o=p[s+'o'],i=p[s+'i'];
 if(type()==='thread'&&s==='a'){
  let len=Math.min(p.al,3*p.p);p.al=len;p.left=$('hand').selectedIndex===0;
  let m=profile({...p,bo:p.ao-2*p.e,bi:p.ai,bl:1,t:1},'thread');download('Gewindeprobe.stl',stl(m));return
 }
 download('Ring-'+s+'-'+o+'x'+i+'.stl',stl(mesh([0,8].map(z=>[0,z,0,o/2,i/2]))))
};
$('swap').onclick=()=>{for(let k of ['o','i','l']){let a=$('a'+k),b=$('b'+k);[a.value,b.value]=[b.value,a.value]}ref='';switchType()};
$('reset').onclick=()=>{if(confirm('Beispielmaße laden und aktuelle Eingaben verwerfen?')){load({adaptercad:2,type:'round',mm:defaults});mode(false);$('home').click()}};
$('save').onclick=()=>download('Adapter-'+type()+'.json',JSON.stringify(getProject(),null,2));
$('openP').onclick=()=>$('file').click();$('file').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;if(f.size>10000)throw Error();load(JSON.parse(await f.text()));$('home').click()}catch{alert('Keine gültige Projektdatei.')}finally{e.target.value=''}};
const makita='https://cdn.citiesapps.com/pages/00c99d3100949bbce6f2eb46/page-file-system/1774010023663_Makita_Zubehorkatalog_2026.pdf#search=195559-1';
const built=[];
for(let [models,no,i,o] of [['RT001G RT0700C RT0702C DRT50','195559-1',32,38],['RP0900 RT001G RT0700C RT0702C DRT50','194733-8',32,37],['RP1800F RP1803F RP2300F RP2303F RP001G','194934-8',32,37],['RP0910 RP1110C RP1111C','122615-4',25,30]])
 for(let model of models.split(' '))built.push({name:'Makita '+model+' · '+no,i,o,source:makita});
built.push({name:'Triton TRA001 · Linksgewinde',thread:true,source:'https://triton.manymanuals.com/tools/tra-001/user-manual-10355/8'});
let ownRecords=JSON.parse(localStorage.getItem('ports')||'[]'),list;
built.push(...manufacturers);
for(const item of built)item.brand??=item.name.split(' ')[0];
built.sort((a,b)=>a.name.localeCompare(b.name,'de',{numeric:true}));
for(const brand of new Set(built.map(x=>x.brand)))$('brand').add(new Option(brand,brand));
const norm=t=>t.toLocaleLowerCase('de').replace(/[^a-z0-9äöüß]/g,'');
const chosen=()=>list[$('records').selectedIndex];
function reading(){
 const r=chosen();if(!r)return {};
 if(!r.source||r.thread)return r;
 return {...r,o:$('mo').valueAsNumber,i:$('mi').valueAsNumber}
}
function valid(d){return Number.isFinite(d)&&d>=1&&d<=500}
function readiness(){
 const r=reading(),bad=valid(r.i)&&valid(r.o)&&r.o<=r.i;
 $('over').disabled=!r.thread&&(bad||!valid(r.o));$('insert').disabled=bad||!valid(r.i);
 $('keep').disabled=bad||(!valid(r.i)&&!valid(r.o))
}
function selection(){
 const item=chosen();$('mo').value=item?.o??'';$('mi').value=item?.i??'';
 $('details').textContent=!item?'Kein Treffer':item.thread?'38 mm Schlauch außen, Linksgewinde. Steigung und Profil selbst messen.':(item.note||(item.source?'Makita Zubehörkatalog 2026':'Eigene Messung'))+' '+(item.source&&!item.o?'Nur Systemhinweis. Für Aufschieben außen, für Einstecken innen messen.':['o','i'].filter(k=>valid(item[k])).map(k=>(k==='o'?'Außen ':'Innen ')+fmt(item[k])+' mm').join(' · '));
 $('source').hidden=!item?.source;if(item?.source)$('source').href=item.source;
 $('del').hidden=!item||!!item.source;$('over').textContent=item?.thread?'Zum Gewindeeditor':'A aufschieben';$('insert').hidden=!!item?.thread;
 $('measurebox').hidden=!item?.source||!!item.thread;readiness()
}
function search(){
 let terms=$('query').value.trim().split(/\s+/).map(norm),brand=$('brand').value,kind=$('kind').value;
 list=[...ownRecords,...built].filter(r=>{
  if(brand&&(r.brand||r.name.split(' ')[0])!==brand)return false;
  if(kind==='ready'&&!r.i&&!r.o||kind==='measure'&&(r.i||r.o)||kind==='mine'&&r.source)return false;
  let str=norm(r.name+' '+(r.note||''));return terms.every(t=>str.includes(t))||str.includes(terms.join(''))
 });
 $('hits').textContent=list.length+' Treffer';
 $('records').replaceChildren(...list.map(r=>new Option(r.name+(r.source?(r.thread?' · Gewinde':r.o?' · Maße':' · messen'):' · lokal'))));$('records').selectedIndex=0;selection()
}
$('brand').onchange=$('kind').onchange=search;
$('mi').oninput=$('mo').oninput=readiness;
$('keep').onclick=()=>{
 const r=reading();ownRecords.unshift({name:r.name,brand:r.brand,i:valid(r.i)?r.i:null,o:valid(r.o)?r.o:null});
 localStorage.setItem('ports',JSON.stringify(ownRecords));$('query').value='';$('kind').value='mine';search()
};
$('query').oninput=search;$('records').onchange=selection;$('db').onclick=()=>{search();$('catalog').showModal()};$('close').onclick=()=>$('catalog').close();
$('add').onclick=()=>{let name=$('model').value.trim(),i=+$('int').value,o=+$('ext').value;if(!name||!(o>i&&i>=1&&o<=500))return alert('Name und gültige Durchmesser angeben.');ownRecords.unshift({name,i,o});localStorage.setItem('ports',JSON.stringify(ownRecords));$('brand').value='';$('kind').value='mine';$('query').value='';search()};
$('del').onclick=()=>{if(confirm('Eigenen Eintrag löschen?')){ownRecords.splice(ownRecords.indexOf(list[$('records').selectedIndex]),1);localStorage.setItem('ports',JSON.stringify(ownRecords));search()}};
function applyRecord(over){
 let item=reading(),gap=$('gap').valueAsNumber,wall=(val().ao-val().ai)/2;
 if(item.thread){$('type').value='thread';$('hand').selectedIndex=0;for(let k of ['ao','ai','p','e'])$(k).value='';ref='TRA001 · Schlauch 38 mm außen. Gewindemaße selbst messen.'}
 else{
 if(!(gap>=0&&gap<=5&&wall>=.3999))return alert('Spiel und Wand A prüfen.');
 let i=over?item.o+gap:item.i-gap-2*wall;if(!(i>=1&&i+2*wall<=500))return alert('Durchmesser und Wandstärke prüfen.');
 if(type()==='thread')$('type').value='round';
 $('ai').value=+i.toFixed(4);$('ao').value=+(i+2*wall).toFixed(4);ref='Ausgangsmaße aus '+item.name+' · '+fmt(gap)+' mm Spiel am Ø.'
 }
 $('catalog').close();switchType()
}
$('over').onclick=()=>applyRecord(true);$('insert').onclick=()=>applyRecord(false);
$('updates').onclick=()=>window.desktop?window.desktop.check():window.open('https://github.com/ceromihalik-dev/CM-AdapterCAD/releases','_blank','noopener');
new ResizeObserver(draw).observe(cv);lock(true);
Module({wasmBinary:window.wasm}).then(K=>{K.setup();kernel=K;$('waiting').hidden=true;switchType()}).catch(e=>{$('waiting').textContent='Start fehlgeschlagen';console.error(e)});
