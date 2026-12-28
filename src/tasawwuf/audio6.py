# wordless male humming/choir, synthesised: no samples, no hits/whooshes
import numpy as np,wave,sys
sr=48000;D=46.2;N=int(D*sr);t=np.arange(N)/sr;rng=np.random.default_rng(6)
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
B=[0,8.2,12.6,21.0,26.2,30.6,34.6,41.2,46.2]
# D-based Hijaz (D Eb F# G A Bb C) ; chords low→high, tension follows the script
C=[[38,50,57,62],[39,51,58,63],[43,50,58,62],[38,54,57,62],[36,51,55,60],[39,51,58,63],[43,50,55,58],[38,50,57,62]]
V=[.9,.95,.95,1.05,.9,1.05,.95,1]
L=np.zeros(N);Rr=np.zeros(N)
from multiprocessing import Pool
def job(vd):
        v,d=vd
        pts=[(B[i]-(.25 if i else 0),B[i+1]-.05,C[i][min(v,len(C[i])-1)]+(d-1)*.09,V[i]*(1 if v<len(C[i]) else 0)) for i in range(8)]
        return voice(pts,'m','o' if v<2 else 'a',v*10+d,.004+.001*d,4.4+.3*d)*[.62,.5,.3,.2][v]
# solo inshad-like line, unhurried, breaths between phrases
S=[(1.0,2.7,62),(2.7,3.4,66),(3.4,4.9,67),(4.9,7.5,66),(8.8,10.0,63),(10.0,10.6,65),(10.6,12.2,63),(13.2,14.6,62),(14.6,15.2,63),(15.2,16.6,67),
 (17.3,18.5,65),(18.5,19.1,63),(19.1,20.5,62),(21.5,22.8,66),(22.8,23.4,67),(23.4,25.6,69),(26.9,28.0,67),(28.0,30.1,63),(31.1,32.3,65),(32.3,34.1,63),
 (35.2,36.5,62),(36.5,37.1,63),(37.1,38.4,67),(38.4,40.6,65),(41.7,42.7,66),(42.7,43.3,63),(43.3,45.6,62)]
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
w=wave.open('music6.wav','wb');w.setparams((2,2,sr,N,'NONE',''));w.writeframes((o.T*32767).astype('<i2').tobytes());w.close()
