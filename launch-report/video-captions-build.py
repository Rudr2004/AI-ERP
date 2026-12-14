# Builds WebVTT captions and HTML transcripts from the speech-recognition output (proofread corrections below).
# Input: segment JSON produced by Whisper (base.en). Output: assets/captions/*.vtt
import json,re,sys,os
SRC=sys.argv[1]  # folder holding intro.json and walkthrough.json
OUT=os.path.join(os.path.dirname(__file__),'..','assets','captions')
os.makedirs(OUT,exist_ok=True)
FIX=[(r'\bSolo ?Lab\b|\bSalu Lab\b','SoluLab'),(r'SoluLab construction, ERP,','SoluLab Construction ERP'),(r'\bdur(h)?ams?\b|\bDur(h)?ams?\b|\bdurams?\b|\bDurams?\b|\bduram\b|\bDuram\b','dirham'),
     (r'B\.O\.Q\.','BOQ'),(r'\bpoor\b','pour'),(r'\bsteal\b','steel'),(r'\bUnbuild\b','Unbilled'),(r'\bunbuilt\b','unbilled'),(r'\blabor\b','labour'),
     (r'Four work is ready','Formwork is ready'),(r'\$1\.7 million','1.7 million'),(r'ERP Next Foundation','ERPNext foundation'),(r'\bIPC8\b','IPC-8'),
     (r'level 8','Level 8'),(r'SOC2','SOC 2'),(r'Twelve tons','Twelve tonnes'),(r'in one platform, so contractors see where money is at risk\.','in one platform, so contractors see where money is at risk,'),
     (r'What could delay the next milestone, and which payments need attention\?','what could delay the next milestone and which payments need attention.'),
     (r'20 million dirham tower','20 million dirham tower'),(r'(\d) million dirhams? of','\\1 million dirhams of'),(r'dirhams? cash','dirham cash'),(r'Durhams of profit','dirhams of profit'),(r'^warns that','It warns that'),(r'(\d) dirham (a day|of exposure)',r'\1 dirhams \2'),(r'links to its source,$','links to its source.'),(r'Command Center, three numbers','Command Center. Three numbers')]
def clean(t):
    t=t.strip()
    for a,b in FIX: t=re.sub(a,b,t)
    t=re.sub(r'\b(\d+(?:\.\d+)?) (million|thousand) dirham\b(?! (tower|contract|cash|pipeline|cash gap))',r'\1 \2 dirhams',t)
    return t
def ts(x):
    h=int(x//3600);m=int(x%3600//60);s=x%60
    return f'{h:02d}:{m:02d}:{s:06.3f}'
def wrap(text,width=42):
    words=text.split();lines=['']
    for w in words:
        if len(lines[-1])+len(w)+1>width and lines[-1]: lines.append(w)
        else: lines[-1]=(lines[-1]+' '+w).strip()
    return lines
def cues(segs):
    out=[]
    for s in segs:
        t=clean(s['text']); a,b=s['start'],s['end']
        lines=wrap(t)
        chunks=[lines[i:i+2] for i in range(0,len(lines),2)]
        total=sum(len(' '.join(c)) for c in chunks) or 1; cur=a
        for c in chunks:
            d=(b-a)*len(' '.join(c))/total
            out.append((cur,min(b,cur+d),'\n'.join(c))); cur+=d
    return out
for name in ['intro','walkthrough']:
    segs=json.load(open(os.path.join(SRC,name+'.json'),encoding='utf-8'))
    cs=cues(segs)
    with open(os.path.join(OUT,f'datum-{name}.en.vtt'),'w',encoding='utf-8',newline='\n') as f:
        f.write('WEBVTT\n\n')
        for i,(a,b,t) in enumerate(cs,1): f.write(f'{i}\n{ts(a)} --> {ts(b)}\n{t}\n\n')
    with open(os.path.join(OUT,f'datum-{name}.transcript.txt'),'w',encoding='utf-8',newline='\n') as f:
        f.write(' '.join(clean(s['text']) for s in segs))
    print(name,len(cs),'cues')
