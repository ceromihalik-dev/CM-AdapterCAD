// Precompile Manifold's generated embind wrappers for a local renderer with strict CSP.
const fs=require('node:fs');
(async()=>{
 const src=fs.readFileSync('node_modules/manifold-3d/manifold.js','utf8');
 const modified=src.replaceAll('newFunc(Function,','globalThis.capture(');
 const calls=new Map();
 globalThis.capture=args=>{
  calls.set(JSON.stringify(args),'function('+args.slice(0,-1).join(',')+'){'+args.at(-1)+'}');
  return Function(...args)
 };
 fs.writeFileSync('build/bindings.mjs',modified);const {default:init}=await import('./build/bindings.mjs');fs.unlinkSync('build/bindings.mjs');
 const K=await init({wasmBinary:fs.readFileSync('node_modules/manifold-3d/manifold.wasm')});K.setup();
 eval(fs.readFileSync('geometry.js','utf8')+'\n'+fs.readFileSync('app.js','utf8').split('\n')[0]+";for(let t of ['round','T','Y','barb','rect','thread','flange'])construct(K,defaults,t)");
 if(calls.size===0)throw Error('Missing embind factories');
 const factories=[...calls].map(([key,v])=>JSON.stringify(key)+':'+v).join(',\n');
 fs.writeFileSync('build/bindings.tmp','const factories={'+factories+'};\nconst wrapper=a=>factories[JSON.stringify(a)];\n')
})().catch(e=>{console.error(e.message);process.exit(1)})
