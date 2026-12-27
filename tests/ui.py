from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME_BIN') or None)
 page=b.new_page(viewport={'width':390,'height':860})
 events=[]; bodies=[]; errors=[]; chats=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(route):
  req=route.request
  path=urlparse(req.url).path
  if path=='/api/chat':
   chats.append(req.post_data_json)
   if 'Android' in req.post_data:return route.fulfill(json={'answer':'Android build help'})
   return route.fulfill(status=503,json={})
  if path=='/api/config':return route.fulfill(json={'siteKey':'fake'})
  if 'turnstile' in path:return route.fulfill(content_type='application/javascript',body="window.turnstile={render:()=>1,getResponse:()=> 'stub',reset:()=>{}}")
  if path=='/api/views':
   events.append((req.headers['x-source'],req.headers['x-event']))
   return route.fulfill(status=204)
  if path=='/api/leads':
   bodies.append(req.post_data_json)
   return route.fulfill(json={'message':'OK','id':'test'},status=201)
  if path=='/api/admin/leads':
   if req.method=='POST':return route.fulfill(json={'revision':1})
   if 'views' in req.url:return route.fulfill(json=[{'page':'home:gemini:'+e,'hits':n} for e,n in [('enquiry',2),('view',10),('project',1)]])
   return route.fulfill(json=[dict(bodies[0],id='test',revision=0,status='pending',ai_score=80,created_at='today')])
  f=Path(path[1:] or 'index.html')
  if str(f) in ['index.html','admin.html','admin.js','features.js','portfolio.js','views.js','leads.js','tools.js','assistant.js','assistant.css'] and f.is_file():return route.fulfill(path=f)
  return route.abort()
 page.route('**/*',serve)
 page.goto('https://grd.test/?utm_source=gemini')
 def check_reach(selector):
  region=page.locator(selector)
  call=region.locator('a[href^="tel:"]')
  assert call.is_visible() and call.get_attribute('href')=='tel:+918125250034'
  wa=region.locator('a[href^="https://wa.me/"]')
  assert wa.is_visible() and wa.get_attribute('href')=='https://wa.me/918125250034'
  assert 'noreferrer' in wa.get_attribute('rel')
  assert region.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
 check_reach('#direct-contact')
 check_reach('#form-contact')
 assert page.locator('#projects a[href="https://dental.grdlabs.in/"]').count()==1
 page.click('#ga-toggle')
 page.click('.ga-chips button:first-child')
 check_reach('#ga-log .reach')
 page.click('#ga-log a[href="#enquiries"]')
 assert page.locator('#ga-panel').is_hidden()
 page.click('#ga-toggle')
 for question in ['How can I contact you?', 'WhatsApp number?', 'ఎలా సంప్రదించాలి?', 'संपर्क कैसे करें?']:
  page.fill('#ga-input',question)
  page.click('#ga-form button')
  check_reach('#ga-log .ga-bot:last-child .reach')
 assert not chats and not bodies
 for q,slug in [('Android build','android-cicd'),('iOS CI/CD','ios-cicd'),('Google Play Store','play-store-submission'),('Apple App Store','app-store-submission'),('DevOps help','devops-consulting')]:
  page.fill('#ga-input',q)
  page.click('#ga-form button')
  page.wait_for_selector('#ga-log a[href="/service-'+slug+'"]',timeout=5000)
 page.click('#ga-close')
 page.locator('#get-quote').click()
 assert page.locator('#project-fields').is_visible()
 for lang in ['hi','te','en']:
  page.select_option('#language',lang)
  print(lang,page.inner_text('legend'))
  assert (page.inner_text('legend')=='Project quotation')==(lang=='en')
  assert page.locator('#project-fields').evaluate('(e)=>e.scrollWidth<=e.clientWidth+1')
 for k,v in [('service','mobile'),('budget','large'),('urgency','week')]:page.select_option('[name='+k+']',v)
 for k,v in [('delivery','Two weeks'),('details','Android CI/CD test'),('name','Demo'),('email','test@example.org')]:page.fill('[name='+k+']',v)
 page.check('[name=consent]')
 page.locator('#lead-form button').click()
 page.wait_for_timeout(250)
 assert bodies[0]['service']=='mobile' and ('gemini','project') in events and ('gemini','enquiry') in events,events
 check_reach('#form-contact')
 page.select_option('#lead-kind','recruiter')
 assert page.locator('#project-fields').is_hidden()
 assert not page.evaluate("new FormData(document.querySelector('#lead-form')).has('delivery')")
 page.click('.hero-actions a[href="#request-demo"]')
 page.click('#start-demo')
 assert page.input_value('#lead-kind')=='demo'
 assert page.is_hidden('#quote-fields') and page.is_visible('#demo-slot')
 for language in ['te','hi','en']:
  page.select_option('#language',language)
  assert (page.inner_text('#demo-title')=='Request a demo')==(language=='en')
  assert page.locator('.demo-invite').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
 page.select_option('[name=service]','devops')
 for k,v in [('name','Example'),('email','demo@example.org'),('details','Pipeline walkthrough'),('demo_slot','Friday 2pm IST')]:
  page.fill('[name='+k+']',v)
 page.check('[name=consent]')
 page.click('#lead-form button')
 page.get_by_text('Demo request received.',exact=False).wait_for(timeout=5000)
 assert len(bodies)==2 and bodies[-1]['kind']=='freelance'
 assert bodies[-1]['details']=='[Demo request] Pipeline walkthrough'
 assert bodies[-1]['delivery']=='Demo request · Friday 2pm IST'
 assert 'preferred_time' not in bodies[-1] and 'demo_slot' not in bodies[-1]
 page.click('#get-quote')
 assert page.is_visible('#quote-fields') and page.is_hidden('#demo-slot')
 # All store traffic is intercepted. Check the public links without leaving the fixture.
 page.click('nav a[href="#apps"]')
 cards=page.locator('.app-shelf a:visible')
 assert cards.count()==26
 urls=set()
 for platform,count,store,cdn in [
  ('android',19,'https://play.google.com/store/apps/details?id=','https://play-lh.googleusercontent.com/'),
  ('ios',7,'https://apps.apple.com/in/app/','https://is1-ssl.mzstatic.com/')]:
  page.click('[data-store="'+platform+'"]')
  assert cards.count()==count
  for card in cards.all():
   url=card.get_attribute('href')
   assert url.startswith(store) and url not in urls
   urls.add(url)
   assert card.locator('img').get_attribute('src').startswith(cdn)
   assert 'noopener' in card.get_attribute('rel')
 page.click('[data-store=all]')
 assert cards.count()==26
 for width in (320,390,768,1366):
  page.set_viewport_size({'width':width,'height':860})
  assert page.locator('#apps').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
 page.set_viewport_size({'width':390,'height':860})
 page.click('[data-store=ios]')
 page.click('#ga-toggle')
 page.fill('#ga-input','Show your apps')
 page.click('#ga-form button')
 page.click('#ga-log a[href="#apps"]',timeout=5000)
 assert cards.count()==26 and page.is_hidden('#ga-panel')
 page.goto('https://grd.test/admin.html')
 page.fill('#token','stub');page.click('#load')
 page.wait_for_selector('.quote')
 assert '84/100' in page.inner_text('#list'),page.inner_text('#list')
 assert 'Project share of enquiries: 50.0%' in page.inner_text('#traffic')
 assert '10.00%' in page.inner_text('#traffic')
 for k,v in [('hours','20'),('rate','35'),('delivery','Two weeks')]:page.fill('.quote [name='+k+']',v)
 assert 'USD 700' in page.inner_text('output')
 page.click('.quote button[type=submit]')
 page.wait_for_selector('.quote button[type=button]:enabled')
 with page.expect_download() as download:page.click('.quote button[type=button]')
 assert 'USD 700' in download.value.path().read_text()
 page.fill('.quote [name=rate]','40')
 assert page.locator('.quote button[type=button]').is_disabled()
 page.click('#logout')
 assert not page.locator('#list article').count()
 def clinic(route):
  name={'/':'dental.html','/dental.css':'dental.css','/dental.js':'dental.js'}.get(urlparse(route.request.url).path)
  if name:return route.fulfill(path=Path(name))
  return route.abort()
 page.route('https://dental.grdlabs.in/**',clinic)
 page.goto('https://dental.grdlabs.in/')
 for width in [320,390,800,1280]:
  page.set_viewport_size({'width':width,'height':800})
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 assert page.is_disabled('#book')
 page.click('#register')
 page.click('#slots button:first-child')
 page.click('#book')
 assert '03:30 UTC' in page.inner_text('#logs')
 assert page.is_disabled('#slots button:first-child')
 page.click('#conflict')
 assert '409' in page.inner_text('#logs')
 assert page.locator('#slots button:disabled').count()==1
 page.select_option('#person',index=1)
 assert page.is_disabled('#book')
 page.click('#register')
 page.click('#steps button:last-child')
 assert 'staging' in page.inner_text('#explain')
 page.click('#reset')
 assert page.locator('#slots button:disabled').count()==0 and page.inner_text('#logs')==''
 assert not errors,errors
 print('Browser workflow passed',events)
