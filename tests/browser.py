"""Run using python -X utf8 -B tests/browser.py with Playwright Chromium available."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
ROOT=Path(__file__).resolve().parents[1]
def run():
 with sync_playwright() as pw:
  errors=[]
  br=pw.chromium.launch(args=['--disable-lcd-text'])
  p=br.new_page(viewport={'width':1440,'height':940})
  def watch(page):
   page.set_default_timeout(4000)
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('console',lambda m: errors.append(m.text[:180]) if m.type=='error' else None)
  watch(p)
  p.goto((ROOT/'index.html').as_uri())
  def check(label):
   assert not errors, errors
   print('OK',label,flush=True)
  def shot(name):
   if '--images' in sys.argv:p.screenshot(path=name+'.png',full_page=True)
  def val(id):return p.locator('#'+id).evaluate('n=>n.value')
  def route(k):p.locator('#nav-'+k).click();p.wait_for_function('s=>active===s',arg=k)
  def tap(s):p.locator(s).first.click()
  assert p.evaluate('Object.keys(VeilUI.tags).length')==28
  assert p.evaluate('Object.keys(VeilUI.catalog).length')==308
  import json
  saved=json.loads((ROOT/'veil-ui/references/components.json').read_text(encoding='utf8'))
  generated=p.evaluate("""() => Object.fromEntries(Object.keys(VeilUI.tags).map(name =>
    [name,Object.fromEntries(['web','react','vue','android'].map(lang =>
      [lang,sample(name,lang,config,'F29')]))]))""")
  assert saved==generated
  tap('#code')
  tap('#which button')
  p.keyboard.press('Home')
  p.keyboard.press('Enter')
  assert 'veil-surface' in p.locator('#source').text_content()
  p.locator('#langs').get_by_text('Compose').first.click()
  assert 'VeilSurface(' in p.locator('#source').text_content()
  p.keyboard.press('Escape')
  p.locator('#snippet dialog').wait_for(state='hidden')
  check('112 snippets, Agent references and component picker')
  tap('#product button')
  p.keyboard.press('ArrowDown');p.keyboard.press('Enter')
  assert val('product')=='image'
  assert val('material')=='iris'
  tap('#mode')
  assert p.evaluate("document.documentElement.dataset.vTheme")== 'dark'
  tap('#solid')
  assert p.evaluate("!!document.documentElement.hasAttribute('data-v-solid')")
  tap('#solid')
  tap('#material button');p.keyboard.press('End');p.keyboard.press('Escape')
  assert val('material')=='iris'
  tap('#material button');p.keyboard.press('End');p.keyboard.press('Enter')
  assert val('material')=='honey'
  tap('#undo')
  assert val('material')=='iris'
  check('theme and keyboard selection, cancellation, undo')
  p.locator('#name input').fill('')
  assert p.locator('#save button').is_disabled()
  p.locator('#name input').fill('Glass 03')
  tap('#grid label');assert not p.locator('#grid input').is_checked()
  tap('#gap button[aria-label="增加"]');assert val('gap')=='52'
  tap('#transform button[title="移动"]')
  p.keyboard.press('ArrowRight')
  assert val('transform')=='move'
  p.keyboard.press('Space')
  assert val('transform')=='rotate'
  box=p.locator('#art').bounding_box()
  x,y=box['x']+140,box['y']+165
  p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+100,y,steps=4);p.mouse.up()
  assert val('angle')=='92',val('angle')
  tap('#save button');tap('#fail label');tap('#confirm footer button:last-child')
  p.locator('#error').wait_for(state='visible')
  assert val('name')=='Glass 03'
  shot('retry')
  tap('#confirm footer button:last-child')
  p.locator('#confirm dialog').wait_for(state='hidden')
  assert p.evaluate("document.activeElement.id")=='save'
  assert p.locator('#saved').evaluate("e=>e.label")=='已保存'
  check('drag and field synchronization, saving, retry, restored focus')
  tap('#code button');tap('#langs button[aria-label="Compose"]')
  assert 'VeilSlider(' in p.locator('#source').inner_text()
  p.keyboard.press('Escape')
  route('buttons');tap('#bSave button')
  assert p.locator('#bSave button').get_attribute('aria-busy')=='true'
  tap('#bDelete button');p.keyboard.press('Escape')
  assert not p.locator('#dDelete dialog').is_visible()
  shot('actions')
  route('fields');shot('fields')
  p.locator('#project input').fill('灯塔')
  assert not p.evaluate("document.querySelector('#sampleForm').checkValidity()")
  p.locator('#project input').fill('海岸')
  tap('#method button');p.keyboard.press('End');p.keyboard.press('Enter')
  assert val('method')=='overlay'
  data=p.evaluate("Object.fromEntries(new FormData(document.getElementById('sampleForm')))")
  assert data['title']=='海岸' and data['method']=='overlay',data
  tap('#sampleForm veil-button button')
  assert '校验通过' in p.locator('#toast').get_attribute('message')
  tap('#sampleForm button[type=reset]')
  assert val('method')=='dual' and val('project')==''
  check('form validation, disabled options, form submit/reset')
  route('data')
  tap('#tree [aria-level="3"]')
  p.keyboard.press('ArrowLeft')
  assert p.evaluate("document.getElementById('tree').shadowRoot.activeElement.dataset.key")=='tower'
  p.keyboard.press('ArrowLeft')
  assert p.locator('#tree [aria-level="3"]').count()==0
  p.keyboard.press('ArrowRight')
  assert p.locator('#tree [aria-level="3"]').count()==2
  tap('#table th:nth-child(3) button')
  assert p.locator('#table tbody td').first.inner_text()=='Beacon.ts'
  shot('data')
  route('feedback')
  tap('#menu button')
  p.keyboard.press('End');p.keyboard.press('Enter')
  assert '导出副本' in p.locator('#toast').get_attribute('message')
  tap('#openSheet button');tap('#format button')
  p.keyboard.press('End');p.keyboard.press('Enter');assert val('format')=='webp'
  p.keyboard.press('Escape')
  assert not p.locator('#sheet dialog').is_visible()
  check('tree folding and traversal, sort by size, command menu, sheet')
  route('icons');assert p.locator('.symbol').count()==308
  p.locator('#findIcon input').fill('蒙版')
  assert 1<p.locator('.symbol').count()<20
  tap('.symbol[title="mask-brush"]')
  with p.expect_download() as event:tap('#dl')
  assert event.value.suggested_filename.startswith('I31-')
  assert '<svg' in event.value.path().read_text(encoding='utf8')
  shot('library')
  check('icon search and SVG download')
  for width in [320,360,390,412,768,834,1024,1194,1280,1600]:
   p.set_viewport_size(dict(width=width,height=890))
   for k in ['overview','fields','buttons','data','feedback','icons']:
    p.evaluate("k=>{history.replaceState({},'', '#'+k);route()}",k)
    overflow=p.evaluate("document.documentElement.scrollWidth-innerWidth")
    assert overflow<=1,(k,width,overflow)
  check('6 pages at 10 widths')
  phone=br.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
  watch(phone)
  phone.goto((ROOT/'index.html').as_uri())
  phone.locator('#material button').first.tap()
  assert phone.locator('#material .popup').evaluate("n=>n.classList.contains('bottom')")
  phone.locator('#material .option').nth(1).tap()
  phone.locator('#save button').tap()
  phone.locator('#confirm footer button').first.tap()
  phone.locator('#confirm dialog').wait_for(state='hidden')
  assert phone.evaluate("document.querySelector('#material').value")== 'iris'
  check('touch picker, cancel and draft')
  br.close()
if __name__=='__main__':run()

