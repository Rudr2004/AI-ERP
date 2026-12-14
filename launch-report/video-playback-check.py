# Playback check for the two site videos: plays, advances, captions load, poster loads. Usage: python video-playback-check.py http://127.0.0.1:8731/
import sys
from playwright.sync_api import sync_playwright
B=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8731/'
CASES=[('index.html','#hp-avatar-video'),('product-demo.html','#pd-erp-video')]
JS='''async (sel)=>{const v=document.querySelector(sel);v.muted=true;
 const poster=await new Promise(r=>{const i=new Image();i.onload=()=>r(i.naturalWidth>0);i.onerror=()=>r(false);i.src=v.poster});
 const tr=v.querySelector('track');if(tr){tr.track.mode='hidden'}
 let err=null;try{await v.play()}catch(e){err=e.name+': '+e.message}
 await new Promise(r=>setTimeout(r,3500));
 const t=v.currentTime;v.pause();
 const cues=tr&&tr.track.cues?tr.track.cues.length:0;
 return {playError:err,advanced:t>1,time:+t.toFixed(1),duration:+(v.duration||0).toFixed(1),size:v.videoWidth+'x'+v.videoHeight,captionCues:cues,poster:poster,playsinline:v.hasAttribute('playsinline'),controls:v.controls};}'''
with sync_playwright() as p:
    runs=[('Edge desktop',lambda:p.chromium.launch(channel='msedge'),{'viewport':{'width':1366,'height':900}}),
          ('Edge mobile (390px, touch)',lambda:p.chromium.launch(channel='msedge'),{'viewport':{'width':390,'height':844},'is_mobile':True,'has_touch':True}),
          ('WebKit mobile (Safari engine)',lambda:p.webkit.launch(),{'viewport':{'width':390,'height':844},'is_mobile':True,'has_touch':True})]
    for name,launch,opts in runs:
        try: b=launch()
        except Exception as e: print(name,'could not launch:',str(e)[:80]); continue
        pg=b.new_context(**opts).new_page()
        for page,sel in CASES:
            pg.goto(B+page); pg.wait_for_timeout(300)
            pg.locator(sel).scroll_into_view_if_needed()
            print(f'{name:30} {page:18}',pg.evaluate(JS,sel))
        b.close()
