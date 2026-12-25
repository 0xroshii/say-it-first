import sys,http.server,threading,functools,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]).resolve();shots=root/'dist/shots';shots.mkdir(parents=True,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(root)));threading.Thread(target=srv.serve_forever,daemon=True).start()
U=f'http://localhost:{srv.server_port}/'
CLIPS=json.loads((root/'audio/manifest.json').read_text())['clips']
mp3=lambda text,slow=False:'mp3:'+CLIPS[text]['s' if slow else 'n']
SYNTH="""window.__said=[];Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'zh-CN',name:'t'}],speak:u=>window.__said.push(u.text+'@'+u.rate),cancel(){}}});window.SpeechSynthesisUtterance=function(t){this.text=t};
const g=navigator.mediaDevices&&navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);if(g)navigator.mediaDevices.getUserMedia=async c=>{const s=await g(c);(window.__st=window.__st||[]).push(s);return s};"""
# Recorded clips are noted in __said instead of played, then report that they ended.
MP3="""const op=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(/\\/audio\\//.test(this.src)){window.__said.push('mp3:'+this.src.split('/').pop());setTimeout(()=>this.onended&&this.onended(),30);return Promise.resolve()}return op.call(this)};"""
STUB=SYNTH+MP3
errs=[]
def watch(pg,allow=()):
    pg.set_default_timeout(8000);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and not any(a in m.text for a in allow) else None)
def fits(f,name):
    r=f.evaluate("()=>({x:document.documentElement.scrollWidth-innerWidth,y:document.documentElement.scrollHeight-innerHeight,small:[...document.querySelectorAll('button,select')].filter(b=>b.getBoundingClientRect().height<44).length})")
    print(' layout',name,r);assert r['x']<=0 and r['small']==0,name
def store(pg):return json.loads(pg.evaluate("localStorage.getItem('say-it-first.v1')"))
def open_page(b,init=STUB,size=(375,667),**kw):
    c=b.new_context(viewport={'width':size[0],'height':size[1]},service_workers='block',**kw);c.add_init_script(init);return c
