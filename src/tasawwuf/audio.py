# wordless male humming/choir, synthesised: no samples, no hits/whooshes
import numpy as np,wave,sys
sr=48000;D=67.1;N=int(D*sr);t=np.arange(N)/sr;rng=np.random.default_rng(4)
F={'m':[(250,1,90),(1100,.05,200),(2300,.02,300)],'o':[(430,1,110),(820,.45,130),(2500,.05,250)],'a':[(620,1,130),(1080,.6,150),(2500,.12,250)]}
def env(f,v): return sum(a*np.exp(-.5*((f-c)/b)**2) for c,a,b in F[v])+.25*np.exp(-f/260)
def voice(pts,v0,v1,seed,vib=.006,vr=4.9):
    # pts: (start,end,midi,amp) legato line; portamento between notes
    r=np.random.default_rng(seed);m=np.zeros(N);a=np.zeros(N);last=pts[0][2]
    for s,e,n,g in pts:
        i,j=int(s*sr),min(N,int(e*sr))
        if i>=N: continue
        m[i:]=n;a[i:j]=g
    def sm(x,s):
        k=int(s*sr);w=np.hanning(k);w/=w.sum();L=len(x)+2*k;p=np.pad(x,k,mode='edge');n=1<<int(np.ceil(np.log2(len(p)+k)))
        return np.fft.irfft(np.fft.rfft(p,n)*np.fft.rfft(w,n),n)[k+k//2:k+k//2+N]
    m=sm(m,.22);a=sm(a,.7)
    drift=np.interp(t,np.arange(0,D+1,.7),r.normal(0,.05,len(np.arange(0,D+1,.7))))
    f=440*2**((m+drift-69)/12)*(1+vib*np.sin(2*np.pi*vr*t+r.random()*6+.6*np.sin(.7*t)))
    ph=2*np.pi*np.cumsum(f)/sr;mix=.5+.5*np.sin(2*np.pi*t/11+seed);out=np.zeros(N)
    for h in range(1,26):
        fh=f*h
        if fh.min()>4200: break
        out+=((1-mix)*env(fh,v0)+mix*env(fh,v1))/h**.55*np.sin(h*ph+r.random()*6)
    return out*a
# scene bounds
B=[0,6.8,11.4,16,20.9,26.1,32.7,38.3,50.4,56.6,59.9,67.1]
# D-based Hijaz (D Eb F# G A Bb C) ; chords low→high, tension follows the script
C=[[38,50,57],[38,50,57,62],[43,50,58,62],[38,50,57,66],[39,51,58,63],[43,50,58,62],[41,53,57,60],[43,50,55,58],[39,51,55,58],[38,50,57,62],[38,50,57,66]]
V=[.75,.9,.9,1,.9,.8,.95,.95,1,.9,1.1]
L=np.zeros(N);Rr=np.zeros(N)
from multiprocessing import Pool
def job(vd):
        v,d=vd
        pts=[(B[i]-(.25 if i else 0),B[i+1]-.05,C[i][min(v,len(C[i])-1)]+(d-1)*.09,V[i]*(1 if v<len(C[i]) else 0)) for i in range(11)]
        return voice(pts,'m','o' if v<2 else 'a',v*10+d,.004+.001*d,4.4+.3*d)*[.62,.5,.3,.2][v]
# solo inshad-like line, unhurried, breaths between phrases
S=[(1.2,3.0,62),(3.0,3.7,63),(3.7,5.8,62), (7.4,8.6,62),(8.6,9.2,66),(9.2,10.9,67),
 (12.0,13.2,69),(13.2,13.9,67),(13.9,15.4,66),(16.6,17.8,66),(17.8,18.4,67),(18.4,20.2,69),
 (21.6,23.0,70),(23.0,23.8,69),(23.8,25.4,67),(26.8,28.4,67),(28.4,30.0,66),(30.4,32.2,62),
 (33.2,34.6,65),(34.6,35.4,67),(35.4,37.8,69),(39.2,41.0,70),(41.0,42.2,69),(42.8,45.2,67),(45.8,47.4,66),(47.4,49.8,63),
 (51.2,52.6,63),(52.6,54.0,67),(54.0,56.0,66),(56.8,59.6,69),(60.2,61.6,74),(61.6,62.3,72),(62.3,63.2,70),(63.2,66.2,69)]
def solo_job(_): return voice([(a,b-.02,n,1) for a,b,n in S],'o','a',77,.010,5.1)*.85
with Pool(4) as P:
    sj=P.map_async(solo_job,[0]);jobs=[(v,d) for v in range(4) for d in range(3)]
    for (v,d),x in zip(jobs,P.map(job,jobs,1)):
        p=.5+(d-1)*.33;L+=x*np.cos(p*np.pi/2);Rr+=x*np.sin(p*np.pi/2)
    solo=sj.get()[0]
br=rng.normal(0,1,N)
L+=solo*.72;Rr+=solo*.7
def fft_f(x,fn):
    k=1<<int(np.ceil(np.log2(len(x))));X=np.fft.rfft(x,k);return np.fft.irfft(X*fn(np.fft.rfftfreq(k,1/sr)),k)[:len(x)]
n=int(4.6*sr);tt=np.arange(n)/sr;nn=1<<int(np.ceil(np.log2(N+n)))
def rev(x,s):
    ir=np.random.default_rng(s).normal(0,1,n)*np.exp(-tt*1.9)*np.minimum(1,tt/.03);ir=fft_f(ir,lambda f:1/(1+(f/2300)**2)*(f/(f+160)));ir/=np.sqrt((ir**2).sum())
    return np.fft.irfft(np.fft.rfft(x,nn)*np.fft.rfft(ir,nn),nn)[:N]
o=np.stack([L*.62+rev(L,1)*.42,Rr*.62+rev(Rr,2)*.42])
o=np.stack([fft_f(x,lambda f:(f/(f+45))/(1+(f/5200)**4)) for x in o])
o*=np.clip(t/1.5,0,1)*np.clip((D-t)/2.6,0,1)**1.3;o=np.tanh(o/np.abs(o).max()*1.3)*.75
w=wave.open('music.wav','wb');w.setparams((2,2,sr,N,'NONE',''));w.writeframes((o.T*32767).astype('<i2').tobytes());w.close()
