# Réécoute chaque phrase de 4 mots et plus (et un dixième des plus courtes) et note ce qu'une reconnaissance vocale entend.
import json,sys,random
from concurrent.futures import ThreadPoolExecutor
from faster_whisper import WhisperModel
import soundfile as sf
import numpy as np
n=sys.argv[1]; L=json.load(open(f"lots/{n}.json")); random.seed(1)
m=WhisperModel("base.en",device="cpu",compute_type="int8",cpu_threads=1,num_workers=4)
def f(x):
    b,hz=sf.read("sons/"+x["sortie"],dtype="float32"); k=hz//16000; a=b[:len(b)//k*k].reshape(-1,k).mean(1); r=dict(s=x["sortie"],v=x["voix"],t=x["texte"],d=round(len(a)/16000,2),rms=float(np.sqrt((a**2).mean())))
    w=len(x["texte"].split())
    if w>=4 or random.random()<.1:
        seg,_=m.transcribe(a,beam_size=1,language="en",condition_on_previous_text=False,without_timestamps=True); r["e"]=" ".join(s.text.strip() for s in seg)
    return r
with ThreadPoolExecutor(4) as p: R=list(p.map(f,L))
json.dump(R,open(f"ecoute-{n}.json","w"),ensure_ascii=False)
