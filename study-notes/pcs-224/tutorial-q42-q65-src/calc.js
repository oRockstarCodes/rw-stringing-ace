const e=1.602e-19,e0=8.85e-14,k=8.617e-5;
const Vt=0.0259, eox=3.9*e0;
const Cox=t=>eox/(t*1e-8);
const f=(x,n=4)=>x.toPrecision(n);
console.log('Cox350',f(Cox(350)),'Cox425',f(Cox(425)),'Cox450',f(Cox(450)),'Cox400',f(Cox(400)),'Cox200',f(Cox(200)),'Cox300',f(Cox(300)));
// Q46
let Kn=2e-4/16; console.log('Q46 Kn',Kn,'c',Kn*1.44,'d',Kn*(2*2.2-1));
// Q47
let Kp=15/(2*1.5)*300*Cox(350); console.log('Q47 Kp',f(Kp),'b',f(Kp*1.44),'d',f(Kp*(2*1.2*0.8-0.64)));
// Q49
Kn=30/(2*2)*450*Cox(350); console.log('Q49 Kn',f(Kn),'sqrtKn',f(Math.sqrt(Kn)));
for(let v=1;v<=5;v++)console.log(' VGS',v,'Vsat',(v-0.8).toFixed(1),'Isat mA',f(Kn*(v-0.8)**2*1e3),'sqrt',f(Math.sqrt(Kn)*(v-0.8)),'lin(VDS=.1) uA',f(1e6*Kn*(2*(v-0.8)*0.1-0.01)));
console.log(' Q50 Kp sat currents mA', [1,2,3,4,5].map(v=>v>0.8?f(Kp*(v-0.8)**2*1e3):0).join(' '),'lin',[1,2,3,4,5].map(v=>f(1e6*Kp*(2*(v-0.8)*0.1-0.01))).join(' '));
// Q52
let s=0.0118; let K=s*s; console.log('Q52 Kn',f(K),'mu',f(2*K/(10*Cox(425))));
// Q57
const mats={Si:{ni:1.5e10,es:11.7,Eg:1.12},Ge:{ni:2.4e13,es:16.0,Eg:0.66},GaAs:{ni:1.8e6,es:13.1,Eg:1.42}};
for(const [m,p] of Object.entries(mats)) for(const T of [300,200]){
  const vt=k*T; const ni=p.ni*(T/300)**1.5*Math.exp(-p.Eg/2*(1/vt-1/(k*300)));
  const phi=vt*Math.log(1e16/ni); const es=p.es*e0; const x=Math.sqrt(4*es*phi/(e*1e16));
  console.log('Q57',m,T,'ni',f(ni,3),'phi',f(phi),'xdT um',f(x*1e4),'Q',f(e*1e16*x));
}
// Q58
const es=11.7*e0; let lo=1e13,hi=1e18;
for(let i=0;i<200;i++){const N=Math.sqrt(lo*hi);const phi=Vt*Math.log(N/1.5e10);const Q=Math.sqrt(4*es*e*N*phi);if(Q>7.5e-9)hi=N;else lo=N;}
{const N=lo,phi=Vt*Math.log(N/1.5e10);console.log('Q58 Nd',f(N),'phi',f(phi),'2phi',f(2*phi),'xdT',f(Math.sqrt(4*es*phi/(e*N))*1e4));}
const pf=N=>Vt*Math.log(N/1.5e10);
// Q59
{const p=pf(6e15);console.log('Q59 phifp',f(p),'Al',f(3.20-(3.25+0.56+p)),'n+',f(-(0.56+p)),'p+',f(0.56-p));}
// Q60
console.log('Q60 Al phifn',0.26,'Nd',f(1.5e10*Math.exp(0.26/Vt)),'n+ Nd',f(1.5e10*Math.exp(0.21/Vt)));
// Q61
{const p=pf(1e15),ms=-(0.56-p);console.log('Q61 phifn',f(p),'phims',f(ms));for(const t of [400,200])for(const q of [1e10,1e11])console.log(' t',t,'Q',q,'VFB',f(ms-q*e/Cox(t)));}
// Q62
{const p=pf(2e16),ms=3.20-(3.25+0.56+p);const Qss=(ms-(-1.0))*Cox(450)/e;console.log('Q62 phifp',f(p),'phims',f(ms),'Qss e/cm2',f(Qss));}
// Q63/64
function Q(N,t){const p=pf(N);const x=Math.sqrt(4*es*p/(e*N));const QSD=e*N*x;return{p,x,QSD,C:Cox(t)};}
{const r=Q(2e15,450);const ms={Al:3.20-(3.25+0.56+r.p),'n+':-(0.56+r.p),'p+':0.56-r.p};
console.log('Q63 phifp',f(r.p),'xdT um',f(r.x*1e4),'QSD',f(r.QSD),'QSD/Cox',f(r.QSD/r.C),'Qss/Cox',f(5e10*e/r.C));
for(const [g,m] of Object.entries(ms)){const VFB=m-5e10*e/r.C;console.log(' ',g,'phims',f(m),'VFB',f(VFB),'VT',f(VFB+r.QSD/r.C+2*r.p));}}
{const r=Q(2e15,450);const ms={Al:3.20-(3.25+0.56-r.p),'n+':-(0.56-r.p),'p+':0.56+r.p};
for(const [g,m] of Object.entries(ms)){const VFB=m-5e10*e/r.C;console.log('Q64',g,'phims',f(m),'VFB',f(VFB),'VT',f(VFB-r.QSD/r.C-2*r.p));}}
// Q65
{const r=Q(1e16,300);const ms=-0.2-0.56-r.p;console.log('Q65 phifp',f(r.p),'phims',f(ms),'xdT',f(r.x*1e4),'QSD',f(r.QSD),'Cox',f(r.C),'VT',f(ms+r.QSD/r.C+2*r.p));}
