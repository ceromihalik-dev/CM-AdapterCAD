const rad=Math.PI/180;
// Section frame: centre x,z, tangent angle, outer and inner radii
function path(p){
let {ao,ai,al,bo,bi,bl,t,w,r}=p,a=w*rad,h=al+t;
let rows=[[0,0,0,ao/2,ai/2],[0,al,0,ao/2,ai/2],[0,h,0,bo/2,bi/2]];
function point(u,l){return [2*r*Math.sin(u/2)**2+l*Math.sin(u),h+r*Math.sin(u)+l*Math.cos(u),u,bo/2,bi/2]}
let count=Math.ceil(w/2);
for(let j=1;j<=count;j++)rows.push(point(a*j/count,0));
rows.push(point(a,bl));return rows
}
function mesh(rows,N=144){
let rings=rows.map(([x,z,a,o,i])=>[o,i].map(r=>Array.from({length:N},(_,j)=>{
let b=j*2*Math.PI/N,d=r*Math.cos(b);return [x+d*Math.cos(a),r*Math.sin(b),z-d*Math.sin(a)].map(Math.fround)})));
let faces=[],last=rings.at(-1);
function strip(u,v,type){for(let j=0;j<N;j++){let k=(j+1)%N;faces.push([u[j],u[k],v[k],type],[u[j],v[k],v[j],type])}}
for(let j=1;j<rings.length;j++){strip(rings[j-1][0],rings[j][0],0);strip(rings[j][1],rings[j-1][1],1)}
strip(rings[0][1],rings[0][0],2);strip(last[0],last[1],3);return faces
}
function normal(a,b,c){let x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];return [y*w-z*v,z*u-x*w,x*v-y*u]}
function stl(f){
let buf=new ArrayBuffer(84+50*f.length),d=new DataView(buf),j=84;d.setUint32(80,f.length,true);
for(let [a,b,c] of f){let n=normal(a,b,c),l=Math.hypot(...n);if(!l)throw Error('Ungültiges Dreieck');for(let t of [...n.map(v=>v/l),...a,...b,...c]){d.setFloat32(j,t,true);j+=4}j+=2}return buf}
// Sweep closed profiles. Both skins share each axial station.
function profile(p,type){
 const N=96, rings=[],out=[];
 function station(z,outer,inner,box=false){
  rings.push([outer,inner].map(r=>Array.from({length:N},(_,j)=>{
   let a=2*Math.PI*j/N, x=Math.cos(a),y=Math.sin(a);
   if(box){let s=Math.max(Math.abs(x),Math.abs(y));return [r[0]*x/s,r[1]*y/s,z]}
   let radius=typeof r==='function'?r(a):r;
   return [x*radius,y*radius,z]
  })))
 }
 const {ao,ai,al,t,bo,bi,bl,e,p:lead}=p;
 if(type==='thread'){
  const steps=Math.ceil(al/lead*16);
  if(steps>650)throw Error('Gewindelänge auf maximal 40 Gänge reduzieren.');
  for(let i=0;i<=steps;i++){
   let z=al*i/steps;
   station(z,a=>{
    let phase=z/lead-(p.left?-1:1)*a/(2*Math.PI);
    let wave=Math.max(0,Math.min(1,1.35-3.6*Math.abs(phase-Math.round(phase))));
    return ao/2-e+e*wave*Math.min(1,z/lead*2,(al-z)/lead*2)
   },ai/2)
  }
 }else{station(0,ao/2,ai/2);station(al,ao/2,ai/2)}
 let h=al+t;
 if(type==='rect'){
  for(let z of [h,h+bl])station(z,[p.x/2,p.z/2],[p.x/2-p.m,p.z/2-p.m],true)
 }else{
  station(h,bo/2,bi/2);
  if(type==='barb'){
   let step=bl/(p.k+1);
   for(let j=0;j<p.k;j++){
    station(h+step*(j+.45),bo/2,bi/2);
    station(h+step*(j+.55),bo/2+e,bi/2);
    station(h+step*(j+1.25),bo/2,bi/2)
   }
  }
  station(h+bl,bo/2,bi/2)
 }
 function strip(u,v){for(let j=0;j<N;j++){let k=(j+1)%N;out.push([u[j],u[k],v[k]],[u[j],v[k],v[j]])}}
 for(let j=1;j<rings.length;j++){strip(rings[j-1][0],rings[j][0]);strip(rings[j][1],rings[j-1][1])}
 strip(rings[0][1],rings[0][0]);strip(rings.at(-1)[0],rings.at(-1)[1]);return out
}
function construct(K,p,type){
 const M=K.Manifold, owned=[],own=m=>(owned.push(m),m);
 function fromFaces(f){
  let map=new Map(),vertices=[],tri=[];
  for(let face of f)for(let i=0;i<3;i++){let point=face[i];if(!map.has(point)){map.set(point,map.size);vertices.push(...point)}tri.push(map.get(point))}
  return own(M.ofMesh(new K.Mesh({numProp:3,vertProperties:new Float32Array(vertices),triVerts:new Uint32Array(tri)})))
 }
 function unpack(m){
  if(m.status()!=='NoError'||m.isEmpty())throw Error('Ungültiger Körper. Maße ändern.');
  let {vertProperties:v,triVerts:t,numProp:n}=m.getMesh(),points=[],f=[];
  for(let i=0;i<v.length;i+=n)points.push([v[i],v[i+1],v[i+2]]);
  for(let i=0;i<t.length;i+=3){
   let a=points[t[i]],b=points[t[i+1]],c=points[t[i+2]];
   if(!Math.hypot(...normal(a,b,c)))throw Error('Entartete Fläche. Maße leicht ändern.');
   f.push([a,b,c,0])
  }return f
 }
 const {ao,ai,al,bo,bi,bl,t,f,c,d,n,h}=p;
 function cyl(l,r,r2=r,z=0,angle=0,x=0,y=0,N=96){
  let m=own(M.cylinder(l,r,r2,N));if(angle)m=own(m.rotate([0,angle,0]));return own(m.translate([x,y,z]))
 }
 try{
  let body;
  if(type==='Y'||type==='T'){
   // Junction enclosed by a sphere. Add straight clearance ahead of sockets.
   let b=bo/2,theta=type==='Y'?p.y/2:90;
   let clearance=b/Math.tan(Math.min(theta,45)*rad)+2;
   let z=al+t+b+2;
   function core(inner){
    let a=(inner?ai:ao)/2,r=(inner?bi:bo)/2,ext=inner?1:0;
    let parts=[cyl(al+ext,a,a,-ext),cyl(t,a,r,al),cyl(b+2,r,r,al+t),own(own(M.sphere(r,96)).translate([0,0,z]))];
    for(let ang of type==='T'?[0,90]:[-theta,theta])parts.push(cyl(clearance+bl+ext,r,r,z,ang));
    return own(M.union(parts))
   }
   body=own(core(false).subtract(core(true)))
  }else if(type==='flange'){
   if(c-d<ao+2||c+d>f-2||c*Math.sin(Math.PI/n)<d+1||al<h+1)throw Error('Lochkreis, Randabstand oder Dicke prüfen. Mindestens 1 mm Abstand vorsehen.');
   let plate=cyl(h,f/2),holes=[cyl(al+1,ai/2,ai/2,-1),cyl(t,ai/2,bi/2,al),cyl(bl+1,bi/2,bi/2,al+t)];
   for(let j=0;j<n;j++){let a=2*Math.PI*j/n;holes.push(cyl(h+2,d/2,d/2,-1,0,c/2*Math.cos(a),c/2*Math.sin(a),40))}
   body=own(M.difference([own(M.union([plate,cyl(al-h,ao/2,ao/2,h),cyl(t,ao/2,bo/2,al),cyl(bl,bo/2,bo/2,al+t)])),...holes]))
  }else if(type==='round'){
   if(p.w>0&&(p.w<.1||p.r<bo/2+1||(p.w>90&&p.r<ao/2+1)))throw Error('Winkel ab 0,1° oder 0° wählen und Bogenradius vergrößern.');
   body=fromFaces(mesh(path(p),96))
  }else body=fromFaces(profile(p,type));
  let full=unpack(body),volume=body.volume()/1000;
  let half=unpack(own(body.trimByPlane([0,1,0],0)));
  return {full,half,volume}
 }finally{for(let m of owned.reverse())m.delete()}
}
