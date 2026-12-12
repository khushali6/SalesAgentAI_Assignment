import re, subprocess, json, sys

def speech(path, ch, noise="-36dB", d=0.35):
    out = subprocess.run(["ffmpeg","-hide_banner","-nostats","-i",path,"-af",f"pan=mono|c0=c{ch},silencedetect=n={noise}:d={d}","-f","null","-"],capture_output=True,text=True).stderr
    total = float(re.search(r"Duration: (\d+):(\d+):([\d.]+)", out).group(0).split()[1].split(":")[0])*3600
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", out); total = int(m[1])*3600+int(m[2])*60+float(m[3])
    starts=[float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    ends=[float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    # speech = complement of silences
    sil=[]; 
    for i,s in enumerate(starts):
        e = ends[i] if i < len(ends) else total
        sil.append((s,e))
    segs=[]; t=0.0
    for s,e in sil:
        if s-t>0.15: segs.append((t,s))
        t=e
    if total-t>0.15: segs.append((t,total))
    # merge gaps < 0.9s
    merged=[]
    for a,b in segs:
        if merged and a-merged[-1][1]<0.9: merged[-1]=(merged[-1][0],b)
        else: merged.append((a,b))
    return [(round(a,2),round(b,2)) for a,b in merged if b-a>0.4]

for name,path in [("hi","../calls/2026-12-11T18-20-57_hi_12a72bf3.mp3"),("en","../calls/2026-12-11T18-24-29_en_b4a44912.mp3")]:
    print("=====",name)
    rows=[]
    for ch,who in [(1,"AGENT"),(0,"CALLER")]:
        for a,b in speech(path,ch): rows.append((a,b,who))
    for a,b,w in sorted(rows): print(f"{a:7.2f} - {b:7.2f}  {w}")
