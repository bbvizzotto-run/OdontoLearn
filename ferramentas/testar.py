import os
from playwright.sync_api import sync_playwright
from pathlib import Path
from shutil import which
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or which('chromium') or None,args=['--no-sandbox'])
 p=b.new_page(viewport={'width':1366,'height':880},offline=True)
 p.set_default_timeout(3500)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def go(f='index.html',route=''):
  p.goto((root/f).as_uri()+route);p.wait_for_timeout(80)
  assert not errors,errors
 def fit():
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),p.url
 def res():return p.inner_text('#res')
 def pick(id,k):p.select_option('#'+id,str(k))
 go();assert p.locator('.card').count()==8
 p.screenshot(path='home.png');p.click('a.primary');p.click('ol a');p.wait_for_timeout(90);assert p.evaluate('Math.abs(document.querySelector("#c1").getBoundingClientRect().top)<10')
 for n in range(1,9):
  go(route=f'#/lab/{n}');fit()
  if n==1:pick('vis',1);assert 'incompleto' in res()
  if n==2:assert 'P01' in res();p.click('#group');assert 'independentes' in res()
  if n==3:
   p.click('#keep');pick('scale',2);p.click('#keep');assert '120×75' in res();assert p.locator('#records tbody tr').count()==2;p.screenshot(path='lab.png',full_page=True)
  if n==4:
   for i,k in enumerate([1,2,3,4,3,1]):pick('r'+str(i),k)
   p.click('#show');assert '4/6' in res()
  if n==5:
   assert '46' in res();p.click('[data-k="3"]');assert '36' in res();p.click('#lock');assert p.locator('#train button:disabled').count()==8
  if n==6:
   a=res();pick('loc',1);assert a!=res() and '0.889' in res()
  if n==7:
   assert '180' in res();p.focus('#prev');p.keyboard.press('Home');assert '108' in res() and '8,3%' in p.inner_text('#matrix')
  if n==8:
   p.click('#example')
   with p.expect_download() as dn:p.click('#export')
   assert 'S03' in Path(dn.value.path()).read_text()
  with p.expect_download() as dn:p.click('#report')
  assert len(Path(dn.value.path()).read_text())>200
  p.click('.tabs a:nth-child(3)');p.click('button.choice');p.fill('#notes','abc');p.click('#done')
  p.click('.tabs a:nth-child(4)')
  with p.expect_download() as dn:p.click('#download')
  assert len(Path(dn.value.path()).read_text())>1400
  print('Aula',n,'OK',flush=True)
 for w in [390,320]:
  p.set_viewport_size({'width':w,'height':844});go();fit()
  if w==390:p.screenshot(path='mobile.png')
  for i in range(1,9):
   go('aulas/aula-%02d.html'%i);fit()
   assert p.locator('h2').count()>=4
   p.click('.tabs a:nth-child(2)');p.wait_for_selector('#res');fit()
   p.click('.tabs a:nth-child(3)');p.wait_for_selector('#notes');fit()
 assert not errors,errors
 b.close();print('OK desktop e celular, curso e aulas avulsas sem rede')
