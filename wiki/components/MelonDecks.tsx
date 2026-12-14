import { QuartzComponent, QuartzComponentConstructor } from "../types"

// Copied into quartz/components/custom/ at build time by scripts/build-wiki.sh.
// Step-by-step slides and circuit diagrams for COE 328, Chapters 3 and 6 to 8. A note asks for one with
//
//   <div class="melon-logic melon-deck" data-deck="master-slave">fallback text</div>
//
// The deck names are the DECKS keys below. Styles are in wiki/custom.scss (.melon-deck).
// The script is a String.raw template, so it must not contain backticks or dollar-brace.

const MelonDecks: QuartzComponent = () => null

MelonDecks.afterDOMLoaded = String.raw`
(() => {
  const DECKS = {}

  DECKS["mux-function"] = {
    label: "Step-by-step slides turning the function with minterms 0, 3, 5, 6 into an 8-to-1 and then a 4-to-1 multiplexer.",
    html: [
      "<div data-id=\"v\" style=\"min-height:330px\"></div>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:48px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var Y=[1,0,0,1,0,1,1,0],D=['C′','C','C','C′'],AB=['00','01','10','11'],s=0;
var caps=['1. The truth table. Y is 1 on rows 0, 3, 5 and 6.',
'2. Easy way (8-to-1 MUX): A, B, C are the selects, so each row picks its own data input. Just wire D to that row’s Y.',
'3. Smaller way (4-to-1 MUX): only A and B are selects. Rows with the same AB form a pair, and only C differs inside a pair.',
'4. In each pair, compare the two Y values with C. Y = 1, 0 is the opposite of C. Y = 0, 1 matches C.',
'5. The finished circuit: one 4-to-1 MUX and one inverter for C′.'];
function cell(t,h){return '<td style="padding:4px 14px;text-align:center;'+(h?'background:var(--bg-accent);color:var(--text-accent);font-weight:500;':'')+'">'+t+'</td>';}
function table(){
var h='<table style="border-collapse:collapse;font-size:14px;margin:auto"><tr>'+cell('Row')+cell('A')+cell('B')+cell('C')+cell('Y');
if(s==1)h+=cell('Wire');if(s>=2)h+=cell('Pair AB');if(s==3)h+=cell('Data input');h+='</tr>';
for(var i=0;i<8;i++){
var p=i>>1,line=(s>=2&&i%2==0)?'border-top:2px solid var(--border-stronger)':'border-top:0.5px solid var(--border)';
h+='<tr style="'+line+'">'+cell(i)+cell(i>>2&1,s==2)+cell(i>>1&1,s==2)+cell(i&1,s==3)+cell(Y[i],s==3||(s<2&&Y[i]));
if(s==1)h+=cell('D'+i+' = '+Y[i],Y[i]);
if(s>=2&&i%2==0)h+='<td rowspan="2" style="padding:4px 14px;text-align:center">'+AB[p]+'</td>';
if(s==3&&i%2==0)h+='<td rowspan="2" style="padding:4px 14px;text-align:center;font-weight:500">D'+p+' = '+D[p]+'</td>';
h+='</tr>';}
return h+'</table>';}
function mux(){
var h='<svg width="100%" viewBox="0 0 640 300"><path d="M260 30 L380 70 V210 L260 250 Z" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/>';
function t(x,y,v,a){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'start')+'" style="fill:var(--text-primary);font-size:14px">'+v+'</text>';}
function l(d){return '<path d="'+d+'" fill="none" style="stroke:var(--text-secondary);stroke-width:1.5"/>';}
for(var i=0;i<4;i++){var y=70+i*45;h+=l('M180 '+y+' H260')+t(170,y+5,D[i],'end')+t(270,y+5,'D'+i);}
h+=l('M380 140 H450')+t(460,145,'Y')+l('M300 237 V270')+l('M340 223 V270')+t(300,288,'A (S1)','middle')+t(350,288,'B (S0)','middle');
return h+'</svg>';}
function draw(){
$('v').innerHTML=s<4?table():mux();
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<4){s++;draw();}};
draw();
})();
    },
  }

  DECKS["shannon"] = {
    label: "Step-by-step slides splitting f = AB + AC + BC around A into a 2-to-1 multiplexer.",
    html: [
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 270\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:48px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var s=0,caps=['1. Start with the function. Pick one variable to split around. Here it is A.',
'2. Pretend A = 0. Any term containing A dies (AB and AC become 0). Only BC is left. That is D0.',
'3. Pretend A = 1. A disappears from its terms: AB becomes B, AC becomes C. So B + C + BC, and BC is already covered by B + C. That is D1.',
'4. Glue the halves back together. A′ switches on the first half, A switches on the second.',
'5. That equation is exactly a 2-to-1 MUX: A selects, D0 and D1 are the two halves.'];
var hi='var(--text-accent)',tx='var(--text-primary)';
function t(x,y,v,c,sz,a){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" style="fill:'+(c||tx)+';font-size:'+(sz||16)+'px">'+v+'</text>';}
function box(x,y,w,title,val,on){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="64" rx="8" style="fill:'+(on?'var(--bg-accent)':'var(--surface-2)')+';stroke:var(--border-stronger)"/>'+t(x+w/2,y+24,title,on?hi:'var(--text-secondary)',13)+t(x+w/2,y+48,val,on?hi:tx,17);}
function l(d){return '<path d="'+d+'" fill="none" style="stroke:var(--border-stronger);stroke-width:1.5"/>';}
function draw(){
var h='';
if(s<4){
h+=t(320,34,'f = AB + AC + BC',tx,20);
if(s>=1)h+=l('M300 46 L180 86')+box(60,88,240,'set A = 0:  0·B + 0·C + BC','D0 = BC',s==1);
if(s>=2)h+=l('M340 46 L460 86')+box(340,88,240,'set A = 1:  B + C + BC','D1 = B + C',s==2);
if(s>=3)h+=l('M180 152 L320 196')+l('M460 152 L320 196')+box(140,198,360,'put them back','f = A′(BC) + A(B + C)',true);
}else{
h+='<path d="M290 50 L370 85 V185 L290 220 Z" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/>';
h+=l('M180 105 H290')+l('M180 165 H290')+l('M370 135 H450')+l('M330 202 V240');
h+=t(170,110,'BC',hi,17,'end')+t(170,170,'B + C',hi,17,'end')+t(305,110,'0',tx,14)+t(305,170,'1',tx,14)+t(465,140,'f',tx,18,'start')+t(330,260,'A (select)',tx,14);
}
$('g').innerHTML=h;
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<4){s++;draw();}};
draw();
})();
    },
  }

  DECKS["memory-loop"] = {
    label: "Step-by-step slides showing two inverters in a feedback loop holding a bit in either of two stable states.",
    html: [
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 230\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:48px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var s=0,caps=['1. Two inverters (NOT gates). The output of each one feeds the input of the other.',
'2. Suppose point A is 1. The top inverter flips it, so point B is 0.',
'3. B goes back through the bottom inverter, which flips 0 into 1. That is exactly what A already was, so nothing changes. The loop holds A = 1.',
'4. It works the other way too: A = 0 makes B = 1, which keeps A = 0. Two stable states, so one stored bit.',
'5. The catch: there is no input wire. You cannot choose what it stores. The next concept fixes that.'];
function draw(){
var A=s==0||s==4?null:(s==3?0:1),B=(s>=2&&A!==null)?1-A:null;
if(s==1)B=0;
function col(v){return v===1?'var(--text-accent)':'var(--border-stronger)';}
function p(d,v){return '<path d="'+d+'" fill="none" style="stroke:'+col(v)+';stroke-width:'+(v===1?3:1.5)+'"/>';}
function t(x,y,x2){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:var(--text-primary);font-size:15px">'+x2+'</text>';}
function inv(x,y,dir){return '<path d="M'+x+' '+(y-24)+' L'+x+' '+(y+24)+' L'+(x+dir*44)+' '+y+' Z" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/><circle cx="'+(x+dir*49)+'" cy="'+y+'" r="5" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/>';}
var h=p('M170 60 H298',A)+p('M352 60 H470 V170 H342',B)+p('M288 170 H170 V60',A);
h+=inv(298,60,1)+inv(342,170,-1);
h+=t(170,44,'A = '+(A===null?'?':A))+t(470,44,'B = '+(B===null?'?':B));
$('g').innerHTML=h;
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<4){s++;draw();}};
draw();
})();
    },
  }

  DECKS["sr-nor"] = {
    label: "Interactive S-R latch made of two cross-coupled NOR gates; toggle S and R and watch Q hold its value.",
    html: [
      "<div style=\"display:flex;gap:8px;margin-bottom:8px\"><button data-id=\"bs\"></button><button data-id=\"br\"></button></div>",
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 260\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;margin:4px 0\" aria-live=\"polite\"></p>",
      "<p data-id=\"h\" style=\"font-size:13px;color:var(--text-secondary);margin:0\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var S=0,R=0,Q=0,N=1,hist=['start: Q=0'];
var on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)';
function p(d,v){return '<path d="'+d+'" fill="none" style="stroke:'+(v?on:off)+';stroke-width:'+(v?3:1.5)+'"/>';}
function t(x,y,s,c){return '<text x="'+x+'" y="'+y+'" style="fill:'+(c||tx)+';font-size:15px">'+s+'</text>';}
function nor(y){return '<path d="M260 '+(y-28)+' Q290 '+y+' 260 '+(y+28)+' Q325 '+(y+28)+' 355 '+y+' Q325 '+(y-28)+' 260 '+(y-28)+' Z" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/><circle cx="361" cy="'+y+'" r="6" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/>'+t(285,y+5,'NOR');}
function settle(){for(var i=0;i<6;i++){Q=(R||N)?0:1;N=(S||Q)?0:1;}}
function draw(){
$('bs').textContent='S = '+S;
$('br').textContent='R = '+R;
var h=p('M80 55 H271',R)+p('M80 205 H271',S)+p('M367 70 H520',Q)+p('M367 190 H520',N);
h+=p('M430 70 V110 L220 160 V175 H271',Q)+p('M460 190 V150 L220 100 V85 H271',N);
h+=nor(70)+nor(190);
h+=t(30,60,'R = '+R,R?on:tx)+t(30,210,'S = '+S,S?on:tx)+t(530,75,'Q = '+Q,Q?on:tx)+t(530,195,'Q′ = '+N,N?on:tx);
$('g').innerHTML=h;
var m=S&&R?'Invalid: both gates have a 1 input, so Q and Q′ are both 0.':S?'Set: S = 1 forces Q′ to 0, so Q becomes 1.':R?'Reset: R = 1 forces Q to 0.':'Hold: S = R = 0, the loop keeps Q = '+Q+'.';
$('c').textContent=m;
$('h').textContent=hist.slice(-5).join('  →  ');
}
function step(){settle();hist.push('SR='+S+R+': Q='+Q);draw();}
$('bs').onclick=function(){S^=1;step();};
$('br').onclick=function(){R^=1;step();};
draw();
})();
    },
  }

  DECKS["sr-wiring"] = {
    label: "Step-by-step wiring of an S-R latch from two NOR gates, then adding two AND gates with an enable input.",
    html: [
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 290\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:48px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var s=0,caps=['1. Place two NOR gates. Each has two inputs and one output.',
'2. Bring in the control inputs: R goes to one input of the top gate, S to one input of the bottom gate.',
'3. Take the outputs out. The top gate gives Q, the bottom gate gives Q′. Each gate still has one empty input.',
'4. Tap a wire off Q and run it to the empty input of the bottom gate.',
'5. Tap a wire off Q′ and run it to the empty input of the top gate. The loop is closed: this is the complete S-R latch.',
'6. Gated version: put an AND gate in front of each input. S and R reach the latch only when EN = 1.'];
var tx='var(--text-primary)',hi='var(--text-accent)',base='var(--text-secondary)';
function p(d,n){return '<path d="'+d+'" fill="none" style="stroke:'+(s==n?hi:base)+';stroke-width:'+(s==n?3:1.5)+'"/>';}
function t(x,y,v,c){return '<text x="'+x+'" y="'+y+'" style="fill:'+(c||tx)+';font-size:15px">'+v+'</text>';}
function dot(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="4" style="fill:'+base+'"/>';}
function nor(y){return '<path d="M320 '+(y-28)+' Q350 '+y+' 320 '+(y+28)+' Q385 '+(y+28)+' 415 '+y+' Q385 '+(y-28)+' 320 '+(y-28)+' Z" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/><circle cx="421" cy="'+y+'" r="6" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/>'+t(343,y+5,'NOR');}
function and(y){return '<path d="M140 '+(y-24)+' H162 A24 24 0 0 1 162 '+(y+24)+' H140 Z" style="fill:var(--bg-accent);stroke:'+hi+';stroke-width:2"/>'+t(145,y+5,'AND',hi);}
function draw(){
var h='',g=s>=5;
if(s>=1){
if(g){h+=p('M186 60 H331',5)+p('M186 230 H331',5)+p('M60 48 H140',5)+p('M60 242 H140',5)+p('M60 145 H110 V72 H140',5)+p('M110 145 V218 H140',5)+dot(110,145)+t(30,53,'R')+t(30,247,'S')+t(20,150,'EN',hi);}
else{h+=p('M60 60 H331',1)+p('M60 230 H331',1)+t(30,65,'R')+t(30,235,'S');}}
if(s>=2)h+=p('M427 75 H580',2)+p('M427 215 H580',2)+t(590,80,'Q')+t(590,220,'Q′');
if(s>=3)h+=p('M490 75 V120 L270 175 V200 H331',3)+dot(490,75);
if(s>=4)h+=p('M530 215 V170 L250 115 V90 H331',4)+dot(530,215);
h+=nor(75)+nor(215);
if(g)h+=and(60)+and(230);
$('g').innerHTML=h;
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<5){s++;draw();}};
draw();
})();
    },
  }

  DECKS["sr-74hc02"] = {
    label: "S-R latch wired on a 74HC02",
    html: [
      "<svg width=\"100%\" viewBox=\"0 0 640 270\" role=\"img\"><title>S-R latch wired on a 74HC02</title><desc>Two NOR gates labeled with chip pin numbers, with buttons on R and S and LEDs on Q and Q prime.</desc>",
      "<g style=\"fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5\">",
      "<path d=\"M270 42 Q300 70 270 98 Q335 98 365 70 Q335 42 270 42 Z\"/><path d=\"M270 172 Q300 200 270 228 Q335 228 365 200 Q335 172 270 172 Z\"/><circle cx=\"371\" cy=\"70\" r=\"6\"/><circle cx=\"371\" cy=\"200\" r=\"6\"/></g>",
      "<g fill=\"none\" style=\"stroke:var(--text-secondary);stroke-width:1.5\"><path d=\"M150 55 H281\"/><path d=\"M150 215 H281\"/><path d=\"M377 70 H470\"/><path d=\"M377 200 H470\"/><path d=\"M420 70 V112 L230 158 V185 H281\"/><path d=\"M440 200 V160 L210 112 V85 H281\"/></g>",
      "<g style=\"fill:var(--text-secondary)\"><circle cx=\"420\" cy=\"70\" r=\"4\"/><circle cx=\"440\" cy=\"200\" r=\"4\"/></g>",
      "<g style=\"fill:var(--text-primary);font-size:14px\">",
      "<text x=\"20\" y=\"52\">R button (to 5 V)</text><text x=\"20\" y=\"72\">+ 10 kΩ to GND</text><text x=\"20\" y=\"220\">S button (to 5 V)</text><text x=\"20\" y=\"240\">+ 10 kΩ to GND</text>",
      "<text x=\"480\" y=\"66\">Q: 330 Ω + LED</text><text x=\"480\" y=\"86\">to GND</text><text x=\"480\" y=\"196\">Q′: 330 Ω + LED</text><text x=\"480\" y=\"216\">to GND</text></g>",
      "<g style=\"fill:var(--text-accent);font-size:14px;font-weight:500\">",
      "<text x=\"248\" y=\"49\">2</text><text x=\"248\" y=\"79\">3</text><text x=\"384\" y=\"62\">1</text><text x=\"248\" y=\"209\">5</text><text x=\"248\" y=\"179\">6</text><text x=\"384\" y=\"192\">4</text></g>",
      "<text x=\"270\" y=\"260\" style=\"fill:var(--text-secondary);font-size:13px\">Pin 14 to 5 V, pin 7 to GND</text></svg>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
    },
  }

  DECKS["d-latch-gates"] = {
    label: "Interactive gate-level gated D latch with an inverter, two AND gates and two cross-coupled NOR gates.",
    html: [
      "<div style=\"display:flex;gap:8px;margin-bottom:8px\"><button data-id=\"be\"></button><button data-id=\"bd\"></button></div>",
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 300\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;margin:4px 0\" aria-live=\"polite\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var E=1,D=1,Q=1;
var on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)';
function p(d,v){return '<path d="'+d+'" fill="none" style="stroke:'+(v?on:off)+';stroke-width:'+(v?3:1.5)+'"/>';}
function t(x,y,s,c){return '<text x="'+x+'" y="'+y+'" style="fill:'+(c||tx)+';font-size:14px">'+s+'</text>';}
function dot(x,y,v){return '<circle cx="'+x+'" cy="'+y+'" r="4" style="fill:'+(v?on:off)+'"/>';}
function and(y){return '<path d="M200 '+(y-24)+' H222 A24 24 0 0 1 222 '+(y+24)+' H200 Z" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/>'+t(205,y+5,'AND');}
function nor(y){return '<path d="M370 '+(y-28)+' Q400 '+y+' 370 '+(y+28)+' Q435 '+(y+28)+' 465 '+y+' Q435 '+(y-28)+' 370 '+(y-28)+' Z" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/><circle cx="471" cy="'+y+'" r="6" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/>'+t(393,y+5,'NOR');}
function draw(){
if(E)Q=D;
var R=E&&!D?1:0,S=E&&D?1:0,N=1-Q,nd=1-D;
$('be').textContent='EN = '+E;
$('bd').textContent='D = '+D;
var h='';
h+=p('M50 250 H200',D)+p('M80 250 V58 H110',D)+dot(80,250,D);
h+=p('M150 58 H200',nd);
h+='<path d="M110 40 L110 76 L140 58 Z" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/><circle cx="145" cy="58" r="5" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/>';
h+=p('M50 150 H170 V82 H200',E)+p('M170 150 V226 H200',E)+dot(170,150,E);
h+=p('M246 70 H381',R)+p('M246 238 H381',S);
h+=p('M477 80 H570',Q)+p('M477 230 H570',N);
h+=p('M520 80 V122 L320 185 V208 H381',Q)+dot(520,80,Q);
h+=p('M545 230 V185 L300 122 V92 H381',N)+dot(545,230,N);
h+=and(70)+and(238)+nor(80)+nor(230);
h+=t(20,155,'EN',E?on:tx)+t(20,255,'D',D?on:tx)+t(252,62,'R = '+R,R?on:tx)+t(252,260,'S = '+S,S?on:tx)+t(578,85,'Q = '+Q,Q?on:tx)+t(578,235,'Q′ = '+N,N?on:tx);
$('g').innerHTML=h;
$('c').textContent=E?'EN = 1: the door is open, so Q copies D (= '+D+').':'EN = 0: both ANDs output 0, so R = S = 0 and the latch holds Q = '+Q+'.';
}
$('be').onclick=function(){E^=1;draw();};
$('bd').onclick=function(){D^=1;draw();};
draw();
})();
    },
  }

  DECKS["latch-vs-flipflop"] = {
    label: "Clickable timing diagram comparing a gated D latch with a positive edge-triggered D flip-flop on the same CLK and D.",
    html: [
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 300\" style=\"cursor:pointer\"></svg>",
      "<p style=\"font-size:14px;margin:6px 0 0;color:var(--text-secondary)\">Click any part of the D waveform to flip that piece.</p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var D=[0,1,1,0,1,0,0,1,0,1,1,0,0],g=$('g'),X=90,W=22,N=24;
function clk(h){return Math.floor(h/2)%2;}
function t(x,y,s,c){return '<text x="'+x+'" y="'+y+'" style="fill:'+(c||'var(--text-primary)')+';font-size:14px">'+s+'</text>';}
function wave(a,y,c){var d='';for(var h=0;h<N;h++){var v=y+(a[h]?0:32),x=X+h*W;d+=(h?' L':'M')+x+' '+v+' H'+(x+W);}return '<path d="'+d+'" fill="none" style="stroke:'+c+';stroke-width:2.5"/>';}
function draw(){
var C=[],Dh=[],L=[],F=[],l=0,f=0,h,s='';
for(h=0;h<N;h++){C[h]=clk(h);Dh[h]=D[Math.floor((h+1)/2)];if(C[h])l=Dh[h];if(h&&C[h]&&!C[h-1])f=Dh[h];L[h]=l;F[h]=f;}
for(h=1;h<N;h++)if(C[h]&&!C[h-1]){var x=X+h*W;s+='<path d="M'+x+' 8 V290" style="stroke:var(--text-accent);stroke-width:1;stroke-dasharray:4 4"/>'+t(x+3,16,'↑ edge','var(--text-accent)');}
s+=wave(C,28,'var(--text-secondary)')+wave(Dh,98,'var(--text-primary)')+wave(L,178,'var(--text-secondary)')+wave(F,248,'var(--text-accent)');
s+=t(16,50,'CLK')+t(16,120,'D')+t(16,200,'Q latch')+t(16,270,'Q flip-flop','var(--text-accent)');
for(var k=0;k<13;k++){var a=Math.max(0,2*k-1),b=Math.min(N,2*k+1);s+='<rect data-k="'+k+'" x="'+(X+a*W)+'" y="90" width="'+((b-a)*W)+'" height="50" fill="transparent"/>';}
g.innerHTML=s;}
g.addEventListener('click',function(e){var k=e.target.getAttribute('data-k');if(k===null)return;D[+k]^=1;draw();});
draw();
})();
    },
  }

  DECKS["master-slave"] = {
    label: "Step-by-step slides of a master-slave D flip-flop: two latches that are never open at the same time.",
    html: [
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 230\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:66px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var s=0,st=[[1,0,0,0],[1,1,1,0],[1,0,0,0],[1,1,1,0],[0,1,1,1],[0,0,1,1]],
caps=['1. CLK = 1, D = 0. The master is open and the slave is closed.',
'2. D becomes 1. It gets into the master (Qm = 1), but stops at the closed slave. Q stays 0.',
'3. D drops to 0 while CLK is still 1. Qm follows it. Q does not move.',
'4. D goes back to 1. Again only Qm changes.',
'5. CLK falls to 0. The master slams shut holding 1, and the slave opens and passes it on: Q = 1.',
'6. D changes to 0 while CLK = 0. The master is closed, so nothing gets in. Q stays 1.'];
var on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)';
function p(d,v){return '<path d="'+d+'" fill="none" style="stroke:'+(v?on:off)+';stroke-width:'+(v?3:1.5)+'"/>';}
function t(x,y,v,c,a){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" style="fill:'+(c||tx)+';font-size:14px">'+v+'</text>';}
function box(x,name,open){return '<rect x="'+x+'" y="45" width="140" height="90" rx="8" style="fill:'+(open?'var(--bg-accent)':'var(--surface-2)')+';stroke:'+(open?on:off)+';stroke-width:'+(open?2:1)+'"/>'+t(x+70,80,name,open?on:tx)+t(x+70,105,open?'open':'closed',open?on:'var(--text-secondary)');}
function draw(){
var C=st[s][0],D=st[s][1],Qm=st[s][2],Q=st[s][3];
var h=p('M70 75 H150',D)+p('M290 75 H390',Qm)+p('M530 75 H590',Q);
h+=p('M220 135 V185 H70',C)+p('M220 185 H320',C)+p('M360 185 H460 V135',1-C);
h+='<path d="M320 170 L320 200 L348 185 Z" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/><circle cx="354" cy="185" r="5" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/>';
h+=box(150,'Master latch',C)+box(390,'Slave latch',1-C);
h+=t(35,80,'D = '+D,D?on:tx)+t(340,65,'Qm = '+Qm,Qm?on:tx)+t(590,65,'Q = '+Q,Q?on:tx)+t(35,190,'CLK = '+C,C?on:tx)+t(334,220,'NOT');
$('g').innerHTML=h;
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<5){s++;draw();}};
draw();
})();
    },
  }

  DECKS["positive-edge"] = {
    label: "Positive edge-triggered D flip-flop",
    html: [
      "<svg width=\"100%\" viewBox=\"0 0 640 400\" role=\"img\"><title>Positive edge-triggered D flip-flop</title><desc>Master-slave construction with the NOT gate on the master enable, followed by the schematic symbols for positive and negative edge flip-flops.</desc>",
      "<g style=\"fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5\">",
      "<rect x=\"150\" y=\"30\" width=\"140\" height=\"90\" rx=\"8\"/><rect x=\"390\" y=\"30\" width=\"140\" height=\"90\" rx=\"8\"/>",
      "<path d=\"M205 152 L235 152 L220 130 Z\"/><circle cx=\"220\" cy=\"125\" r=\"5\"/></g>",
      "<g fill=\"none\" style=\"stroke:var(--text-secondary);stroke-width:1.5\"><path d=\"M70 60 H150\"/><path d=\"M290 60 H390\"/><path d=\"M530 60 H590\"/><path d=\"M70 170 H460 V120\"/><path d=\"M220 170 V152\"/></g>",
      "<circle cx=\"220\" cy=\"170\" r=\"4\" style=\"fill:var(--text-secondary)\"/>",
      "<g style=\"fill:var(--text-primary);font-size:14px\" text-anchor=\"middle\"><text x=\"220\" y=\"70\">Master latch</text><text x=\"220\" y=\"95\">open: CLK = 0</text><text x=\"460\" y=\"70\">Slave latch</text><text x=\"460\" y=\"95\">open: CLK = 1</text><text x=\"50\" y=\"65\">D</text><text x=\"340\" y=\"50\">Qm</text><text x=\"610\" y=\"65\">Q</text><text x=\"45\" y=\"175\">CLK</text></g>",
      "<text x=\"262\" y=\"148\" text-anchor=\"middle\" style=\"fill:var(--text-accent);font-size:14px\">NOT</text>",
      "<path d=\"M30 205 H610\" style=\"stroke:var(--border);stroke-width:1\"/>",
      "<g style=\"fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5\"><rect x=\"140\" y=\"230\" width=\"100\" height=\"120\"/><rect x=\"420\" y=\"230\" width=\"100\" height=\"120\"/><circle cx=\"413\" cy=\"320\" r=\"7\"/></g>",
      "<g fill=\"none\" style=\"stroke:var(--text-secondary);stroke-width:1.5\"><path d=\"M100 255 H140\"/><path d=\"M100 320 H140\"/><path d=\"M240 255 H280\"/><path d=\"M240 320 H280\"/><path d=\"M380 255 H420\"/><path d=\"M380 320 H406\"/><path d=\"M520 255 H560\"/><path d=\"M520 320 H560\"/></g>",
      "<g fill=\"none\" style=\"stroke:var(--text-accent);stroke-width:2\"><path d=\"M140 309 L156 320 L140 331\"/><path d=\"M420 309 L436 320 L420 331\"/></g>",
      "<g style=\"fill:var(--text-primary);font-size:14px\"><text x=\"164\" y=\"260\">D</text><text x=\"212\" y=\"260\">Q</text><text x=\"212\" y=\"325\">Q′</text><text x=\"444\" y=\"260\">D</text><text x=\"492\" y=\"260\">Q</text><text x=\"492\" y=\"325\">Q′</text></g>",
      "<g style=\"fill:var(--text-secondary);font-size:13px\" text-anchor=\"middle\"><text x=\"190\" y=\"380\">positive edge (rising)</text><text x=\"470\" y=\"380\">negative edge (falling)</text></g></svg>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
    },
  }

  DECKS["jk-gates"] = {
    label: "Interactive circuit of a J-K flip-flop built from a D flip-flop, two AND gates, a NOT gate and an OR gate with feedback.",
    html: [
      "<div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\"><button data-id=\"j\"></button><button data-id=\"k\"></button><button data-id=\"t\">Clock edge ↑</button></div>",
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 290\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;margin:4px 0\" aria-live=\"polite\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var J=1,K=1,Q=0;
var on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)';
function p(d,v){return '<path d="'+d+'" fill="none" style="stroke:'+(v?on:off)+';stroke-width:'+(v?3:1.5)+'"/>';}
function t(x,y,s,c){return '<text x="'+x+'" y="'+y+'" style="fill:'+(c||tx)+';font-size:14px">'+s+'</text>';}
function dot(x,y,v){return '<circle cx="'+x+'" cy="'+y+'" r="4" style="fill:'+(v?on:off)+'"/>';}
var st='style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"';
function and(y){return '<path d="M200 '+(y-22)+' H220 A22 22 0 0 1 220 '+(y+22)+' H200 Z" '+st+'/>'+t(204,y+5,'AND');}
function draw(){
var N=1-Q,nk=1-K,a=J&&N?1:0,b=nk&&Q?1:0,D=a|b;
$('j').textContent='J = '+J;$('k').textContent='K = '+K;
var h='';
h+=p('M40 48 H200',J)+p('M40 168 H90',K)+p('M125 168 H200',nk);
h+=p('M580 175 V270 H155 V72 H200',N)+p('M560 120 V245 H175 V192 H200',Q);
h+=p('M242 60 H290 V108 H332',a)+p('M242 180 H290 V132 H332',b)+p('M372 120 H440',D);
h+=p('M410 200 V175 H440',0)+p('M520 120 H600',Q)+p('M520 175 H600',N);
h+=dot(560,120,Q)+dot(580,175,N);
h+='<path d="M90 152 L90 184 L115 168 Z" '+st+'/><circle cx="120" cy="168" r="5" '+st+'/>';
h+=and(60)+and(180);
h+='<path d="M320 96 Q345 120 320 144 Q365 144 385 120 Q365 96 320 96 Z" '+st+'/>'+t(340,125,'OR');
h+='<rect x="440" y="95" width="80" height="105" rx="4" '+st+'/><path d="M440 164 L456 175 L440 186" fill="none" style="stroke:var(--text-accent);stroke-width:2"/>';
h+=t(448,125,'D')+t(498,125,'Q')+t(496,180,'Q′');
h+=t(12,53,'J',J?on:tx)+t(12,173,'K',K?on:tx)+t(378,112,'D = '+D,D?on:tx)+t(605,125,'Q = '+Q,Q?on:tx)+t(605,180,'Q′='+N,N?on:tx)+t(388,215,'CLK');
$('g').innerHTML=h;
$('c').textContent='Right now D = '+D+', so at the next clock edge Q becomes '+D+(D===Q?' (no change).':' (it flips).');
}
$('j').onclick=function(){J^=1;draw();};
$('k').onclick=function(){K^=1;draw();};
$('t').onclick=function(){Q=(J&&!Q)||(!K&&Q)?1:0;draw();};
draw();
})();
    },
  }

  DECKS["t-timing"] = {
    label: "Clickable timing diagram of a positive edge-triggered T flip-flop over six clock edges.",
    html: [
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 220\" style=\"cursor:pointer\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;margin:6px 0 0;color:var(--text-secondary)\" aria-live=\"polite\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var T=[1,1,1,1,1,1],g=$('g'),X=70,W=90;
function t(x,y,s,c){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+(c||'var(--text-primary)')+';font-size:14px">'+s+'</text>';}
function line(d,c){return '<path d="'+d+'" fill="none" style="stroke:'+c+';stroke-width:2.5"/>';}
function draw(){
var q=0,h='',clk='M'+X+' 60',qd='M'+X+' 195';
for(var i=0;i<6;i++){
var x=X+i*W,e=x+W/2,old=q;if(T[i])q^=1;
clk+=' H'+e+' V30 H'+(x+W)+' V60';
qd+=' H'+e+' V'+(q?165:195)+' H'+(x+W);
h+='<path d="M'+e+' 20 V205" style="stroke:var(--border-stronger);stroke-width:1;stroke-dasharray:4 4"/>';
h+='<rect data-i="'+i+'" x="'+(e-30)+'" y="92" width="60" height="30" rx="6" style="fill:'+(T[i]?'var(--bg-accent)':'var(--surface-2)')+';stroke:var(--border-stronger)"/>';
h+='<g style="pointer-events:none">'+t(e,112,'T = '+T[i],T[i]?'var(--text-accent)':null)+'</g>';
h+=t(e+22,155,q,'var(--text-accent)')+t(e,215,'edge '+(i+1),'var(--text-secondary)');
}
h+=line(clk,'var(--text-secondary)')+line(qd,'var(--text-accent)')+t(30,50,'CLK')+t(30,112,'T')+t(30,185,'Q','var(--text-accent)');
g.innerHTML=h;
$('c').textContent=T.every(function(v){return v;})?'T is 1 at every edge: Q is a square wave taking twice as long per cycle as CLK.':'Q flips only at edges where T = 1. Click a T box to change it.';
}
g.addEventListener('click',function(e){var i=e.target.getAttribute('data-i');if(i===null)return;T[+i]^=1;draw();});
draw();
})();
    },
  }

  DECKS["t-gates"] = {
    label: "Interactive T flip-flop circuit: an XOR of T and Q drives the D input of a D flip-flop.",
    html: [
      "<div style=\"display:flex;gap:8px;margin-bottom:8px\"><button data-id=\"bt\"></button><button data-id=\"bc\">Clock edge ↑</button></div>",
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 240\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;margin:4px 0\" aria-live=\"polite\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var T=1,Q=0;
var on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)';
var st='style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"';
function p(d,v){return '<path d="'+d+'" fill="none" style="stroke:'+(v?on:off)+';stroke-width:'+(v?3:1.5)+'"/>';}
function t(x,y,s,c){return '<text x="'+x+'" y="'+y+'" style="fill:'+(c||tx)+';font-size:14px">'+s+'</text>';}
function draw(){
var D=T^Q;
$('bt').textContent='T = '+T;
var h=p('M70 60 H209',T)+p('M510 75 V205 H150 V100 H209',Q)+p('M260 80 H380',D)+p('M340 185 V140 H380',0)+p('M460 75 H560',Q)+p('M460 140 H540',1-Q);
h+='<circle cx="510" cy="75" r="4" style="fill:'+(Q?on:off)+'"/>';
h+='<path d="M200 45 Q225 80 200 115 Q245 115 270 80 Q245 45 200 45 Z" '+st+'/><path d="M188 45 Q213 80 188 115" fill="none" style="stroke:var(--border-stronger);stroke-width:1.5"/>'+t(215,85,'XOR');
h+='<rect x="380" y="50" width="80" height="115" rx="4" '+st+'/><path d="M380 129 L396 140 L380 151" fill="none" style="stroke:var(--text-accent);stroke-width:2"/>';
h+=t(390,85,'D')+t(438,80,'Q')+t(435,145,'Q′')+t(30,65,'T',T?on:tx)+t(290,72,'D = '+D,D?on:tx)+t(565,80,'Q = '+Q,Q?on:tx)+t(545,145,'Q′ = '+(1-Q))+t(316,190,'CLK');
$('g').innerHTML=h;
$('c').textContent=T?'T = 1: D = Q′ = '+D+', so the next edge flips Q.':'T = 0: D = Q = '+D+', so the next edge stores the same value again.';
}
$('bt').onclick=function(){T^=1;draw();};
$('bc').onclick=function(){Q^=T;draw();};
draw();
})();
    },
  }

  DECKS["parallel-register"] = {
    label: "Interactive 4-bit parallel register: each D flip-flop has its own input and all load on one shared clock edge.",
    html: [
      "<div data-id=\"ctl\" style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\"></div>",
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 210\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;margin:4px 0\" aria-live=\"polite\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var D=[1,0,1,1],Q=[0,0,0,0],on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)',ctl=$('ctl');
var names=['D3','D2','D1','D0'];
var btns=D.map(function(_,i){var b=document.createElement('button');b.onclick=function(){D[i]^=1;draw();};ctl.appendChild(b);return b;});
var ck=document.createElement('button');ck.textContent='Clock edge ↑';ck.onclick=function(){Q=D.slice();draw();};ctl.appendChild(ck);
function l(d,v){return '<path d="'+d+'" fill="none" style="stroke:'+(v?on:off)+';stroke-width:'+(v?3:1.5)+'"/>';}
function t(x,y,s,c,z){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+(c||tx)+';font-size:'+(z||14)+'px">'+s+'</text>';}
function draw(){
var h=l('M60 190 H530',0)+t(36,195,'CLK');
for(var k=0;k<4;k++){
btns[k].textContent=names[k]+' = '+D[k];
var x=80+k*140;
h+=l('M'+(x+45)+' 22 V55',D[k])+t(x+45,16,names[k]+' = '+D[k],D[k]?on:tx);
h+='<rect x="'+x+'" y="55" width="90" height="90" rx="4" style="fill:'+(Q[k]?'var(--bg-accent)':'var(--surface-2)')+';stroke:var(--border-stronger);stroke-width:1.5"/>';
h+=t(x+45,72,'D')+t(x+45,108,Q[k],Q[k]?on:tx,22)+t(x+45,128,'Q');
h+=l('M'+(x+70)+' 145 V170',Q[k])+t(x+70,184,names[k].replace('D','Q')+' = '+Q[k],Q[k]?on:tx);
h+=l('M'+(x+18)+' 190 V145',0)+'<path d="M'+(x+9)+' 145 L'+(x+18)+' 132 L'+(x+27)+' 145" fill="none" style="stroke:var(--text-accent);stroke-width:1.5"/>';}
$('g').innerHTML=h;
$('c').textContent=D.join('')===Q.join('')?'Stored word = '+Q.join('')+', matching the inputs.':'Inputs are '+D.join('')+' but the register still holds '+Q.join('')+'. Press the clock edge to load.';
}
draw();
})();
    },
  }

  DECKS["ripple-glitch"] = {
    label: "Step-by-step slides of a 3-bit ripple counter going from 011 to 100, passing through 010 and 000.",
    html: [
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 170\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:48px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var s=0,st=[[0,1,1,-1],[0,1,0,2],[0,0,0,1],[1,0,0,0]],
caps=['1. Stable at 011 (count 3). The clock is about to fall.',
'2. QA flips first, 1 to 0. For a moment the counter reads 010 (2). QB has only just seen QA fall.',
'3. QB reacts and flips 1 to 0. Now it reads 000 (0). QC has only just seen QB fall.',
'4. QC reacts and flips 0 to 1. Finally stable at 100 (count 4).'];
function draw(){
var v=st[s],h='',names=['QC','QB','QA'];
for(var k=0;k<3;k++){var x=140+k*130,hot=v[3]===k;
h+='<rect x="'+x+'" y="30" width="90" height="80" rx="8" style="fill:'+(hot?'var(--bg-accent)':'var(--surface-2)')+';stroke:'+(hot?'var(--text-accent)':'var(--border-stronger)')+';stroke-width:'+(hot?2:1)+'"/>';
h+='<text x="'+(x+45)+'" y="82" text-anchor="middle" style="fill:var(--text-primary);font-size:30px">'+v[k]+'</text><text x="'+(x+45)+'" y="20" text-anchor="middle" style="fill:var(--text-secondary);font-size:14px">'+names[k]+'</text>';
if(hot)h+='<text x="'+(x+45)+'" y="130" text-anchor="middle" style="fill:var(--text-accent);font-size:13px">just flipped</text>';}
var n=v[0]*4+v[1]*2+v[2];
h+='<text x="320" y="160" text-anchor="middle" style="fill:'+(s==1||s==2?'var(--text-danger)':'var(--text-primary)')+';font-size:16px">reads '+n+(s==1||s==2?' (wrong value)':'')+'</text>';
$('g').innerHTML=h;
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<3){s++;draw();}};
draw();
})();
    },
  }

  DECKS["cascade"] = {
    label: "Interactive 8-bit counter made of two 4-bit counters, with the lower counter's carry enabling the upper counter.",
    html: [
      "<div style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\"><button data-id=\"n\">Clock edge ↑</button><button data-id=\"j\">Jump to 13</button><button data-id=\"r\">Restart</button></div>",
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 210\"></svg>",
      "<p data-id=\"c\" style=\"font-size:15px;margin:4px 0\" aria-live=\"polite\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var v=13,on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)';
function l(d,a){return '<path d="'+d+'" fill="none" style="stroke:'+(a?on:off)+';stroke-width:'+(a?3:1.5)+'"/>';}
function t(x,y,s,c,z){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+(c||tx)+';font-size:'+(z||14)+'px">'+s+'</text>';}
function bin(n){return n.toString(2).padStart(4,'0');}
function box(x,name,val,en){return '<rect x="'+x+'" y="40" width="190" height="90" rx="8" style="fill:'+(en?'var(--bg-accent)':'var(--surface-2)')+';stroke:var(--border-stronger);stroke-width:1.5"/>'+t(x+95,62,name,'var(--text-secondary)')+t(x+95,100,bin(val),en?on:tx,28)+t(x+95,120,'Enable = '+en,en?on:'var(--text-secondary)');}
function draw(){
var lo=v&15,hi=v>>4&15,c=lo===15?1:0;
var h=box(60,'Upper 4 bits',hi,c)+box(390,'Lower 4 bits',lo,1);
h+=l('M390 85 H250',c)+t(320,75,'carry = '+c,c?on:tx)+l('M60 180 H520',0)+l('M155 180 V130',0)+l('M485 180 V130',0)+t(36,184,'CLK')+l('M620 85 H580',1)+t(600,75,'1');
$('g').innerHTML=h;
$('c').textContent='8-bit count = '+bin(hi)+' '+bin(lo)+' = '+v+(c?'. Carry is 1: both counters act on the next edge.':'. Only the lower counter moves on the next edge.');
}
$('n').onclick=function(){v=(v+1)%256;draw();};
$('j').onclick=function(){v=13;draw();};
$('r').onclick=function(){v=0;draw();};
draw();
})();
    },
  }

  DECKS["parallel-load"] = {
    label: "Interactive 4-bit counter with parallel load: a MUX chooses between counting logic and external data for the flip-flops.",
    html: [
      "<div data-id=\"ctl\" style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\"></div>",
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 250\"></svg>",
      "<p data-id=\"c\" style=\"font-size:15px;margin:4px 0\" aria-live=\"polite\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var Load=1,D=[1,0,0,1],q=0,on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)',ctl=$('ctl');
function mk(f){var b=document.createElement('button');b.onclick=function(){f();draw();};ctl.appendChild(b);return b;}
var bl=mk(function(){Load^=1;});
var bd=D.map(function(_,i){return mk(function(){D[i]^=1;});});
mk(function(){q=Load?D[0]*8+D[1]*4+D[2]*2+D[3]:(q+1)%16;}).textContent='Clock edge ↑';
function l(d,a){return '<path d="'+d+'" fill="none" style="stroke:'+(a?on:off)+';stroke-width:'+(a?3:1.5)+'"/>';}
function t(x,y,s,c,z){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+(c||tx)+';font-size:'+(z||14)+'px">'+s+'</text>';}
function bin(n){return n.toString(2).padStart(4,'0');}
function box(x,y,w,h,a){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:'+(a?'var(--bg-accent)':'var(--surface-2)')+';stroke:var(--border-stronger);stroke-width:1.5"/>';}
function draw(){
bl.textContent='Load = '+Load;
bd.forEach(function(b,i){b.textContent='D'+(3-i)+' = '+D[i];});
var d=D.join(''),next=bin((q+1)%16),chosen=Load?d:next;
var h=box(30,20,180,60,!Load)+t(120,45,'count logic: Q + 1')+t(120,68,next,!Load?on:tx,18);
h+=box(30,130,180,60,Load)+t(120,155,'data inputs D3..D0')+t(120,178,d,Load?on:tx,18);
h+=l('M210 50 H260 V80 H290',!Load)+l('M210 160 H260 V130 H290',Load);
h+='<path d="M290 60 L360 80 V130 L290 150 Z" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/>'+t(322,110,'MUX')+t(304,83,'0',tx,12)+t(304,135,'1',tx,12);
h+=l('M325 200 V140',Load)+t(325,218,'Load = '+Load,Load?on:tx);
h+=l('M360 105 H430',1)+box(430,75,120,70,0)+t(490,95,'4 D flip-flops')+t(490,128,bin(q),on,22);
h+=l('M550 110 H600 V235 H15 V50 H30',0)+t(600,100,'Q');
$('g').innerHTML=h;
$('c').textContent='Q = '+bin(q)+' ('+q+'). Next edge will '+(Load?'load '+chosen:'count to '+chosen)+'.';
}
draw();
})();
    },
  }

  DECKS["bcd-counter"] = {
    label: "Interactive BCD counter: an AND gate on Q3 and Q0 detects 9 and makes the counter load zero on the next clock edge.",
    html: [
      "<div style=\"display:flex;gap:8px;margin-bottom:8px\"><button data-id=\"n\">Clock edge ↑</button><button data-id=\"r\">Restart</button></div>",
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 230\"></svg>",
      "<p data-id=\"c\" style=\"font-size:15px;margin:4px 0\" aria-live=\"polite\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var q=7,on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)';
function l(d,a){return '<path d="'+d+'" fill="none" style="stroke:'+(a?on:off)+';stroke-width:'+(a?3:1.5)+'"/>';}
function t(x,y,s,c,z){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+(c||tx)+';font-size:'+(z||14)+'px">'+s+'</text>';}
var st='style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"';
function draw(){
var b=[q>>3&1,q>>2&1,q>>1&1,q&1],nine=b[0]&b[3];
var h='<rect x="170" y="80" width="260" height="80" rx="8" '+st+'/>'+t(300,70,'4-bit counter with parallel load','var(--text-secondary)');
for(var i=0;i<4;i++){var x=205+i*63;h+=t(x,100,'Q'+(3-i),'var(--text-secondary)',12)+t(x,135,b[i],b[i]?on:tx,26);}
h+=l('M70 120 H170',nine)+t(70,110,'Load = '+nine,nine?on:tx)+t(70,142,'data = 0000','var(--text-secondary)',13);
h+=l('M205 160 V195 H470',b[0])+l('M394 160 V180 H470',b[3]);
h+='<path d="M470 168 H495 A20 20 0 0 1 495 208 H470 Z" style="fill:'+(nine?'var(--bg-accent)':'var(--surface-2)')+';stroke:var(--border-stronger);stroke-width:1.5"/>'+t(490,193,'AND');
h+=l('M515 188 H590 V25 H30 V120 H70',nine)+t(560,180,'= '+nine,nine?on:tx);
$('g').innerHTML=h;
$('c').textContent='Digit = '+q+(nine?'. Q3 and Q0 are both 1, so the next edge loads 0000.':'. The next edge counts to '+(q+1)+'.');
}
$('n').onclick=function(){q=q===9?0:q+1;draw();};
$('r').onclick=function(){q=0;draw();};
draw();
})();
    },
  }

  DECKS["state-table"] = {
    label: "Step-by-step slides turning the detector's state diagram into a state table and then a binary state-assigned table.",
    html: [
      "<div data-id=\"v\" style=\"min-height:220px\"></div>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:48px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var s=0,caps=['1. One row per state. The row for A records where A’s two arrows go.',
'2. Add the rows for B and C the same way. This is the state table: the diagram written out.',
'3. Flip-flops can only hold 0s and 1s, so give each state a code. Three states need two bits, y2 y1.',
'4. Replace every letter with its code. This is the state-assigned table.',
'5. Two bits give four codes, and 11 is never used. Mark its row d (don’t care).'];
var rows=[['A','A','B','0'],['B','A','C','0'],['C','A','C','1']],code={A:'00',B:'01',C:'10'};
function td(v,hi){return '<td style="padding:6px 16px;text-align:center;border-top:0.5px solid var(--border);'+(hi?'background:var(--bg-accent);color:var(--text-accent);font-weight:500':'')+'">'+v+'</td>';}
function draw(){
var h='<table style="border-collapse:collapse;font-size:15px;margin:auto"><tr>'+td(s>=3?'y2 y1':'Present')+td(s>=3?'w = 0: Y2 Y1':'Next, w = 0')+td(s>=3?'w = 1: Y2 Y1':'Next, w = 1')+td('z')+'</tr>';
rows.forEach(function(r,i){
if(s==0&&i>0)return;
var f=function(x){return s>=3?code[x]:x;};
var p=s==2?r[0]+' = '+code[r[0]]:s>=3?code[r[0]]+' ('+r[0]+')':r[0];
h+='<tr>'+td(p,s==2)+td(f(r[1]),s==3)+td(f(r[2]),s==3)+td(r[3])+'</tr>';});
if(s==4)h+='<tr>'+td('11 (unused)',1)+td('dd',1)+td('dd',1)+td('d',1)+'</tr>';
$('v').innerHTML=h+'</table>';
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<4){s++;draw();}};
draw();
})();
    },
  }

  DECKS["detector-kmaps"] = {
    label: "Step-by-step slides deriving the detector logic with K-maps for Y1, Y2 and z, ending with the circuit.",
    html: [
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 290\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:48px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var s=0,caps=['1. Map for Y1: copy the right-hand bit of every next state. Y1 is 1 in one cell only (from 00 with w = 1).',
'2. That 1 has no neighbour that is 1 or d, so the term needs all three variables: Y1 = w·y1′·y2′.',
'3. Map for Y2: copy the left-hand bit. Two groups of two, each borrowing the d cell: Y2 = w·y1 + w·y2.',
'4. Map for z. The 1 and the d’s fill the whole right half, where y2 = 1: z = y2.',
'5. The finished circuit: two D flip-flops, with D1 = Y1 and D2 = Y2.'];
var tx='var(--text-primary)',hi='var(--text-accent)',dim='var(--text-secondary)';
function t(x,y,v,c,z){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+(c||tx)+';font-size:'+(z||15)+'px">'+v+'</text>';}
function box(x,y,w,h){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="14" style="fill:none;stroke:'+hi+';stroke-width:3"/>';}
function map(name,v,groups){
var h=t(320,30,'K-map for '+name,tx,17)+t(320,58,'y2 y1',dim,13)+t(150,140,'w',dim,14),cols=['00','01','11','10'];
for(var c=0;c<4;c++)h+=t(230+c*70,82,cols[c],dim,13);
for(var r=0;r<2;r++){h+=t(175,125+r*60,r,dim,13);for(c=0;c<4;c++){var x=195+c*70,y=92+r*60;h+='<rect x="'+x+'" y="'+y+'" width="70" height="60" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1"/>'+t(x+35,y+36,v[r][c],v[r][c]==='1'?hi:v[r][c]==='d'?dim:tx,18);}}
return h+groups;}
function l(d){return '<path d="'+d+'" fill="none" style="stroke:'+dim+';stroke-width:1.5"/>';}
function g(x,y,n){return '<rect x="'+x+'" y="'+y+'" width="74" height="44" rx="8" style="fill:var(--bg-accent);stroke:'+hi+'"/>'+t(x+37,y+27,n,hi,14);}
function ff(x,y,n){return '<rect x="'+x+'" y="'+y+'" width="60" height="70" rx="4" style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"/>'+t(x+14,y+28,'D',tx,13)+t(x+46,y+28,'Q',tx,13)+t(x+30,y+60,n,dim,13);}
function draw(){
var h;
var y1=[['0','0','d','0'],['1','0','d','0']],y2=[['0','0','d','0'],['0','1','d','1']],z=[['0','0','d','1'],['0','0','d','1']];
if(s==0)h=map('Y1',y1,'');
else if(s==1)h=map('Y1',y1,box(199,156,62,52));
else if(s==2)h=map('Y2',y2,box(269,156,132,52)+box(339,160,132,44));
else if(s==3)h=map('z',z,box(339,96,132,112));
else{
h=g(170,30,'AND3')+g(130,170,'OR')+g(260,180,'AND')+ff(420,20,'y1')+ff(420,170,'y2');
h+=l('M80 40 H170')+l('M110 52 H170')+l('M110 66 H170')+t(70,44,'w')+t(90,56,'y1′',dim,13)+t(90,72,'y2′',dim,13);
h+=l('M80 182 H130')+l('M80 204 H130')+t(66,186,'y1')+t(66,208,'y2');
h+=l('M204 192 H260')+l('M230 240 H245 V214 H260')+t(215,244,'w');
h+=l('M244 48 H420')+t(330,42,'D1 = Y1',hi,13)+l('M334 202 H420')+t(375,196,'D2 = Y2',hi,13);
h+=l('M480 45 H540')+t(560,50,'y1')+l('M480 195 H540')+t(585,200,'y2 = z')+l('M450 120 V90')+l('M450 120 V170')+l('M450 120 H360')+t(335,125,'CLK',dim,13);
}
$('g').innerHTML=h;
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<4){s++;draw();}};
draw();
})();
    },
  }

  DECKS["moore-mealy-why"] = {
    label: "Step-by-step slides showing how Moore and Mealy detectors each get the two 1s they need.",
    html: [
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 260\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:48px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var s=0,W=[0,1,1,0],caps=['1. The job: say yes (z = 1) after two 1s in a row. Here is w over four clock cycles. The two 1s are in cycles 2 and 3.',
'2. Cycle 2: the first 1 arrives. Neither machine can say yes yet, since one 1 is not a pair.',
'3. Cycle 3, Mealy: it has the first 1 stored (state B) and can see the second 1 on the wire. 1 stored + 1 live = yes, right now.',
'4. Cycle 3, Moore: it cannot look at the wire. It has only stored one 1 (state B), so z is still 0.',
'5. Cycle 4, Moore: the edge has clocked in the second 1 (state C). Now both are stored, so z = 1, even though w is already 0.'];
var on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)',dim='var(--text-secondary)';
function t(x,y,v,c,z){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+(c||tx)+';font-size:'+(z||15)+'px">'+v+'</text>';}
function cell(x,y,v,hi){return '<rect x="'+x+'" y="'+y+'" width="100" height="40" rx="6" style="fill:'+(hi?'var(--bg-accent)':'var(--surface-2)')+';stroke:'+(hi?on:off)+'"/>'+t(x+50,y+26,v,hi?on:tx);}
function draw(){
var h=t(60,56,'w',dim)+t(60,136,'Mealy',dim)+t(60,206,'Moore',dim);
var me=['A, z=0','A, z=0','B, z=1','B, z=0'],mo=['A, z=0','A, z=0','B, z=0','C, z=1'];
var showMe=[0,2,3,3,4][s],showMo=[0,2,2,3,4][s];
for(var i=0;i<4;i++){
var x=120+i*120,hw=(s==1&&i==1)||((s==2||s==3)&&(i==1||i==2))||(s==4&&(i==1||i==2));
h+=t(x+50,20,'cycle '+(i+1),dim,13)+cell(x,30,W[i],hw);
if(i<showMe)h+=cell(x,110,me[i],s==2&&i==2);
if(i<showMo)h+=cell(x,180,mo[i],(s==3&&i==2)||(s==4&&i==3));
}
if(s==2)h+=t(290,95,'stored',on,13)+t(410,95,'live',on,13);
if(s==3)h+=t(290,95,'stored',on,13)+t(410,95,'not visible yet',dim,13);
if(s==4)h+=t(290,95,'stored',on,13)+t(410,95,'stored',on,13);
$('g').innerHTML=h;
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<4){s++;draw();}};
draw();
})();
    },
  }

  DECKS["serial-adder"] = {
    label: "Step-by-step serial adder adding 7 and 5 with one full adder and a carry flip-flop.",
    html: [
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 260\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:48px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var s=0,A=[1,1,1,0],B=[1,0,1,0],S=[0,0,1,1],Cin=[0,1,1,1],Cout=[1,1,1,0],
caps=['1. One full adder and one flip-flop. Adding 0111 (7) and 0101 (5). The carry starts at 0 (state G).',
'2. Cycle 1, rightmost bits: 1 + 1 + 0 = 2. Sum bit 0, carry 1. The flip-flop will store that carry.',
'3. Cycle 2: 1 + 0 + stored carry 1 = 2. Sum 0, carry 1.',
'4. Cycle 3: 1 + 1 + 1 = 3. Sum 1, carry 1.',
'5. Cycle 4: 0 + 0 + 1 = 1. Sum 1, carry 0. Read the sums backwards: 1100 = 12.'];
var on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)',dim='var(--text-secondary)';
var st='style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"';
function t(x,y,v,c,z){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+(c||tx)+';font-size:'+(z||15)+'px">'+v+'</text>';}
function l(d,a){return '<path d="'+d+'" fill="none" style="stroke:'+(a?on:off)+';stroke-width:'+(a?3:1.5)+'"/>';}
function draw(){
var i=s-1,a=i<0?null:A[i],b=i<0?null:B[i],c=i<0?0:Cin[i],su=i<0?null:S[i],co=i<0?null:Cout[i],q=function(v){return v===null?'?':v;};
var h='<rect x="260" y="50" width="120" height="90" rx="8" '+st+'/>'+t(320,90,'Full')+t(320,112,'adder');
h+=l('M170 70 H260',a)+l('M170 110 H260',b)+t(130,75,'a = '+q(a),a?on:tx)+t(130,115,'b = '+q(b),b?on:tx);
h+=l('M380 75 H470',su)+t(515,80,'s = '+q(su),su?on:tx);
h+=l('M380 120 H440 V205 H360',co)+t(487,170,'carry out = '+q(co),co?on:tx,13);
h+='<rect x="280" y="175" width="80" height="60" rx="4" '+st+'/>'+t(345,211,'D',tx,13)+t(295,211,'Q',tx,13)+t(320,252,'carry flip-flop',dim,13);
h+=l('M280 205 H220 V128 H260',c)+t(165,170,'carry in = '+c,c?on:tx,13);
var sums='';for(var k=3;k>=0;k--)sums+=k<s?S[k]:'–';
h+=t(320,28,'sum so far: '+sums,on,16);
$('g').innerHTML=h;
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<4){s++;draw();}};
draw();
})();
    },
  }

  DECKS["counter-d"] = {
    label: "Interactive 3-bit counter with enable w built with D flip-flops, showing each D equation as hold or toggle.",
    html: [
      "<div style=\"display:flex;gap:8px;margin-bottom:8px\"><button data-id=\"w\"></button><button data-id=\"t\">Clock edge ↑</button><button data-id=\"r\">Restart</button></div>",
      "<div data-id=\"v\"></div>",
      "<p data-id=\"c\" style=\"font-size:15px;margin:8px 0 0\" aria-live=\"polite\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var W=1,S=3;
function td(v,hi){return '<td style="padding:6px 14px;text-align:center;border-top:0.5px solid var(--border);'+(hi?'background:var(--bg-accent);color:var(--text-accent);font-weight:500':'')+'">'+v+'</td>';}
function draw(){
$('w').textContent='w = '+W;
var y0=S&1,y1=S>>1&1,y2=S>>2&1;
var rows=[['y0','w',W,y0],['y1','w·y0',W&y0,y1],['y2','w·y0·y1',W&y0&y1,y2]];
var h='<table style="border-collapse:collapse;font-size:15px;margin:auto"><tr>'+td('Bit')+td('now')+td('toggle condition')+td('value')+td('D = next')+'</tr>';
var next=0;
for(var i=2;i>=0;i--){var r=rows[i],d=r[3]^r[2];next|=d<<i;h+='<tr>'+td(r[0])+td(r[3])+td(r[1])+td(r[2]+(r[2]?' (flip)':' (hold)'),r[2])+td(d)+'</tr>';}
$('v').innerHTML=h+'</table>';
var b=function(n){return n.toString(2).padStart(3,'0');};
$('c').textContent='State y2y1y0 = '+b(S)+' (count '+S+'). Next edge gives '+b(next)+' (count '+next+').';
}
$('w').onclick=function(){W^=1;draw();};
$('t').onclick=function(){var y0=S&1,y1=S>>1&1;S^=(W)|((W&y0)<<1)|((W&y0&y1)<<2);draw();};
$('r').onclick=function(){S=0;draw();};
draw();
})();
    },
  }

  DECKS["counter-jk"] = {
    label: "Step-by-step slides building the J-K excitation table and applying it to the 3-bit counter.",
    html: [
      "<div data-id=\"v\" style=\"min-height:210px\"></div>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:48px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var s=0,caps=['1. Start at Q = 0 and you want it to stay 0. J must be 0. K can be either, so write d (don’t care).',
'2. To go from 0 to 1, J must be 1. K can be either: set and toggle both give 1.',
'3. When Q is already 1, only K matters. To reset, K = 1. To stay, K = 0.',
'4. Apply it to one counter row: state 011 going to 100.',
'5. Do all the rows and K-map them. Every J comes out equal to its K.'];
function td(v,hi){return '<td style="padding:6px 16px;text-align:center;border-top:0.5px solid var(--border);'+(hi?'background:var(--bg-accent);color:var(--text-accent);font-weight:500':'')+'">'+v+'</td>';}
function tb(rows){return '<table style="border-collapse:collapse;font-size:15px;margin:auto">'+rows+'</table>';}
function tr(a,hi){return '<tr>'+a.map(function(v){return td(v,hi);}).join('')+'</tr>';}
function draw(){
var h;
if(s<3){
var R=[['0 → 0','0','d'],['0 → 1','1','d'],['1 → 0','d','1'],['1 → 1','d','0']];
var vis=s==0?1:s==1?2:4;
h=tr(['Q change','J','K']);for(var i=0;i<vis;i++)h+=tr(R[i],(s==0&&i==0)||(s==1&&i==1)||(s==2&&i>1));
}else if(s==3){
h=tr(['Flip-flop','change','J','K'])+tr(['y2','0 → 1','1','d'])+tr(['y1','1 → 0','d','1'])+tr(['y0','1 → 0','d','1']);
}else{
h=tr(['Flip-flop','J = K'])+tr(['y0','w'])+tr(['y1','w·y0'])+tr(['y2','w·y0·y1']);
}
$('v').innerHTML=tb(h);
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<4){s++;draw();}};
draw();
})();
    },
  }

  DECKS["critical-path"] = {
    label: "Step-by-step slides tracing the slowest path in a 4-bit synchronous counter and adding up its delays.",
    html: [
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 300\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;min-height:48px;margin:8px 0\" aria-live=\"polite\"></p>",
      "<div style=\"display:flex;gap:12px;align-items:center\"><button data-id=\"b\">Back</button><button data-id=\"n\">Next</button><span data-id=\"d\" style=\"color:var(--text-secondary)\"></span></div>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var s=0,caps=['1. The 4-bit counter: flip-flops, an XOR in front of each D, and a chain of AND gates. All share one clock.',
'2. The clock edge arrives. Q0 takes t_cq = 3 ns to change. Total so far: 3 ns.',
'3. The change ripples through the chain: 3 AND gates at 2 ns each. Total: 9 ns.',
'4. Then through the last XOR, 2 ns. Total: 11 ns.',
'5. D3 must be steady for t_su = 1 ns before the next edge. Minimum period: 12 ns.'];
var tx='var(--text-primary)',hi='var(--text-accent)',base='var(--border-stronger)';
var st='style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"';
function p(d,a){return '<path d="'+d+'" fill="none" style="stroke:'+(a?hi:base)+';stroke-width:'+(a?3.5:1.5)+'"/>';}
function t(x,y,v,c,z){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+(c||tx)+';font-size:'+(z||13)+'px">'+v+'</text>';}
function box(x,y,w,h,label,a){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:'+(a?'var(--bg-accent)':'var(--surface-2)')+';stroke:'+(a?hi:base)+';stroke-width:'+(a?2:1.2)+'"/>'+t(x+w/2,y+h/2+5,label,a?hi:tx);}
function draw(){
var h='',F=[60,220,380,540];
h+=p('M10 40 H135',0)+t(34,32,'Enable');
h+=p('M40 40 V100 H45 V115',0);
var A=[135,295,455];
for(var i=0;i<3;i++){
var ax=A[i];
h+=p('M'+(F[i]+20)+' 215 H'+(ax-20)+' V60 H'+ax,s==1&&i==0||s>=2&&i==0);
if(i<2)h+=p('M'+(ax+44)+' 50 H'+A[i+1],s>=2);
h+=p('M'+(ax+44)+' 50 H'+(F[i+1]-15)+' V115',i==2&&s>=2);
}
for(var k=0;k<4;k++){
var x=F[k];
h+=p('M'+(x+20)+' 215 H'+(x+30)+' V100 H'+(x+15)+' V115',0);
h+=p('M'+x+' 143 V188',k==3&&s>=3);
h+=box(x-30,115,60,28,'XOR',k==3&&s>=3);
h+=box(x-30,188,50,55,'D  Q'+k,(k==0&&s>=1)||(k==3&&s==4));
h+=p('M'+(x-5)+' 275 V243',0);}
for(var j=0;j<3;j++)h+=box(A[j],33,44,34,'AND',s>=2);
h+=p('M10 275 H560',0)+t(24,292,'CLK');
h+=t(320,292,s==0?'':'time so far: '+[0,3,9,11,12][s]+' ns',hi,16);
$('g').innerHTML=h;
$('c').textContent=caps[s];
$('d').textContent=caps.map(function(_,i){return i==s?'●':'○';}).join(' ');}
$('b').onclick=function(){if(s>0){s--;draw();}};
$('n').onclick=function(){if(s<4){s++;draw();}};
draw();
})();
    },
  }

  DECKS["segment-a"] = {
    label: "Interactive BCD to 7-segment decoder with a lit display and the gate circuit for segment a.",
    html: [
      "<div data-id=\"ctl\" style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\"></div>",
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 260\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;margin:4px 0\" aria-live=\"polite\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var v=[0,1,0,1],N=['A','B','C','D'],W=[8,4,2,1],on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)';
var segs=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
var ctl=$('ctl');
var btns=N.map(function(_,i){var b=document.createElement('button');b.onclick=function(){v[i]^=1;draw();};ctl.appendChild(b);return b;});
function l(d,a){return '<path d="'+d+'" fill="none" style="stroke:'+(a?on:off)+';stroke-width:'+(a?3:1.5)+'"/>';}
function t(x,y,s,c,z){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+(c||tx)+';font-size:'+(z||14)+'px">'+s+'</text>';}
var st='style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"';
function and(y,a){return '<path d="M150 '+(y-22)+' H172 A22 22 0 0 1 172 '+(y+22)+' H150 Z" style="fill:'+(a?'var(--bg-accent)':'var(--surface-2)')+';stroke:'+(a?on:off)+';stroke-width:1.5"/>'+t(165,y+5,'AND',a?on:tx,12);}
function draw(){
btns.forEach(function(b,i){b.textContent=N[i]+' ('+W[i]+') = '+v[i];});
var A=v[0],B=v[1],C=v[2],D=v[3],n=A*8+B*4+C*2+D,p=B&D,q=(!B&&!D)?1:0,a=A|C|p|q,h='';
h+=t(40,35,'A',A?on:tx)+l('M55 30 H300 V95 H335',A);
h+=t(40,75,'C',C?on:tx)+l('M55 70 H280 V115 H335',C);
h+=t(40,130,'B',B?on:tx)+l('M55 125 H150',B)+t(40,160,'D',D?on:tx)+l('M55 155 H150',D);
h+=t(40,205,'B′',!B?on:tx)+l('M55 200 H150',!B)+t(40,235,'D′',!D?on:tx)+l('M55 230 H150',!D);
h+=and(140,p)+and(215,q);
h+=l('M194 140 H280 V135 H335',p)+l('M194 215 H300 V155 H335',q);
h+='<path d="M325 85 Q355 125 325 165 Q375 165 400 125 Q375 85 325 85 Z" '+st+'/>'+t(355,130,'OR');
h+=l('M400 125 H440',a)+t(428,115,'a = '+a,a?on:tx);
var lit=n<10?segs[n]:(a?'a':'');
var P={a:'M490 60 H570',b:'M578 68 V122',c:'M578 138 V192',d:'M490 200 H570',e:'M482 138 V192',f:'M482 68 V122',g:'M490 130 H570'};
var L={a:[530,48],b:[596,98],c:[596,170],d:[530,222],e:[464,170],f:[464,98],g:[530,120]};
Object.keys(P).forEach(function(k){var y=n<10&&lit.indexOf(k)>=0;h+='<path d="'+P[k]+'" style="stroke:'+(y?on:off)+';stroke-width:'+(y?11:3)+';stroke-linecap:round"/>'+t(L[k][0],L[k][1],k,y?on:'var(--text-secondary)',13);});
$('g').innerHTML=h;
$('c').textContent=n<10?'ABCD = '+v.join('')+' is digit '+n+'. Lit segments: '+lit.split('').join(', ')+'.':'ABCD = '+v.join('')+' is not a BCD digit (don’t care). The display is left blank here.';
}
draw();
})();
    },
  }

  DECKS["priority-encoder"] = {
    label: "Interactive gate-level 4-to-2 priority encoder with w3 as the highest priority input.",
    html: [
      "<div data-id=\"ctl\" style=\"display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px\"></div>",
      "<svg data-id=\"g\" width=\"100%\" viewBox=\"0 0 640 290\"></svg>",
      "<p data-id=\"c\" style=\"font-size:14px;margin:4px 0\" aria-live=\"polite\"></p>"
    ].join(" "),
    run: function (root, $) {
      if (!$) return
(function(){
var w=[0,1,1,0],on='var(--text-accent)',off='var(--border-stronger)',tx='var(--text-primary)';
var ctl=$('ctl');
var btns=[0,1,2,3].map(function(i){var b=document.createElement('button');b.onclick=function(){w[i]^=1;draw();};ctl.appendChild(b);return b;});
var st='style="fill:var(--surface-2);stroke:var(--border-stronger);stroke-width:1.5"';
function l(d,a){return '<path d="'+d+'" fill="none" style="stroke:'+(a?on:off)+';stroke-width:'+(a?3:1.5)+'"/>';}
function t(x,y,s,c){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="fill:'+(c||tx)+';font-size:14px">'+s+'</text>';}
function or(y){return '<path d="M400 '+(y-24)+' Q422 '+y+' 400 '+(y+24)+' Q448 '+(y+24)+' 472 '+y+' Q448 '+(y-24)+' 400 '+(y-24)+' Z" '+st+'/>'+t(432,y+5,'OR');}
function draw(){
var w3=w[0],w2=w[1],w1=w[2],w0=w[3];
btns.forEach(function(b,i){b.textContent='w'+(3-i)+' = '+w[i];});
var p=(!w2&&w1)?1:0,y1=w3|w2,y0=w3|p,z=w3|w2|w1|w0,h='';
h+=t(35,45,'w3',w3?on:tx)+l('M55 40 H409',w3)+l('M330 40 V135 H409',w3);
h+=t(35,95,'w2',w2?on:tx)+l('M55 90 H340 V60 H409',w2)+l('M120 90 V140 H150',w2);
h+=t(35,185,'w1',w1?on:tx)+l('M55 180 H260',w1);
h+=t(35,265,'w0',w0?on:tx)+l('M55 260 H400',w0);
h+='<path d="M150 124 L150 156 L176 140 Z" '+st+'/><circle cx="181" cy="140" r="5" '+st+'/>'+t(163,115,'NOT');
h+=l('M186 140 H230 V160 H260',!w2);
h+='<path d="M260 148 H285 A22 22 0 0 1 285 192 H260 Z" style="fill:'+(p?'var(--bg-accent)':'var(--surface-2)')+';stroke:'+(p?on:off)+';stroke-width:1.5"/>'+t(280,175,'AND');
h+=l('M307 170 H360 V165 H409',p)+or(50)+or(150);
h+=l('M80 40 V235 H400',w3)+l('M100 90 V245 H400',w2)+l('M230 180 V252 H400',w1);
h+='<path d="M400 228 Q418 248 400 268 Q446 268 468 248 Q446 228 400 228 Z" '+st+'/>'+t(428,253,'OR');
h+=l('M472 50 H560',y1)+l('M472 150 H560',y0)+l('M468 248 H560',z);
h+=t(595,55,'y1 = '+y1,y1?on:tx)+t(595,155,'y0 = '+y0,y0?on:tx)+t(595,253,'z = '+z,z?on:tx);
$('g').innerHTML=h;
var win=w3?3:w2?2:w1?1:w0?0:-1;
$('c').textContent=win<0?'No input is on, so z = 0 and y1 y0 should be ignored.':'Highest input that is on: w'+win+'. Output y1y0 = '+y1+y0+'.';
}
draw();
})();
    },
  }

  // ---------- ROM and memory (Chapter 3) ----------

  function romBtn(id) { return "<button type=\"button\" data-id=\"" + id + "\"></button>" }
  var ROM_NAV = "<span style=\"flex:1\"></span><button type=\"button\" data-id=\"bk\">Back</button><button type=\"button\" data-id=\"nx\">Next</button><span data-id=\"dots\" style=\"color:var(--text-secondary)\"></span>"
  function romBar(inner) { return "<div style=\"display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px\">" + inner + "</div>" }
  var ROM_CAP = "<p data-id=\"cap\" style=\"font-size:14px;min-height:66px;margin:8px 0\" aria-live=\"polite\"></p>"
  function romPen() {
    var p = { h: "" }
    p.L = function (x1, y1, x2, y2, c, w) { p.h += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="stroke:' + c + ';stroke-width:' + (w || 1.5) + '"/>' }
    p.T = function (x, y, t, c, a) { p.h += '<text class="' + (c || "ts") + '" x="' + x + '" y="' + y + '" text-anchor="' + (a || "middle") + '">' + t + "</text>" }
    p.dot = function (x, y, r, fill) { p.h += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + fill + '"/>' }
    p.path = function (d, fill, stroke, w) { p.h += '<path d="' + d + '" style="fill:' + fill + ";stroke:" + stroke + ";stroke-width:" + (w || 1.5) + '"/>' }
    p.box = function (x, y, w, h, fill, stroke) { p.h += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" style="fill:' + fill + (stroke ? ";stroke:" + stroke : "") + '"/>' }
    return p
  }
  function romDots(n, at) { var s = []; for (var i = 0; i < n; i++) s.push(i === at ? "●" : "○"); return s.join(" ") }
  var ON = "var(--text-accent)", OFF = "var(--border-stronger)", INK = "var(--text-primary)", HOT = "var(--text-danger)"

  DECKS["rom-gates"] = {
    label: "Gate-level 4 by 3 ROM: a 2-to-4 decoder drives four word lines, and OR gates on three bit lines read the stored bits.",
    html: romBar(romBtn("b1") + romBtn("b0") + ROM_NAV) + ROM_CAP + "<svg data-id=\"s\" viewBox=\"0 0 680 370\"></svg>",
    run: function (root, $) {
      var M = [[1,0,1],[0,1,1],[1,1,0],[0,1,0]], Y = [90,150,210,270], X = [410,500,590], V = [40,85,130,175]
      var a1 = 0, a0 = 0, st = 0
      var C = ["1. The address goes in. Each bit is available as itself and inverted (NOT gates).", "2. Decoder: four AND gates, one per address. Only one of them outputs 1.", "3. That word line (y) goes high and runs across the bit lines. A dot is a connection.", "4. Each bit line is an OR of its dotted word lines. A dot on the active line reads 1, no dot reads 0."]
      function draw() {
        var sel = a1 * 2 + a0, p = romPen(), vals = [a1, 1 - a1, a0, 1 - a0]
        ;["a1", "a1'", "a0", "a0'"].forEach(function (n, i) { p.T(V[i], 28, n); p.L(V[i], 36, V[i], 300, vals[i] ? ON : OFF) })
        ;[[40,85,a1],[130,175,a0]].forEach(function (q) {
          p.L(q[0], 44, q[0] + 10, 44, q[2] ? ON : OFF)
          p.path("M" + (q[0] + 10) + " 37L" + (q[0] + 28) + " 44L" + (q[0] + 10) + " 51Z", "none", INK)
          p.path("M" + (q[0] + 28) + " 44a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", "none", INK)
          p.L(q[0] + 34, 44, q[1], 44, q[2] ? OFF : ON)
        })
        Y.forEach(function (y, i) {
          var act = st >= 1 && i === sel
          ;[[i < 2 ? 1 : 0, y - 7], [i % 2 ? 2 : 3, y + 7]].forEach(function (q) {
            var k = q[0], yy = q[1]
            p.L(V[k], yy, 230, yy, vals[k] ? ON : OFF)
            p.dot(V[k], yy, 3, vals[k] ? ON : "var(--text-secondary)")
          })
          p.path("M230 " + (y - 14) + "H248A14 14 0 0 1 248 " + (y + 14) + "H230Z", act ? "var(--bg-accent)" : "none", INK)
          p.L(262, y, 620, y, act ? ON : OFF, act ? 3 : 1.5)
          p.T(300, y - 6, "y" + i)
          if (st >= 2) X.forEach(function (x, j) { if (M[i][j]) p.dot(x, y, 5, act ? ON : INK) })
        })
        X.forEach(function (x, j) {
          var bit = M[sel][j], hot = st >= 3 && bit
          p.L(x, 60, x, 306, hot ? ON : OFF, hot ? 3 : 1.5)
          p.path("M" + (x - 14) + " 306Q" + x + " 314 " + (x + 14) + " 306Q" + (x + 12) + " 328 " + x + " 338Q" + (x - 12) + " 328 " + (x - 14) + " 306Z", "none", INK)
          p.L(x, 338, x, 348, hot ? ON : OFF)
          p.T(x, 364, "d" + (2 - j) + (st >= 3 ? " = " + bit : ""), "th")
        })
        p.T(248, 328, "2-to-4 decoder")
        p.T(500, 48, "OR array (the stored bits)")
        $("s").innerHTML = p.h
        $("b1").textContent = "a1 = " + a1
        $("b0").textContent = "a0 = " + a0
        $("cap").textContent = C[st]
        $("dots").textContent = romDots(4, st)
      }
      $("b1").onclick = function () { a1 ^= 1; draw() }
      $("b0").onclick = function () { a0 ^= 1; draw() }
      $("nx").onclick = function () { st = (st + 1) % 4; draw() }
      $("bk").onclick = function () { st = (st + 3) % 4; draw() }
      draw()
    },
  }

  DECKS["rom-cell"] = {
    label: "One memory cell shown step by step, either as a fuse or as a floating-gate transistor: blank, program, read and erase.",
    html: romBar(romBtn("tf") + romBtn("tg") + ROM_NAV) + ROM_CAP + "<svg data-id=\"s\" viewBox=\"0 0 680 300\"></svg>",
    run: function (root, $) {
      var type = 1, st = 0
      var F = ["Blank chip: every fuse is intact, so every switch can connect. All dots are present.", "Program: a large current through this one cell burns the fuse.", "Read: the word line selects the row, but the path is broken. No dot.", "Erase: not possible. A burnt fuse cannot be repaired."]
      var G = ["Erased: the floating gate is empty. Selecting the row turns the transistor on. Dot.", "Program: a high voltage (much more than for reading) pushes electrons onto the floating gate. They are trapped there.", "Read: the word line goes high, but the trapped negative charge cancels it. The transistor stays off. No dot.", "Erase: the electrons are removed (UV light for EPROM, a high voltage for EEPROM and flash). The dot is back."]
      function draw() {
        var p = romPen()
        var conn = type ? (st === 0 || st === 3) : st === 0
        var sel = type ? (st !== 1 && st !== 3) : st === 2
        var flow = sel && conn
        p.L(300, 20, 300, 100, flow ? ON : OFF, flow ? 3 : 1.5); p.T(312, 30, "bit line", "ts", "start")
        p.L(300, 200, 300, 250, flow ? ON : OFF, flow ? 3 : 1.5)
        p.L(280, 250, 320, 250, INK); p.L(288, 257, 312, 257, INK); p.L(295, 264, 305, 264, INK); p.T(330, 255, "ground", "ts", "start")
        var wc = st === 1 ? HOT : (sel ? ON : OFF)
        p.T(40, 140, "word line", "th", "start")
        p.T(40, 168, type ? (st === 1 ? "high voltage" : st === 3 ? "being erased" : "high (selected)") : (st === 0 ? "not selected" : st === 1 ? "selected" : st === 2 ? "high (selected)" : "-"), "ts", "start")
        if (type) {
          p.L(130, 150, 210, 150, wc, 3)
          p.L(210, 115, 210, 185, INK, 4); p.T(196, 103, "control gate")
          p.L(248, 115, 248, 185, INK, 4); p.T(256, 205, "floating gate")
          p.L(272, 115, 272, 185, INK, 2); p.L(272, 120, 300, 120, INK); p.L(300, 120, 300, 100, INK); p.L(272, 180, 300, 180, INK); p.L(300, 180, 300, 200, INK)
          if (st === 1 || st === 2) for (var i = 0; i < 5; i++) { var y = 122 + i * 14; p.dot(248, y, 6, HOT); p.L(245, y, 251, y, "var(--surface-2)") }
          if (st === 3) {
            for (var j = 0; j < 3; j++) p.path("M" + (344 + j * 14) + " " + (128 + j * 22) + "a6 6 0 1 0 12 0a6 6 0 1 0 -12 0", "none", HOT)
            p.T(400, 155, "electrons leaving", "ts", "start")
          }
          if (st === 1) p.T(350, 155, "electrons trapped", "ts", "start")
        } else {
          p.L(130, 150, 300, 150, wc, 3)
          p.dot(300, 150, 4, INK)
          if (st === 0) p.L(300, 100, 300, 200, INK, 2)
          else { p.L(300, 100, 300, 132, INK, 2); p.L(300, 168, 300, 200, INK, 2); p.L(292, 132, 308, 140, HOT, 2); p.L(292, 168, 308, 160, HOT, 2) }
          p.T(318, 145, st === 0 ? "fuse intact" : "fuse burnt", "ts", "start")
        }
        p.box(470, 220, 170, 44, conn ? "var(--bg-accent)" : "none", OFF)
        p.T(555, 247, conn ? "connected: dot" : "open: no dot", "th")
        $("s").innerHTML = p.h
        $("cap").textContent = (st + 1) + ". " + (type ? G : F)[st]
        $("dots").textContent = romDots(4, st)
        $("tf").style.background = type ? "" : "var(--bg-accent)"
        $("tg").style.background = type ? "var(--bg-accent)" : ""
      }
      $("tf").textContent = "Fuse (PROM)"
      $("tg").textContent = "Floating gate (EPROM, EEPROM, flash)"
      $("tf").onclick = function () { type = 0; st = 0; draw() }
      $("tg").onclick = function () { type = 1; st = 0; draw() }
      $("nx").onclick = function () { st = (st + 1) % 4; draw() }
      $("bk").onclick = function () { st = (st + 3) % 4; draw() }
      draw()
    },
  }

  DECKS["rom-adder"] = {
    label: "A full adder built from an 8 by 2 ROM: a 3-to-8 decoder drives eight word lines, and two OR gates give carry out and sum.",
    html: romBar(romBtn("ba") + romBtn("bb") + romBtn("bc") + ROM_NAV) + ROM_CAP + "<svg data-id=\"s\" viewBox=\"0 0 680 370\"></svg>",
    run: function (root, $) {
      var v = [0,0,0], st = 0, N = ["a","b","cin"], ID = ["ba","bb","bc"]
      var C = ["The inputs a, b, cin become the three address lines.", "The 3-to-8 decoder turns on the one word line that matches the inputs.", "Copy the output columns into the ROM: put a dot wherever the truth table has a 1.", "Read: the active word line drives the OR gates, giving cout and s. Try other inputs."]
      function draw() {
        var p = romPen(), sel = v[0] * 4 + v[1] * 2 + v[2]
        N.forEach(function (n, i) { var y = 110 + i * 60; p.T(30, y + 4, n, "th"); p.L(48, y, 90, y, v[i] ? ON : OFF, v[i] ? 3 : 1.5) })
        p.box(90, 50, 80, 260, "none", INK)
        p.T(130, 176, "3-to-8"); p.T(130, 192, "decoder")
        p.T(555, 34, "a b cin", "th"); p.T(625, 34, "cout s", "th")
        for (var i = 0; i < 8; i++) {
          var y = 62 + i * 33, act = st >= 1 && i === sel, ones = ((i >> 2) & 1) + ((i >> 1) & 1) + (i & 1), bits = [ones >> 1, ones & 1]
          p.L(170, y, 420, y, act ? ON : OFF, act ? 3 : 1.5)
          p.T(190, y - 5, "m" + i)
          if (act) p.box(505, y - 12, 160, 24, "var(--bg-accent)")
          p.T(555, y + 4, ((i >> 2) & 1) + "  " + ((i >> 1) & 1) + "  " + (i & 1), "t")
          p.T(625, y + 4, bits[0] + "  " + bits[1], "t")
          if (st >= 2) bits.forEach(function (b, j) { if (b) p.dot(290 + j * 90, y, 5, act ? ON : INK) })
        }
        var n = v[0] + v[1] + v[2], out = [n >> 1, n & 1]
        ;[0,1].forEach(function (j) {
          var x = 290 + j * 90, hot = st >= 3 && out[j]
          p.L(x, 46, x, 306, hot ? ON : OFF, hot ? 3 : 1.5)
          p.path("M" + (x - 14) + " 306Q" + x + " 314 " + (x + 14) + " 306Q" + (x + 12) + " 328 " + x + " 338Q" + (x - 12) + " 328 " + (x - 14) + " 306Z", "none", INK)
          p.L(x, 338, x, 346, hot ? ON : OFF)
          p.T(x, 364, (j ? "s" : "cout") + (st >= 3 ? " = " + out[j] : ""), "th")
        })
        $("s").innerHTML = p.h
        ID.forEach(function (id, i) { $(id).textContent = N[i] + " = " + v[i] })
        $("cap").textContent = (st + 1) + ". " + C[st]
        $("dots").textContent = romDots(4, st)
      }
      ID.forEach(function (id, i) { $(id).onclick = function () { v[i] ^= 1; draw() } })
      $("nx").onclick = function () { st = (st + 1) % 4; draw() }
      $("bk").onclick = function () { st = (st + 3) % 4; draw() }
      draw()
    },
  }

  DECKS["rom-fsm"] = {
    label: "A state machine made of an 8-word ROM and two D flip-flops with feedback; a clock button loads the next state.",
    html: romBar(romBtn("bw") + romBtn("ck") + romBtn("rs") + "<span style=\"flex:1\"></span><span data-id=\"hist\" style=\"color:var(--text-secondary);font-size:13px\" aria-live=\"polite\"></span>") + "<svg data-id=\"s\" viewBox=\"0 0 680 370\"></svg>",
    run: function (root, $) {
      var D = ["000","010","000","100","001","101","000","000"], NM = { "00": "A", "01": "B", "10": "C" }
      var w = 0, y = "00", H = []
      function draw() {
        var p = romPen()
        function W(d, v) { p.path(d, "none", v == 1 ? ON : OFF, v == 1 ? 3 : 1.5) }
        var sel = parseInt(y + w, 2), d = D[sel]
        p.box(150, 30, 230, 260, "none", INK)
        p.T(265, 22, "ROM (8 words × 3 bits)", "th")
        p.T(205, 52, "address y1 y0 w"); p.T(330, 52, "data Y1 Y0 z")
        for (var i = 0; i < 8; i++) {
          var yy = 78 + i * 27, a = ((i >> 2) & 1) + " " + ((i >> 1) & 1) + " " + (i & 1)
          if (i === sel) p.box(158, yy - 17, 214, 25, "var(--bg-accent)")
          p.T(205, yy, a, "t"); p.T(330, yy, D[i].split("").join(" "), "t")
        }
        ;[0,1].forEach(function (j) {
          var fy = 70 + j * 110, name = j ? "y0" : "y1"
          p.box(470, fy, 80, 70, "none", INK)
          p.T(486, fy + 24, "D", "th"); p.T(534, fy + 24, "Q", "th"); p.T(510, fy + 62, "flip-flop")
          p.path("M470 " + (fy + 38) + "L480 " + (fy + 45) + "L470 " + (fy + 52), "none", INK)
          W("M380 " + (fy + 20) + "H470", d.charAt(j)); p.T(425, fy + 12, (j ? "Y0" : "Y1") + " = " + d.charAt(j))
          W("M550 " + (fy + 20) + "H" + (590 + j * 30) + "V" + (318 + j * 20) + "H" + (110 - j * 30) + "V" + (110 + j * 60) + "H150", y.charAt(j))
          p.T(130, 104 + j * 60, name + " = " + y.charAt(j))
          W("M440 " + (fy + 45) + "H470", 0); p.T(438, fy + 49, "clk", "ts", "end")
        })
        W("M24 230H150", w); p.T(46, 222, "w = " + w, "th")
        W("M380 270H666", d.charAt(2)); p.T(648, 260, "z = " + d.charAt(2), "th")
        p.T(265, 310, "state now: " + NM[y] + ", next: " + NM[d.slice(0, 2)], "th")
        $("s").innerHTML = p.h
        $("bw").textContent = "w = " + w
        $("hist").textContent = H.length ? "last clocks: " + H.slice(-6).join(" → ") : "no clock edges yet"
      }
      $("ck").textContent = "Clock edge"
      $("rs").textContent = "Reset"
      $("bw").onclick = function () { w ^= 1; draw() }
      $("ck").onclick = function () { y = D[parseInt(y + w, 2)].slice(0, 2); H.push(NM[y]); draw() }
      $("rs").onclick = function () { y = "00"; H = []; draw() }
      draw()
    },
  }

  document.addEventListener("nav", () => {
    document.querySelectorAll(".melon-deck:not([data-ready])").forEach((root) => {
      const deck = DECKS[root.dataset.deck]
      if (!deck) return
      root.dataset.ready = "true"
      try {
        root.innerHTML = deck.html
        root.setAttribute("role", "group")
        root.setAttribute("aria-label", deck.label)
        deck.run(root, (k) => root.querySelector('[data-id="' + k + '"]'))
      } catch (err) {
        console.error("melon-deck", root.dataset.deck, err)
      }
    })
  })
})()
`

export default (() => MelonDecks) satisfies QuartzComponentConstructor
