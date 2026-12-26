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
 def go(f='offline.html',route=''):
  p.goto((root/f).as_uri()+route);p.wait_for_timeout(80)
  assert not errors,errors
 def fit():
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),p.url
 def res():return p.inner_text('#res')
 def pick(id,k):p.select_option('#'+id,str(k))
 go();assert p.locator('.card').count()==8
 p.screenshot(path='home.png');p.click('a.primary');p.click('ol a');p.wait_for_timeout(90);assert p.evaluate('Math.abs(document.querySelector("#c1").getBoundingClientRect().top)<10')
 for n in range(1,9):
  go(route=f'#/aula/{n}');fit()
  assert p.locator('.refs li').count()>=3
  assert p.locator('.cite').count()>=4
  assert p.locator('.reflect').count()>=2
  p.click('#refsJump'); assert p.locator('#refs').evaluate('el=>document.activeElement===el')
  p.click('#refsTop');p.click('#demoJump')
  initial=p.inner_text('#outcome')
  assert ['30,8%', '32,0%', '7 níveis', '0,800', '0,511', '0,500', 'iguais', '85 acertos'][n-1] in initial,initial
  p.keyboard.press('ArrowRight');assert p.inner_text('#outcome')!=initial
  p.locator('#sim button').first.click();assert p.inner_text('#outcome')==initial
  if n==4:
   p.locator('#sim button').last.click();assert '0,053' in p.inner_text('#outcome')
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
  assert p.locator('.choice').count()==15
  for i in range(5):
   p.locator('#q'+str(i)+' button').last.click()
   assert len(p.inner_text('#fb'+str(i)))>20
  p.click('.tabs a:nth-child(4)')
  with p.expect_download() as dn:p.click('#download')
  assert len(Path(dn.value.path()).read_text())>1400
  print('Aula',n,'OK',flush=True)
 for w in [390,320]:
  p.set_viewport_size({'width':w,'height':844});go();fit()
  if w==390:p.screenshot(path='mobile.png')
  go('referencias.html');fit();assert p.locator('.bib').count()==8
  for i in range(1,9):
   go('aulas/aula-%02d.html'%i);fit()
   assert p.locator('h2').count()>=4
   p.click('.tabs a:nth-child(2)');p.wait_for_selector('#res');fit()
   p.click('.tabs a:nth-child(3)');p.wait_for_selector('#notes');fit()
 assert not errors,errors
 b.close();print('OK desktop e celular, curso e aulas avulsas sem rede')

# Verifica o catálogo e o leitor no mesmo caminho relativo do Pages.
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
class Static(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Static,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
host='http://127.0.0.1:%d/'%server.server_port
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or which('chromium') or None)
 p=b.new_page(viewport={'width':1280,'height':720})
 p.set_default_timeout(4000)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 p.goto(host);p.wait_for_selector('#ficha h1');assert p.locator('.peca').count()==8
 p.keyboard.press('ArrowRight');p.keyboard.press('Enter')
 p.wait_for_selector('.caps');assert '#/aula/2' in p.url
 p.click('[data-k="cap-2"]');p.wait_for_selector('#c2')
 p.wait_for_timeout(350);assert 'cap=2' in p.url
 p.keyboard.press('Escape');p.wait_for_selector('.caps');assert 'Continuar aula 2' in p.inner_text('.ficha')
 p.click('nav a[href="#/busca"]');p.fill('#q','sensibilidade');p.wait_for_selector('#achados .peca')
 p.click('nav a[href="#/laboratorios"]');p.click('[data-k="f-dados"]');p.wait_for_timeout(150);assert p.locator('.peca').count()==4
 p.click('[data-k="lab-3-imagem"]');p.wait_for_selector('#orig');p.click('#keep');p.click('a.back')
 p.wait_for_selector('.grade');assert 'laboratorios/dados' in p.url
 p.click('nav a[href="#/roteiros"]');p.click('[data-k="doc-6"]');p.wait_for_selector('.script');assert 'modo=roteiro' in p.url
 p.goto(host+'#/lab/7');p.wait_for_selector('#matrix')
 p.goto(host+'#/aula/3/2');p.wait_for_selector('#c2')
 for w,h in [(1366,800),(900,600),(390,844),(320,660)]:
  p.set_viewport_size({'width':w,'height':h})
  for route in ['','aula/1','aula/3','aula/8','laboratorios','busca','roteiros','sobre']:
   p.goto(host+'#/'+route);p.wait_for_timeout(90)
   fit()
   if route.startswith('aula/'):
    assert p.evaluate('document.querySelector(".botoes").getBoundingClientRect().bottom<=document.querySelector(".estantes").getBoundingClientRect().top+1'),(w,route)
 for n in range(1,9):
  p.goto(host+'#/aula/'+str(n));p.wait_for_selector('.caps')
  links=p.locator('.caps a').evaluate_all('a=>a.map(x=>x.href)')
  assert len(links)==6
  for i,link in enumerate(links):
   p.goto(link);p.wait_for_selector(['.paper','#c1','#c2','#c3','#res','#notes'][i]);fit()
   assert not errors,errors
 print('OK • catálogo, filtros, busca, teclado, progresso e 48 links de capítulos, laboratórios e atividades')
 b.close()
server.shutdown()
