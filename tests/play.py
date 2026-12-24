import sys,http.server,threading,functools,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]);shots=root/'dist/shots';shots.mkdir(parents=True,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(root)));threading.Thread(target=srv.serve_forever,daemon=True).start()
U=f'http://localhost:{srv.server_port}/'
STUB="""window.__said=[];Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'zh-CN',name:'t'}],speak:u=>window.__said.push(u.text+'@'+u.rate),cancel(){}}});window.SpeechSynthesisUtterance=function(t){this.text=t};
const g=navigator.mediaDevices&&navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);if(g)navigator.mediaDevices.getUserMedia=async c=>{const s=await g(c);(window.__st=window.__st||[]).push(s);return s};"""
errs=[]
def watch(pg):
    pg.set_default_timeout(8000);pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
def fits(f,name):
    r=f.evaluate("()=>({x:document.documentElement.scrollWidth-innerWidth,y:document.documentElement.scrollHeight-innerHeight,small:[...document.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().height<44).length})")
    print(' layout',name,r);assert r['x']<=0 and r['small']==0,name
part=sys.argv[2]
with sync_playwright() as p:
    if part=='round':
        b=p.chromium.launch(args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--mute-audio'])
        c=b.new_context(viewport={'width':375,'height':667},permissions=['microphone'],service_workers='block');c.add_init_script(STUB)
        c.clock.install(time='2026-12-24T09:00:00');pg=c.new_page();watch(pg)
        pg.goto(U+'index.html')
        f=pg;fr=lambda:pg
        f.get_by_text('Today: 5 new words').wait_for();fits(fr(),'home');pg.screenshot(path=shots/'1-home.png')
        f.get_by_text('Start speaking').click();assert f.locator('.py').count()==0;fits(fr(),'ask');pg.screenshot(path=shots/'2-ask.png')
        f.get_by_text('Record myself').click();f.get_by_text('Recording. Tap').wait_for();pg.wait_for_timeout(700);f.get_by_text('Recording. Tap').click()
        f.get_by_text('Play mine').wait_for();fits(fr(),'answer');pg.screenshot(path=shots/'3-answer.png')
        assert fr().evaluate("__said.at(-1)")=='不客气@0.85'
        assert fr().evaluate("__st.every(s=>s.getTracks().every(t=>t.readyState==='ended'))"),'mic released'
        n=fr().evaluate('__said.length');f.get_by_text('Mine, then it').click();pg.wait_for_timeout(2500)
        print(' after mine-then-it:',fr().evaluate('__said.length')-n,'answers spoken');assert fr().evaluate('__said.length')==n+1
        f.locator('[data-act=got]').click()
        f.locator('[data-act=dunno]').click();fits(fr(),'dunno');pg.screenshot(path=shots/'4-dunno.png');f.locator('[data-act=miss]').click()
        order=[]
        for i in range(10):
            if f.get_by_text('That’s today done').count():break
            order.append(f.locator('.tag').inner_text());f.locator('[data-act=said]').click()
            f.locator('[data-act=close]' if i==0 else '[data-act=got]').click()
        print(' order',order);assert order.count('Try it once more')==1 and len(order)==4
        pg.screenshot(path=shots/'5-end.png');st=json.loads(fr().evaluate("localStorage.getItem('say-it-first.v1')"));base=20811
        d={k:v['due']-v['first'] for k,v in st['words'].items()};print(' due',d);assert d=={'bukeqi':7,'liu':1,'jia':2,'jian':7,'ling':7}
        f.get_by_text('Finish').click();f.get_by_text('Done for today').wait_for();f.get_by_text('Practise my weakest').click();f.locator('[data-act=said]').click();f.locator('[data-act=got]').click();f.get_by_text('Stop').click()
        assert json.loads(fr().evaluate("localStorage.getItem('say-it-first.v1')"))['words']==st['words'],'extra practice leaves schedule alone'
        f.get_by_text('My words').click();fits(fr(),'words');pg.screenshot(path=shots/'6-words.png')
        c.clock.set_system_time('2026-12-25T00:05:00');pg.reload();f.get_by_text('Today: 1 review and 5 new words').wait_for()
        # leaving mid-recording frees the microphone
        f.get_by_text('Start speaking').click();f.get_by_text('Record myself').click();f.get_by_text('Recording. Tap').wait_for();f.get_by_text('Stop',exact=True).click()
        f.get_by_text('Start speaking').wait_for();assert fr().evaluate("__st.every(s=>s.getTracks().every(t=>t.readyState==='ended'))")
        # auto-stop at the 8 second limit
        f.get_by_text('Start speaking').click();f.get_by_text('Record myself').click();f.get_by_text('Play mine').wait_for(timeout=12000);print(' auto-stop ok')
    if part=='cards':
        b=p.chromium.launch(args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--mute-audio'])
        c=b.new_context(viewport={'width':375,'height':667},service_workers='block');c.add_init_script(STUB);pg=c.new_page();watch(pg)
        # every card, answers with characters on
        pg.goto(U+'index.html');pg.evaluate("()=>{const t=dayNumber(),w={};DECK.forEach(c=>w[c.id]={step:0,due:t+3,first:t-1,seen:1,missed:1,last:'miss'});localStorage.setItem('say-it-first.v1',JSON.stringify({words:w,days:[t-1],hanzi:true}))}")
        bad=[]
        for i in range(0,40,5):
            pg.evaluate("i=>{const s=JSON.parse(localStorage.getItem('say-it-first.v1'));DECK.forEach((c,k)=>s.words[c.id].missed=(k>=i&&k<i+5)?9:1);localStorage.setItem('say-it-first.v1',JSON.stringify(s))}",i);pg.reload();pg.click('[data-act=extra]')
            for k in range(5):
                for w in('ask','answer'):
                    r=pg.evaluate("()=>[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight]")
                    if r[0]>0 or r[1]>0:bad.append((i+k,w,r))
                    if w=='ask':pg.click('[data-act=said]')
                if (i+k) in(9,25):pg.screenshot(path=shots/f'card{i+k}.png')
                pg.click('[data-act=got]')
        print(' cards needing scroll at 375x667:',bad)
    if part=='edge':
        b=p.chromium.launch(args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--mute-audio'])
        # microphone refused, and saving refused
        c=b.new_context(viewport={'width':1280,'height':800},service_workers='block');c.add_init_script(STUB+"navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('x','NotAllowedError')};Storage.prototype.setItem=()=>{throw Error('full')}")
        pg=c.new_page();watch(pg);pg.goto(U+'index.html');pg.click('text=Start speaking');pg.click('text=Record myself');pg.get_by_text('microphone is blocked').wait_for();pg.screenshot(path=shots/'7-desktop.png');pg.click('[data-act=said]');pg.click('[data-act=got]');pg.click('text=Stop');pg.get_by_text('not saving progress').wait_for();c.close();b.close()
        w=p.webkit.launch();c=w.new_context(**p.devices['iPhone 13'],service_workers='block');c.add_init_script(STUB);pg=c.new_page();watch(pg);pg.goto(U+'index.html');f=pg;f.get_by_text('Start speaking').click();f.locator('[data-act=said]').click();pg.screenshot(path=shots/'8-iphone.png');f.locator('[data-act=got]').click();w.close()
print('errors',errs);assert not errs;print('PASS',part)
