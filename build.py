from pathlib import Path
import base64, hashlib, subprocess, shutil, zipfile, json, os
V=Path('version.txt').read_text().strip()
assert json.loads(Path('package.json').read_text())['version']==V
electron='45.8.3'
archive='electron-v'+electron+'-win32-x64.zip'
src=Path(os.environ.get('ELECTRON_ZIP',archive))
if not src.exists():subprocess.run(['curl','-fLsS','--retry','3','https://github.com/electron/electron/releases/download/v'+electron+'/'+archive,'-o',str(src)],check=True)
assert hashlib.sha256(src.read_bytes()).hexdigest()=='ecd177071a451c969516cc945187ea1c9dcd5c95804c852081e8d36a994c7600'
root=Path('build');app=root/'resources/app'
if root.exists():shutil.rmtree(root)
with zipfile.ZipFile(src) as z:z.extractall(root)
(root/'electron.exe').rename(root/'CM-AdapterCAD.exe')
(root/'resources/default_app.asar').unlink(missing_ok=True)
app.mkdir(parents=True)
import icon
shutil.copy('adapter.ico',app)
for f in ['catalog.js','app.js','geometry.js','index.html','main.cjs','updates.cjs','preload.cjs','package.json']:shutil.copy(f,app)
lib=Path('node_modules/manifold-3d')
shutil.copy(lib/'LICENSE',app/'LICENSE-Manifold.txt')
js=(lib/'manifold.js').read_text().replace('import.meta.url','document.currentScript.src').replace('export default Module;','')
subprocess.run(['node','bindings.cjs'],check=True)
tmp=root/'bindings.tmp'
js=tmp.read_text()+js.replace('newFunc(Function,','wrapper(')
tmp.unlink()
(app/'kernel.js').write_text(js+"\nwindow.wasm=Uint8Array.from(atob('"+base64.b64encode((lib/'manifold.wasm').read_bytes()).decode()+"'),c=>c.charCodeAt(0));")
Path('dist').mkdir(exist_ok=True)
Path('remove.nsh').write_text(''.join(('RMDir ' if p.is_dir() else 'Delete ')+chr(34)+chr(36)+'INSTDIR'+chr(92)+str(p.relative_to(root)).replace('/',chr(92))+chr(34)+chr(10) for p in sorted(root.rglob('*'),reverse=True)))
subprocess.run(['makensis','-V2','-DVERSION='+V,'setup.nsi'],check=True)
exe=Path('dist/CM-AdapterCAD-'+V+'-Setup-x64.exe')
assert exe.read_bytes()[:2]==b'MZ'
Path('dist/SHA256SUMS.txt').write_text(hashlib.sha256(exe.read_bytes()).hexdigest()+'  '+exe.name+'\n')
