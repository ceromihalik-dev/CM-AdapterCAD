from playwright.sync_api import sync_playwright
from pathlib import Path
import numpy as np,os
def validate(f):
 a=np.fromfile(f,dtype=[('n','<f4',(3,)),('v','<f4',(3,3)),('x','<u2')],offset=84)
 v=a['v'].astype(float);n=np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0]);assert (np.sum(n*a['n'],axis=1)>0).all()
 vol=(v[:,0]*n).sum()/6;assert vol>0
 _,i=np.unique(v.reshape(-1,3),axis=0,return_inverse=True);i=i.reshape(-1,3);e=np.stack([i,np.roll(i,-1,axis=1)],axis=-1).reshape(-1,2);edges=set(map(tuple,e));assert len(edges)==len(e) and edges==set(map(tuple,e[:,::-1]))
 print(len(v),round(vol,1),flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROME'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':1340,'height':830});errors=[]
 p.on('pageerror',lambda e:(errors.append(e),print('ERROR',e,flush=True)));p.on('console',lambda msg:print(msg.text[:240]))
 p.goto(Path('build/resources/app/index.html').resolve().as_uri());p.wait_for_timeout(800)
 def get(id):
  with p.expect_download(timeout=5000) as ev:p.click('#'+id)
  return ev.value.path()
 for t in ['round','Y','T','flange','barb','rect','thread']:
  p.select_option('#type',t);p.wait_for_timeout(200)
  print(t,p.inner_text('#alert'),flush=True)
  if os.getenv('CHROME'):p.screenshot(path='../'+t+'.png')
  assert p.is_enabled('#export')
  validate(get('export'));p.click('#cut')
  if os.getenv('CHROME'):p.screenshot(path='../'+t+'-cut.png')
  p.click('#solid')
  if t in ['thread','round']:validate(get('pa'))
 f=get('save');p.fill('#ai','52');assert p.is_disabled('#export');p.set_input_files('#file',f);p.wait_for_timeout(350);assert p.is_enabled('#export')
 p.click('#db');p.fill('#query','RT0702C 195559');p.click('#over');assert p.input_value('#ai')=='38.3'
 p.click('#db');p.fill('#query','TRA001');p.click('#over');assert p.is_disabled('#export')
 assert not errors
 p.reload();p.wait_for_selector('#export:enabled');p.click('#db')
 assert p.locator('#records option').count()==71
 for brand in ['Bosch','Festool','SKIL','Metabo','Milwaukee','DeWalt','Einhell','Mirka','Triton','Makita']:
  p.select_option('#brand',brand);assert p.locator('#records option').count()
 p.select_option('#brand','Bosch');p.fill('#query','gts10xc');assert p.locator('#records option').count()==1
 assert p.is_disabled('#over') and p.is_disabled('#insert')
 p.fill('#mo','38.1');assert p.is_enabled('#over') and p.is_disabled('#insert')
 p.click('#keep');p.click('#over');assert p.input_value('#ai')=='38.4'
 p.reload();p.wait_for_selector('#export:enabled');p.click('#db');p.select_option('#kind','mine');assert p.locator('#records option').count()==1
 p.on('dialog',lambda d:d.accept());p.click('#del');assert not p.locator('#records option').count()
 p.select_option('#kind','');p.fill('#query','dh330');assert p.input_value('#mo')=='102';p.click('#insert');assert p.input_value('#ao')=='63.7'
 assert not errors
 print('Katalog OK')
