# wordless male humming/choir, synthesised: no samples, no hits/whooshes
import numpy as np,wave,sys
sr=48000;D=57.8;N=int(D*sr);t=np.arange(N)/sr;rng=np.random.default_rng(4)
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
    for h in range(1,22):
        fh=f*h
        if fh.min()>4200: break
        out+=((1-mix)*env(fh,v0)+mix*env(fh,v1))/h**.55*np.sin(h*ph+r.random()*6)
    return out*a
# scene bounds
B=[0,5,12.9,22,28.4,35.6,40.2,48.8,57.8]
# D-based Hijaz (D Eb F# G A Bb C) ; chords low→high, tension follows the script
C=[[38,50,57,62],[38,50,57,66],[43,50,58,62],[39,51,55,58],[36,51,55,60],[39,51,58,63],[43,50,55,58],[38,50,57,62]]
V=[.8,1.05,1,.9,.95,.95,.9,1]
L=np.zeros(N);Rr=np.zeros(N)
from multiprocessing import Pool
def job(vd):
        v,d=vd
        pts=[(B[i]-(.25 if i else 0),B[i+1]-.05,C[i][min(v,len(C[i])-1)]+(d-1)*.09,V[i]*(1 if v<len(C[i]) else 0)) for i in range(8)]
        return voice(pts,'m','o' if v<2 else 'a',v*10+d,.004+.001*d,4.4+.3*d)*[.62,.5,.3,.2][v]
# solo inshad-like line, unhurried, breaths between phrases
S=[(1.0,2.6,62),(2.6,3.2,63),(3.2,4.9,62),(5.6,7.4,66),(7.4,8.2,67),(8.2,10.0,69),(10.0,10.7,72),(10.7,12.6,74),
 (13.6,15.0,70),(15.0,15.8,69),(15.8,17.6,67),(18.0,18.9,66),(18.9,19.6,67),(19.6,21.7,69),
 (22.8,24.4,67),(24.4,25.2,65),(25.2,27.8,63),(29.0,30.6,60),(30.6,31.4,62),(31.4,33.0,63),(33.0,35.0,60),
 (36.0,37.6,63),(37.6,39.6,62),(41.0,42.6,67),(42.6,43.4,66),(43.4,45.0,63),(45.4,48.2,62),
 (49.4,51.0,62),(51.0,51.8,63),(51.8,53.4,66),(53.4,54.0,63),(54.0,57.0,62)]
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
w=wave.open('music2.wav','wb');w.setparams((2,2,sr,N,'NONE',''));w.writeframes((o.T*32767).astype('<i2').tobytes());w.close()
