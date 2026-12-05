const K=1,VT=1,VDD=5;
const id=(vgs,vds)=>vgs<=VT?0:(vds<vgs-VT?K*(2*(vgs-VT)*vds-vds*vds):K*(vgs-VT)**2);
let out='vin vout i\n';
for(let i=0;i<=500;i++){const vin=i*0.01;let lo=0,hi=VDD;
 for(let k=0;k<80;k++){const vo=(lo+hi)/2;const d=id(vin,vo)-id(VDD-vin,VDD-vo);if(d>0)hi=vo;else lo=vo;}
 const vo=(lo+hi)/2;out+=`${vin.toFixed(2)} ${vo.toFixed(4)} ${id(vin,vo).toFixed(5)}\n`;}
require('fs').writeFileSync('cmos.dat',out);