part=sys.argv[2]
with sync_playwright() as p:
    if part=='round':
        b=p.chromium.launch(args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--mute-audio'])
        c=open_page(b,permissions=['microphone'])
        c.clock.install(time='2026-12-24T09:00:00');pg=c.new_page();watch(pg)
        pg.goto(U+'index.html');pg.wait_for_load_state('networkidle');f=pg
        f.get_by_text('Today: 5 new words').wait_for();f.get_by_text('Day 1 of 60: Starters').wait_for();fits(pg,'home');pg.screenshot(path=shots/'1-home.png')
        f.get_by_text('Start speaking').click();assert f.locator('.py').count()==0;fits(pg,'ask');pg.screenshot(path=shots/'2-ask.png')
        f.get_by_text('Record myself').click();f.get_by_text('Recording. Tap').wait_for();pg.wait_for_timeout(700);f.get_by_text('Recording. Tap').click()
        f.get_by_text('Play mine').wait_for();fits(pg,'answer');pg.screenshot(path=shots/'3-answer.png')
        assert pg.evaluate("__said.at(-1)")==mp3('不客气'),pg.evaluate('__said')
        f.locator('[data-act=slow]').click();assert pg.evaluate("__said.at(-1)")==mp3('不客气',True)
        f.locator('[data-act=ex]').click();assert pg.evaluate("__said.at(-1)")==mp3('谢谢！不客气！',True)
        assert pg.evaluate("__st.every(s=>s.getTracks().every(t=>t.readyState==='ended'))"),'mic released'
        n=pg.evaluate('__said.length');f.get_by_text('Mine, then it').click();pg.wait_for_timeout(2500)
        print(' after mine-then-it:',pg.evaluate('__said.length')-n,'answers spoken');assert pg.evaluate('__said.length')==n+1
        f.locator('[data-act=got]').click()
        f.locator('[data-act=dunno]').click();fits(pg,'dunno');pg.screenshot(path=shots/'4-dunno.png');f.locator('[data-act=miss]').click()
        order=[]
        for i in range(10):
            if f.get_by_text('That’s today done').count():break
            order.append(f.locator('.tag').inner_text());f.locator('[data-act=said]').click()
            f.locator('[data-act=close]' if i==0 else '[data-act=got]').click()
        print(' order',order);assert order.count('Try it once more')==1 and len(order)==4
        pg.screenshot(path=shots/'5-end.png');st=store(pg)
        d={k:v['due']-v['first'] for k,v in st['words'].items()};print(' due',d);assert d=={'bukeqi':7,'liu':1,'jia':2,'jian':7,'ling':7}
        f.locator('[data-act=home]').click();f.get_by_text('Done for today').wait_for();f.get_by_text('Practise my weakest').click();f.locator('[data-act=said]').click();f.locator('[data-act=got]').click();f.get_by_text('Stop').click()
        assert store(pg)['words']==st['words'],'extra practice leaves schedule alone'
        # words browser
        f.get_by_text('Browse all 300 words').click();f.get_by_text('5 of 300 words started, 1 of 60 days complete').wait_for()
        assert f.locator('.wrow').count()==300;fits(pg,'words');pg.screenshot(path=shots/'6-words.png')
        pg.select_option('[data-f=pack]','2');assert f.locator('.wrow').count()==30 and f.get_by_text('Day 16: Counting').count()==1
        pg.select_option('[data-f=pack]','all');pg.select_option('[data-f=show]','started');assert f.locator('.wrow').count()==5
        pg.select_option('[data-f=show]','missed');assert f.locator('.wrow').count()==1,'only liu was missed'
        f.locator('.wrow').first.click();assert pg.evaluate("__said.at(-1)")==mp3('六')
        pg.select_option('[data-f=show]','all');f.locator('[data-act=back]').click()
        c.clock.set_system_time('2026-12-25T00:05:00');pg.reload();f.get_by_text('Today: 1 review and 5 new words').wait_for();f.get_by_text('Day 2 of 60').wait_for()
        # leaving mid-recording frees the microphone
        f.get_by_text('Start speaking').click();f.get_by_text('Record myself').click();f.get_by_text('Recording. Tap').wait_for();f.get_by_text('Stop',exact=True).click()
        f.get_by_text('Start speaking').wait_for();assert pg.evaluate("__st.every(s=>s.getTracks().every(t=>t.readyState==='ended'))")
        # auto-stop at the 8 second limit
        f.get_by_text('Start speaking').click();f.get_by_text('Record myself').click();f.get_by_text('Play mine').wait_for(timeout=12000);print(' auto-stop ok')
    if part=='grammar':
        b=p.chromium.launch(args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--mute-audio'])
        c=open_page(b,permissions=['microphone']);c.clock.install(time='2026-12-24T09:00:00');pg=c.new_page();watch(pg);f=pg
        pg.goto(U+'index.html');pg.wait_for_load_state('networkidle')
        f.locator('[data-act=mode-g]').click();f.get_by_text('Today: 5 new drills').wait_for();assert f.locator('.chap').count()==18;fits(pg,'grammar home');pg.screenshot(path=shots/'g1-home.png',full_page=True)
        f.get_by_text('Start grammar round').click();f.get_by_text('Add the time: in the morning').wait_for();assert f.locator('.py').count()==0;fits(pg,'grammar ask');pg.screenshot(path=shots/'g2-ask.png')
        f.get_by_text('Record myself').click();f.get_by_text('Recording. Tap').wait_for();pg.wait_for_timeout(700);f.get_by_text('Recording. Tap').click();f.get_by_text('Play mine').wait_for()
        assert f.locator('.py').inner_text().replace('\n','')=='wǒ zǎoshang hē chá' and f.get_by_text('Time goes right after the subject').count()==1
        assert pg.evaluate("__said.at(-1)")==mp3('我早上喝茶');f.locator('[data-act=slow]').click();assert pg.evaluate("__said.at(-1)")==mp3('我早上喝茶',True)
        fits(pg,'grammar answer');pg.screenshot(path=shots/'g3-answer.png')
        f.locator('[data-act=got]').click()
        for i in range(4):f.locator('[data-act=said]').click();f.locator('[data-act=miss]' if i==0 else '[data-act=got]').click()
        f.locator('[data-act=said]').click();f.locator('[data-act=got]').click()
        f.get_by_text('Grammar round done').wait_for();pg.screenshot(path=shots/'g4-end.png');st=store(pg)
        print(' grammar saved',{k:v['last'] for k,v in st['grammar'].items()});assert len(st['grammar'])==5 and st['words']=={} and st['grammar']['g1b']['last']=='miss'
        f.locator('[data-act=home]').click();f.get_by_text('Grammar done for today').wait_for();f.get_by_text('Practise my weakest five').wait_for()
        assert f.locator('.chap').first.get_by_text('4/6 mastered, 5 started').count()==1
        # every drill in every chapter, characters on
        pg.evaluate("()=>{const s=JSON.parse(localStorage.getItem('say-it-first.v1'));s.hanzi=true;localStorage.setItem('say-it-first.v1',JSON.stringify(s))}");pg.reload();pg.wait_for_load_state('networkidle');f.locator('[data-act=mode-g]').click()
        bad=[];seen=0
        for ch in range(1,19):
            f.locator(f'[data-ch="{ch}"]').click()
            for k in range(6):
                for w in('ask','answer'):
                    r=pg.evaluate("()=>[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight]")
                    assert r[0]<=0,(ch,k,w,r)
                    if r[1]>0:bad.append((ch,k,w,r[1]))
                    if w=='ask':f.locator('[data-act=said]').click()
                hz=f.locator('.hz').inner_text();assert pg.evaluate("__said.at(-1)")==mp3(hz),hz
                seen+=1;f.locator('[data-act=got]').click()
            if ch in(7,16):pg.screenshot(path=shots/f'g-ch{ch}.png')
            f.locator('[data-act=home]').click()
        print(' drills played',seen,'needing scroll at 375x667:',bad);assert seen==108
        assert len(store(pg)['grammar'])==108
        f.locator('[data-act=mode-w]').click();f.get_by_text('Copy my progress').click();f.locator('#copied').wait_for()
    if part=='audio':
        b=p.chromium.launch(args=['--mute-audio','--autoplay-policy=no-user-gesture-required'])
        # 1. no audio folder reachable: straight to the device voice
        c=open_page(b,init=SYNTH);c.route('**/audio/**',lambda r:r.abort());pg=c.new_page();watch(pg,allow=('Failed to load resource',))
        pg.goto(U+'index.html');pg.wait_for_load_state('networkidle');pg.click('text=Start speaking');pg.click('[data-act=said]')
        assert pg.evaluate("__said.at(-1)")=='不客气@0.85';pg.click('[data-act=slow]');assert pg.evaluate("__said.at(-1)")=='不客气@0.5';print(' no manifest: device voice ok');c.close()
        # 2. manifest loads but a clip is missing: falls back after the error
        c=open_page(b,init=SYNTH);c.route('**/audio/*.mp3',lambda r:r.fulfill(status=404,body='x'));pg=c.new_page();watch(pg,allow=('Failed to load resource',))
        pg.goto(U+'index.html');pg.wait_for_load_state('networkidle');pg.click('text=Start speaking');pg.click('[data-act=said]')
        pg.wait_for_function("__said.at(-1)==='不客气@0.85'");print(' missing clip: device voice ok');c.close()
        # 3. real clips: the MP3 is fetched and decodes, and the device voice is not used
        c=open_page(b,init=SYNTH);pg=c.new_page();watch(pg);got=[]
        pg.on('response',lambda r:got.append((r.url.split('/')[-1],r.status)) if r.url.endswith('.mp3') else None)
        pg.goto(U+'index.html');pg.wait_for_load_state('networkidle');pg.click('text=Start speaking');pg.click('[data-act=said]');pg.wait_for_timeout(1500)
        assert (CLIPS['不客气']['n'],200) in got and pg.evaluate('__said.length')==0,(got,pg.evaluate('__said'))
        dur=pg.evaluate("async f=>{const b=await (await fetch('audio/'+f)).arrayBuffer();return (await new OfflineAudioContext(1,1,24000).decodeAudioData(b)).duration}",CLIPS['不客气']['s'])
        print(' real clip played, slow clip decodes to',round(dur,2),'s');assert dur>0.5;c.close()
        # 4. the single offline file: no fetch, device voice
        c=open_page(b,init=SYNTH);pg=c.new_page();watch(pg);pg.goto((root/'dist/say-it-first.html').as_uri());pg.click('text=Start speaking');pg.click('[data-act=said]')
        assert pg.evaluate("__said.at(-1)")=='不客气@0.85';print(' offline file: device voice ok');c.close()
    if part=='cards':
        b=p.chromium.launch(args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--mute-audio'])
        c=open_page(b);pg=c.new_page();watch(pg)
        # every card, answers with characters on
        pg.goto(U+'index.html');pg.wait_for_load_state('networkidle');pg.evaluate("()=>{const t=dayNumber(),w={};DECK.forEach(c=>w[c.id]={step:0,due:t+3,first:t-1,seen:1,missed:1,last:'miss'});localStorage.setItem('say-it-first.v1',JSON.stringify({words:w,days:[t-1],hanzi:true}))}")
        bad=[];n=pg.evaluate('DECK.length');seen=0
        for i in range(0,n,5):
            pg.evaluate("i=>{const s=JSON.parse(localStorage.getItem('say-it-first.v1'));DECK.forEach((c,k)=>s.words[c.id].missed=(k>=i&&k<i+5)?9:1);localStorage.setItem('say-it-first.v1',JSON.stringify(s))}",i);pg.reload();pg.wait_for_load_state('networkidle');pg.click('[data-act=extra]')
            for k in range(5):
                for w in('ask','answer'):
                    r=pg.evaluate("()=>[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight]")
                    assert r[0]<=0,(i+k,w,r)
                    if r[1]>0:bad.append((i+k,w,r[1]))
                    if w=='ask':pg.click('[data-act=said]')
                hz=pg.locator('.hz').inner_text();assert pg.evaluate("__said.at(-1)")==mp3(hz),hz
                pg.click('[data-act=ex]');assert pg.evaluate("__said.at(-1)").startswith('mp3:')
                if (i+k) in(9,25,55,160,299):pg.screenshot(path=shots/f'card{i+k}.png')
                seen+=1;pg.click('[data-act=got]')
        print(' cards played',seen,'needing scroll at 375x667:',bad);assert seen==300
    if part=='edge':
        b=p.chromium.launch(args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--mute-audio'])
        # microphone refused, and saving refused
        c=b.new_context(viewport={'width':1280,'height':800},service_workers='block');c.add_init_script(STUB+"navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('x','NotAllowedError')};Storage.prototype.setItem=()=>{throw Error('full')}")
        pg=c.new_page();watch(pg);pg.goto(U+'index.html');pg.click('text=Start speaking');pg.click('text=Record myself');pg.get_by_text('microphone is blocked').wait_for();pg.screenshot(path=shots/'7-desktop.png');pg.click('[data-act=said]');pg.click('[data-act=got]');pg.click('text=Stop');pg.get_by_text('not saving progress').wait_for();c.close();b.close()
        w=p.webkit.launch();c=w.new_context(**p.devices['iPhone 13'],service_workers='block');c.add_init_script(STUB);pg=c.new_page();watch(pg);pg.goto(U+'index.html');f=pg;f.get_by_text('Start speaking').click();f.locator('[data-act=said]').click();pg.screenshot(path=shots/'8-iphone.png');f.locator('[data-act=got]').click();f.locator('[data-act=leave]').click()
        f.locator('[data-act=mode-g]').click();f.get_by_text('Start grammar round').click();f.locator('[data-act=said]').click();pg.screenshot(path=shots/'9-iphone-grammar.png');f.locator('[data-act=got]').click();w.close()
print('errors',errs);assert not errs;print('PASS',part)
