const assert=require('node:assert/strict'),{select,verify,base}=require('./updates.cjs');
const name='CM-AdapterCAD-0.10.0-Setup-x64.exe',asset={name,browser_download_url:base+'/releases/download/v0.10.0/'+name,size:3,digest:'sha256:ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'};
const rel={tag_name:'v0.10.0',assets:[asset]};
assert.equal(select(rel,'0.10.0'),null);assert.equal(select(rel,'1.0.0'),null);
const a=select(rel,'0.9.9');assert.equal(a.name,name);verify(Buffer.from('abc'),a);
assert.throws(()=>verify(Buffer.from('abd'),a));assert.throws(()=>verify(Buffer.from('ab'),a));
assert.throws(()=>select({...rel,draft:true},'0.1.0'));assert.throws(()=>select({...rel,assets:[]},'0.1.0'));
assert.throws(()=>select({...rel,assets:[{...asset,browser_download_url:'https://example.com/'+name}]},'0.1.0'));
assert.throws(()=>select({...rel,assets:[{...asset,digest:null}]},'0.1.0'));
console.log('Update tests passed')
