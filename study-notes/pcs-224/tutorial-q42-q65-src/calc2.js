const e=1.602e-19,e0=8.85e-14,f=(x,n=4)=>x.toPrecision(n);
const mats={Si:{ni:1.5e10,es:11.7,Eg:1.12},Ge:{ni:2.4e13,es:16.0,Eg:0.66},GaAs:{ni:1.8e6,es:13.1,Eg:1.42}};
for(const [m,p] of Object.entries(mats)) for(const T of [300,200]){
  const vt=0.0259*T/300; const ni=p.ni*(T/300)**1.5*Math.exp(-p.Eg/2*(1/vt-1/0.0259));
  const phi=vt*Math.log(1e16/ni); const x=Math.sqrt(4*p.es*e0*phi/(e*1e16));
  console.log(m,T,'vt',f(vt),'ni',f(ni,3),'phi',f(phi),'xdT um',f(x*1e4),'Q',f(e*1e16*x));
}
const es=11.7*e0;
for(const N of [1e14,2e14,3e14,3.3e14,4e14,5e14]){const phi=0.0259*Math.log(N/1.5e10);console.log('Q58',N,f(phi),f(Math.sqrt(4*es*e*N*phi)));}
