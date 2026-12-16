from pathlib import Path
from playwright.sync_api import sync_playwright
import os, sys
root=Path(sys.argv[1]).resolve(strict=True)
page_path=sys.argv[2]
def serve(route):
 from urllib.parse import urlsplit, unquote
 u=urlsplit(route.request.url)
 if u.hostname!='local.test': return route.abort()
 p=(root/unquote(u.path.lstrip('/'))).resolve()
 if p.is_dir(): p=p/'index.html'
 if p.is_file() and p.is_relative_to(root): return route.fulfill(path=p)
 route.fulfill(status=404,body='missing')
with sync_playwright() as pw:
 b=pw.chromium.launch(channel=os.getenv('NB_BROWSER'),headless=True,args=['--mute-audio'])
 p=b.new_page(viewport={'width':375,'height':810})
 p.route('**/*',serve)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script('''window.calls=[]; const start=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(t){window.calls.push([this.frequency.value,t]);return start.call(this,t)}''')
 p.goto('http://local.test/'+page_path.lstrip('/'))
 p.locator('#nb-notes-demo').wait_for(state='visible',timeout=5000)
 for n in (0,1,2):
  p.evaluate('calls.length=0')
  p.locator(f'[data-play="{n}"]').click()
  p.wait_for_function('calls.length>=3')
  calls=p.evaluate('calls')
  vals=[round(x[0],1) for x in calls]
  times=[round(x[1]-calls[0][1],2) for x in calls]
  print(n,vals,times)
  assert vals==[[392.0,466.2,622.3],[523.3,622.3,830.6],[523.3,622.3,830.6]*2][n]
  assert times==[[0,.6,1.5],[0,.9,1.5],[0,.6,1.5,2.4,3.3,3.9]][n]
  if n<2:
   p.locator('[data-play="3"]').click()
   assert p.locator('[data-play="3"]').is_disabled()
  else: p.wait_for_function('document.querySelector(\'[data-play="3"]\').disabled',timeout=6000)
 assert not errors,errors
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
 print('PASS',p.evaluate('document.documentElement.scrollWidth'))
 b.close()
