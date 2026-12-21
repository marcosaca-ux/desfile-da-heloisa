/* Desenho da modelo em SVG (viewBox 0 0 300 640, centro x=150) */
let UID=0;
const st=document.createElement('style');
st.textContent='.tw{animation:twinkle 1.8s infinite;transform-box:fill-box;transform-origin:center}';
document.head.appendChild(st);
function shade(hex,a){let n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;
 const f=v=>Math.max(0,Math.min(255,Math.round(a<0?v*(1+a):v+(255-v)*a)));
 return '#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1)}
const MIR=s=>s+`<g transform="matrix(-1 0 0 1 300 0)">${s}</g>`;
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const SL=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function rnd(seed){let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647}
// brilho: pontinhos recortados pela forma
function glit(d,c,n,[x,y,w,h]){const id='g'+(++UID),r=rnd(n*97+Math.round(x+y));let o=`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">`;
 for(let i=0;i<n;i++){const px=x+r()*w,py=y+r()*h,s=1+r()*2.2;o+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${s.toFixed(1)}" fill="${c}" opacity="${(.5+r()*.5).toFixed(2)}"/>`}
 return o+'</g>'}
function star(x,y,s,c,tw=1){return `<path class="${tw?'tw':''}" style="animation-delay:${((x*7+y)%17)/10}s" d="M${x} ${y-s}L${x+s*.28} ${y-s*.28}L${x+s} ${y}L${x+s*.28} ${y+s*.28}L${x} ${y+s}L${x-s*.28} ${y+s*.28}L${x-s} ${y}L${x-s*.28} ${y-s*.28}Z" fill="${c}"/>`}
function flower(x,y,r,c,cc='#ffd84d'){let o='';for(let i=0;i<5;i++){const a=i*1.2566;o+=`<circle cx="${(x+Math.cos(a)*r).toFixed(1)}" cy="${(y+Math.sin(a)*r).toFixed(1)}" r="${r*.75}" fill="${c}"/>`}return o+`<circle cx="${x}" cy="${y}" r="${r*.6}" fill="${cc}"/>`}
const ARM='M113 198 Q100 236 97 272 Q93 312 90 344';
const sleeve=(c,w)=>MIR(SL(ARM,c,w));

const D={ // roupas: (cor, escura, clara) => svg
 regata:(h,d)=>{const s='M116 204 L124 190 L131 202 Q150 212 169 202 L176 190 L184 204 L186 242 Q178 270 181 300 L119 300 Q122 270 114 242 Z';return P(s,h,`stroke="${d}" stroke-width="2"`)},
 camiseta:(h,d,l,k)=>MIR(P('M110 192 L93 238 L114 246 L124 206 Z',h,`stroke="${d}" stroke-width="2"`))+P('M108 192 Q150 180 192 192 L187 242 Q178 270 181 302 L119 302 Q122 270 113 242 Z',h,`stroke="${d}" stroke-width="2"`)+P('M136 187 Q150 203 164 187 Z',k),
 blusaFlor:(h,d,l,k)=>D.camiseta(h,'#f3c',l,k)+[[128,220],[166,232],[140,262],[172,276],[124,286],[154,292],[150,206]].map(([x,y],i)=>flower(x,y,4,i%2?'#ff7eb6':'#8fd0ff')).join(''),
 sueter:(h,d,l,k)=>sleeve(d,29)+sleeve(h,26)+P('M106 192 Q150 178 194 192 L190 244 Q180 272 184 314 L116 314 Q120 272 110 244 Z',h)+MIR(SL('M91 336 L89 344',d,26))+P('M116 306 L184 306 L184 316 L116 316 Z',d)+P('M134 186 Q150 204 166 186 Q150 196 134 186 Z',d)+[220,240,260,280].map(y=>SL(`M122 ${y} Q150 ${y+6} 178 ${y}`,l,2)).join(''),
 biqTop:(h,d)=>MIR(SL('M130 222 L140 190',d,2.5)+P('M120 238 Q124 214 148 228 L147 244 Q132 248 120 238 Z',h,`stroke="${d}" stroke-width="2"`)),
 blusaBrilho:(h,d,l)=>{const s='M116 204 L124 190 L131 202 Q150 212 169 202 L176 190 L184 204 L186 242 Q178 270 181 300 L119 300 Q122 270 114 242 Z';return P(s,h)+glit(s,'#fff',70,[112,188,76,114])+star(140,240,5,'#fff')+star(166,272,4,'#fff')},
 shorts:(h,d)=>P('M118 292 L182 292 L189 336 L190 378 L156 382 L151 346 L149 346 L144 382 L110 378 L111 336 Z',h,`stroke="${d}" stroke-width="2"`)+P('M118 292 L182 292 L183 302 L117 302 Z',d)+SL('M150 302 L150 336',d,2),
 saia:(h,d,l)=>P('M119 290 L181 290 L206 418 Q150 432 94 418 Z',h,`stroke="${d}" stroke-width="2"`)+P('M119 290 L181 290 L182 302 L118 302 Z',d)+SL('M134 306 L124 420 M166 306 L176 420 M150 306 L150 426',l,2),
 saiaFlor:(h,d,l)=>D.saia(h,d,l)+[[130,330],[166,340],[118,390],[150,372],[184,396],[140,410],[170,312]].map(([x,y],i)=>flower(x,y,5,i%2?'#fff':'#ff4fa3')).join(''),
 calca:(h,d)=>P('M118 290 L182 290 L189 336 L181 566 L155 566 L151 356 L149 356 L145 566 L119 566 L111 336 Z',h,`stroke="${d}" stroke-width="2"`)+P('M118 290 L182 290 L183 302 L117 302 Z',d)+SL('M150 302 L150 340',d,2),
 calcaNeve:(h,d,l)=>P('M114 290 L186 290 L195 336 L187 568 L153 568 L151 362 L149 362 L147 568 L113 568 L105 336 Z',h,`stroke="${d}" stroke-width="2"`)+P('M114 290 L186 290 L187 304 L113 304 Z',d)+[400,440,480,520].map(y=>MIR(SL(`M114 ${y} Q130 ${y+5} 146 ${y}`,d,2))).join('')+MIR(P('M118 452 L144 452 L144 482 L118 482 Z',l,'rx="6" opacity=".55"')),
 calcaTrilha:(h,d,l)=>D.calca(h,d)+MIR(P('M112 400 L126 400 L126 432 L112 432 Z',d)+SL('M112 408 L126 408',l,2)),
 biqBot:(h,d)=>P('M112 312 L188 312 L178 336 Q150 356 122 336 Z',h,`stroke="${d}" stroke-width="2"`),
 saiaBrilho:(h,d,l)=>{const s='M119 290 L181 290 L206 418 Q150 432 94 418 Z';return P(s,h)+glit(s,'#fff',90,[94,290,112,140])+star(130,340,6,'#fff')+star(176,392,5,'#fff')+star(150,312,4,'#fff')},
 vestCurto:(h,d,l)=>P('M117 204 L124 192 L132 204 Q150 212 168 204 L176 192 L183 204 L186 244 Q178 270 181 292 L210 410 Q150 426 90 410 L119 292 Q122 270 114 244 Z',h,`stroke="${d}" stroke-width="2"`)+P('M119 286 L181 286 L182 298 L118 298 Z',d)+flower(166,292,5,'#fff')+SL('M136 304 L122 412 M164 304 L178 412',l,2),
 vestFlor:(h,d,l)=>MIR(P('M108 192 Q100 216 104 232 Q118 236 124 212 Z',l,`stroke="${d}" stroke-width="2"`))+P('M110 194 Q150 182 190 194 L186 244 Q178 270 181 292 L214 448 Q150 466 86 448 L119 292 Q122 270 114 244 Z',h,`stroke="${d}" stroke-width="2"`)+P('M136 188 Q150 202 164 188 Z','#0000')+[[132,226],[168,240],[140,268],[124,320],[176,330],[150,360],[110,410],[190,414],[150,430],[136,390],[170,390],[160,300]].map(([x,y],i)=>flower(x,y,5,i%3?'#fff':'#ff4fa3',i%2?'#ffd84d':'#ff8cc6')).join(''),
 maio:(h,d)=>P('M116 204 L124 190 L132 204 Q150 214 168 204 L176 190 L184 204 L187 242 Q178 270 181 296 Q191 316 190 330 L166 344 Q150 352 134 344 L110 330 Q109 316 119 296 Q122 270 113 242 Z',h,`stroke="${d}" stroke-width="2"`)+SL('M128 300 Q150 312 172 300',d,2),
 maioListra:(h,d)=>{const s='M116 204 L124 190 L132 204 Q150 214 168 204 L176 190 L184 204 L187 242 Q178 270 181 296 Q191 316 190 330 L166 344 Q150 352 134 344 L110 330 Q109 316 119 296 Q122 270 113 242 Z',id='c'+(++UID);
  return P(s,h)+`<clipPath id="${id}"><path d="${s}"/></clipPath><g clip-path="url(#${id})">${[214,238,262,286,310,334].map(y=>`<rect x="100" y="${y}" width="100" height="11" fill="#fff"/>`).join('')}</g>`+P(s,'none',`stroke="${d}" stroke-width="2"`)},
 vestGala:(h,d,l)=>{const s='M117 204 L124 190 L132 204 Q150 214 168 204 L176 190 L183 204 L187 244 Q177 272 182 300 Q194 340 186 430 Q184 470 216 580 Q150 598 84 580 Q116 470 114 430 Q106 340 118 300 Q123 272 113 244 Z',id='v'+(++UID);
  return `<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${d}"/><stop offset=".45" stop-color="${l}"/><stop offset="1" stop-color="${d}"/></linearGradient>`+P(s,`url(#${id})`)+glit(s,'#fff',150,[84,188,132,410])+[[138,240,6],[164,300,5],[128,380,7],[172,450,6],[140,520,7],[190,560,5],[110,560,5]].map(([x,y,z])=>star(x,y,z,'#fff')).join('')},
 vestArco:(h,d,l)=>{const s='M117 204 L124 190 L132 204 Q150 214 168 204 L176 190 L183 204 L187 244 Q177 272 182 300 Q194 340 186 430 Q184 470 216 580 Q150 598 84 580 Q116 470 114 430 Q106 340 118 300 Q123 272 113 244 Z',id='a'+(++UID);
  return `<linearGradient id="${id}" y1="0" y2="1" x1="0" x2="0">${['#ff5f8f','#ff9f43','#ffd84d','#5fd68a','#5aa9ff','#b48cff'].map((c,i)=>`<stop offset="${i/5}" stop-color="${c}"/>`).join('')}</linearGradient>`+P(s,`url(#${id})`)+glit(s,'#fff',150,[84,188,132,410])+[[140,250,6],[166,340,6],[132,440,7],[176,520,6]].map(([x,y,z])=>star(x,y,z,'#fff')).join('')},
 vestPrincesa:(h,d,l)=>{const sk='M118 292 Q62 440 58 584 Q150 604 242 584 Q238 440 182 292 Z';
  return MIR(`<ellipse cx="112" cy="204" rx="14" ry="12" fill="${l}" stroke="${d}" stroke-width="2"/>`)+P(sk,h)+glit(sk,'#fff',120,[58,292,184,300])+SL('M120 330 Q100 460 96 586 M180 330 Q200 460 204 586 M150 300 L150 596',l,3)+P('M117 204 Q150 214 183 204 L186 244 Q178 270 181 298 L119 298 Q122 270 114 244 Z',d)+P('M119 290 L181 290 L183 302 L117 302 Z',l)+star(150,240,6,'#fff')+star(110,500,6,'#fff')+star(196,450,5,'#fff')},
 casaco:(h,d,l)=>sleeve(d,31)+sleeve(h,28)+P('M104 190 Q150 178 196 190 L197 250 Q190 300 202 420 L98 420 Q110 300 103 250 Z',h,`stroke="${d}" stroke-width="2"`)+SL('M150 196 L150 420',d,2)+[230,270,310,350].map(y=>`<circle cx="158" cy="${y}" r="4" fill="${d}"/>`).join('')+MIR(P('M110 340 L134 340 L134 366 L110 366 Z',d,'opacity=".5"'))+[118,130,142,158,170,182].map(x=>`<circle cx="${x}" cy="${186+Math.abs(150-x)/6}" r="10" fill="#fff"/>`).join('')+MIR(SL('M90 340 L89 346','#fff',30)),
 jaqEsqui:(h,d,l)=>sleeve(d,33)+sleeve(h,30)+P('M101 190 Q150 176 199 190 L200 322 L100 322 Z',h,`stroke="${d}" stroke-width="2"`)+[226,262,298].map(y=>SL(`M102 ${y} Q150 ${y+8} 198 ${y}`,d,2.5)).join('')+MIR(SL('M98 240 L99 248 M94 300 L95 306',d,2.5))+SL('M150 194 L150 322','#fff',3)+P('M128 180 Q150 196 172 180 L174 198 Q150 210 126 198 Z',d)+MIR(SL('M91 336 L89 346',d,30)),
 corta:(h,d,l)=>sleeve(d,28)+sleeve(h,25)+P('M126 178 Q150 166 174 178 L176 192 L124 192 Z',d)+P('M105 190 Q150 178 195 190 L193 250 Q186 290 190 330 L110 330 Q114 290 107 250 Z',h,`stroke="${d}" stroke-width="2"`)+SL('M150 192 L150 330','#333',3)+MIR(P('M114 226 L140 214 L140 236 L114 244 Z',l,'opacity=".6"'))+MIR(SL('M91 336 L89 346',d,26)),
 trench:(h,d,l)=>sleeve(d,29)+sleeve(h,26)+P('M104 190 Q150 178 196 190 L197 250 Q190 300 204 440 L96 440 Q110 300 103 250 Z',h,`stroke="${d}" stroke-width="2"`)+MIR(P('M126 186 L150 236 L134 236 L116 200 Z',l))+P('M104 296 L196 296 L196 310 L104 310 Z',d)+`<rect x="142" y="292" width="16" height="22" fill="none" stroke="#e8c46a" stroke-width="3"/>`+[250,330,370].map(y=>`<circle cx="140" cy="${y}" r="3.5" fill="${d}"/><circle cx="160" cy="${y}" r="3.5" fill="${d}"/>`).join(''),
 cardigan:(h,d,l)=>sleeve(d,27)+sleeve(h,24)+MIR(P('M108 192 Q126 186 140 190 L140 318 L114 318 Q118 270 112 240 Z',h,`stroke="${d}" stroke-width="2"`)+[220,250,280].map(y=>`<circle cx="134" cy="${y}" r="3" fill="#fff"/>`).join(''))+MIR(SL('M91 336 L89 344',d,24)),
 jaqJeans:(h,d,l)=>sleeve(d,28)+sleeve(h,25)+MIR(P('M106 190 Q128 184 146 188 L146 308 L114 308 Q118 270 110 244 Z',h,`stroke="${d}" stroke-width="2"`)+P('M118 222 L138 222 L138 240 L118 240 Z','none',`stroke="#f6c66b" stroke-width="1.6" stroke-dasharray="3 2"`)+P('M128 186 L146 218 L146 196 Z',d))+MIR(SL('M91 336 L89 344',d,26)),
 estola:(h,d)=>{let o='';for(let i=0;i<=16;i++){const t=i/16,x=96+t*108,y=214+Math.sin(t*Math.PI)*-30+8;o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="${i%2?h:'#f3eefc'}"/>`}
  return MIR(`<circle cx="98" cy="232" r="14" fill="${h}"/><circle cx="97" cy="252" r="13" fill="#f3eefc"/>`)+o+star(126,204,4,'#bfe6ff')+star(176,206,4,'#bfe6ff')},
 // sapatos
 chinelo:h=>MIR(`<ellipse cx="134" cy="588" rx="15" ry="5" fill="${h}"/>`+SL('M127 577 L134 584 L141 577',shade(h,-.3),3)),
 sandalia:h=>MIR(`<ellipse cx="134" cy="588" rx="15" ry="5" fill="${shade(h,-.25)}"/>`+SL('M122 578 L146 578 M124 584 L145 584 M124 566 L145 566',h,3.5)),
 tenis:(h,d)=>MIR(P('M119 568 L147 568 Q152 580 151 588 L117 588 Q113 580 119 568 Z',h,`stroke="#ccc" stroke-width="1.5"`)+P('M116 584 L152 584 L152 592 L116 592 Z','#ff4fa3')+SL('M126 572 L140 572 M127 577 L141 577','#999',1.6)),
 sapatilha:(h,d)=>MIR(P('M120 574 Q134 568 148 574 Q152 586 146 590 L120 590 Q115 583 120 574 Z',h,`stroke="${d}" stroke-width="1.5"`)+`<circle cx="134" cy="574" r="3.5" fill="${d}"/>`),
 botaNeve:(h,d)=>MIR(P('M117 524 L151 524 L151 572 Q156 582 154 594 L113 594 Q111 576 117 566 Z',h,`stroke="#c9c4e8" stroke-width="2"`)+P('M112 588 L155 588 L155 596 L112 596 Z','#9a8fc9')+[118,126,134,142,150].map(x=>`<circle cx="${x}" cy="522" r="6" fill="#fff"/>`).join('')),
 botaTrilha:(h,d,l)=>MIR(P('M119 538 L149 538 L150 574 Q155 584 153 594 L115 594 Q113 578 119 570 Z',h,`stroke="${d}" stroke-width="2"`)+P('M113 588 L154 588 L154 597 L113 597 Z','#3a2a20')+SL('M126 548 L142 548 M126 558 L142 558 M126 568 L142 568','#ffd84d',2)),
 botaCano:(h,d,l)=>MIR(P('M118 468 L150 468 L149 574 Q154 584 152 594 L115 594 Q114 578 118 570 Z',h,`stroke="${d}" stroke-width="2"`)+P('M118 468 L150 468 L150 478 L118 478 Z',l)+P('M126 594 L134 594 L133 600 L126 600 Z',d)),
 salto:(h,d)=>MIR(P('M120 579 L118 598 L124 598 L127 586 Z',d)+P('M121 571 Q134 565 146 571 L153 588 L141 590 L124 586 Z',h)),
};
const ACC={
 chapeu:(h,d)=>`<ellipse cx="150" cy="74" rx="90" ry="17" fill="${h}" stroke="${d}" stroke-width="2"/>`+P('M112 74 Q114 28 150 28 Q186 28 188 74 Z',h,`stroke="${d}" stroke-width="2"`)+P('M113 62 Q150 70 187 62 L188 74 Q150 82 112 74 Z','#ff4fa3')+flower(178,68,6,'#fff'),
 bone:(h,d)=>P('M104 84 Q106 38 150 38 Q194 38 196 84 Q150 74 104 84 Z',h,`stroke="${d}" stroke-width="2"`)+P('M150 80 Q198 74 218 90 Q192 96 150 88 Z',d)+`<circle cx="150" cy="40" r="5" fill="${d}"/>`,
 gorro:(h,d,l)=>P('M100 94 Q98 30 150 30 Q202 30 200 94 Z',h)+[118,134,150,166,182].map(x=>SL(`M${x} 44 L${x} 84`,d,2.5)).join('')+`<rect x="98" y="80" width="104" height="20" rx="9" fill="${d}"/><circle cx="150" cy="26" r="15" fill="#fff"/>`,
 boina:(h,d)=>`<ellipse cx="156" cy="60" rx="56" ry="20" fill="${h}" transform="rotate(-8 156 60)"/><ellipse cx="156" cy="66" rx="50" ry="8" fill="${d}" transform="rotate(-8 156 66)"/>`+SL('M156 40 L160 32',d,4),
 flores:()=>{let o='';for(let i=0;i<9;i++){const a=Math.PI*(1.08+i*.105);o+=flower(150+Math.cos(a)*50,104+Math.sin(a)*50,7,['#ff8cc6','#fff','#ffd84d','#b48cff'][i%4],i%4==2?'#ff4fa3':'#ffd84d')}return o+SL('M104 80 Q150 40 196 80','#6fbf6f',3)},
 tiara:()=>SL('M108 82 Q150 54 192 82','#dfe8ff',5)+P('M128 66 L134 46 L142 62 L150 38 L158 62 L166 46 L172 66 Q150 58 128 66 Z','#eef4ff',`stroke="#a9c1e8" stroke-width="1.5"`)+`<circle cx="150" cy="52" r="4.5" fill="#ff4fa3"/><circle cx="135" cy="58" r="3" fill="#5aa9ff"/><circle cx="165" cy="58" r="3" fill="#5aa9ff"/>`+star(150,40,5,'#fff'),
 coroa:(h,d)=>P('M114 74 L120 30 L135 54 L150 20 L165 54 L180 30 L186 74 Q150 66 114 74 Z',h,`stroke="${d}" stroke-width="2"`)+`<circle cx="150" cy="56" r="6" fill="#d61f4a"/><circle cx="128" cy="62" r="4" fill="#3d4bff"/><circle cx="172" cy="62" r="4" fill="#3d4bff"/><circle cx="150" cy="20" r="4" fill="#fff"/><circle cx="120" cy="30" r="3.5" fill="#fff"/><circle cx="180" cy="30" r="3.5" fill="#fff"/>`+star(140,44,4,'#fff'),
 oculos:h=>MIR(`<rect x="114" y="106" width="32" height="25" rx="10" fill="${h}" opacity=".92"/>`+SL('M118 112 L126 108','#fff',2))+SL('M146 116 Q150 112 154 116',h,3)+MIR(SL('M114 114 L106 112',h,3)),
 oculosCor:h=>MIR(P('M130 132 L115 116 Q112 104 122 104 Q128 104 130 110 Q132 104 138 104 Q148 104 145 116 Z',h,'opacity=".9"')+P('M136 128 L144 117 Q146 110 140 109',h,'opacity="0"'))+SL('M146 112 Q150 108 154 112',h,3),
 goggle:(h,d)=>`<rect x="100" y="104" width="100" height="18" fill="#333"/><rect x="110" y="98" width="80" height="36" rx="16" fill="${h}" stroke="#333" stroke-width="4"/>`+SL('M120 108 L136 104','#fff',3),
 cachecol:(h,d)=>P('M126 178 Q150 196 174 178 L178 198 Q150 216 122 198 Z',h)+P('M154 200 L170 198 L174 266 L158 268 Z',h)+SL('M128 188 Q150 202 172 188','#ff4fa3',4)+SL('M157 236 L172 234','#ff4fa3',4)+SL('M160 268 L159 276 M165 268 L165 276 M170 267 L171 275',h,2),
 perolas:()=>{let o='';for(let i=0;i<=12;i++){const t=i/12,x=128+t*44,y=188+Math.sin(t*Math.PI)*22;o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="#fffaf0" stroke="#d9cdb8" stroke-width=".8"/>`}return o},
 lei:()=>{let o='';for(let i=0;i<=10;i++){const t=i/10,x=120+t*60,y=188+Math.sin(t*Math.PI)*44;o+=flower(+x.toFixed(1),+y.toFixed(1),5.5,['#ff8cc6','#ffd84d','#fff','#ff7a6b'][i%4])}return o},
 colarCor:h=>SL('M130 188 Q150 214 170 188','#ffd23f',1.6)+P('M150 222 L140 212 Q137 204 144 204 Q148 204 150 208 Q152 204 156 204 Q163 204 160 212 Z',h),
 bolsaPraia:(h,d)=>SL('M200 362 Q214 332 232 362','#c9a26b',4)+P('M194 360 L240 360 L236 404 L198 404 Z',h)+SL('M196 374 L238 374 M197 388 L237 388','#fff',4)+flower(217,382,5,'#ff4fa3'),
 clutch:(h,d)=>`<rect x="196" y="350" width="40" height="24" rx="7" fill="${h}" stroke="${d}" stroke-width="2"/>`+glit('M196 350 L236 350 L236 374 L196 374 Z','#fff',30,[196,350,40,24])+`<circle cx="216" cy="356" r="3" fill="#fff"/>`,
 guarda:(h,d)=>SL('M211 357 L224 560',`#555`,3)+P('M214 384 L238 520 L226 540 L212 400 Z',h,`stroke="${d}" stroke-width="2"`)+SL('M211 357 Q204 346 210 340',`#555`,3),
 mochila:(h,d)=>MIR(SL('M126 190 L128 300',d,8))+SL('M128 250 L172 250',d,5),
 cesta:(h,d)=>SL('M200 364 Q217 330 234 364','#b07a3a',4)+P('M194 366 L240 366 L234 398 L200 398 Z',h,`stroke="#b07a3a" stroke-width="2"`)+flower(204,362,5,'#ff8cc6')+flower(218,358,5,'#fff')+flower(232,362,5,'#ffd84d'),
 luvas:(h,d)=>MIR(`<circle cx="89" cy="357" r="13" fill="${h}"/><rect x="78" y="338" width="23" height="10" rx="4" fill="${d}"/><circle cx="80" cy="350" r="5" fill="${h}"/>`),
 luvasGala:h=>MIR(SL('M97 278 Q93 312 90 350',h,21)+`<circle cx="89" cy="357" r="11.5" fill="${h}"/>`),
 argola:h=>MIR(`<circle cx="105" cy="138" r="7" fill="none" stroke="${h}" stroke-width="2.6"/>`),
 brilhante:()=>MIR(star(105,134,5,'#bfe6ff',1)+`<circle cx="105" cy="134" r="2" fill="#fff"/>`),
};
const BACK={mochila:(h,d)=>`<rect x="108" y="196" width="84" height="130" rx="22" fill="${h}" stroke="${d}" stroke-width="3"/>`};

function hairSVG(k,h,front){const d=shade(h,-.25),l=shade(h,.3),cap=P('M103 118 Q101 54 150 54 Q199 54 197 118 Q190 82 150 78 Q110 82 103 118 Z',h);
 const curls=(pts,r)=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${h}" stroke="${d}" stroke-width="1.5"/>`).join('');
 if(!front)switch(k){
  case'liso':return P('M96 110 Q94 50 150 50 Q206 50 204 110 L212 300 Q150 318 88 300 Z',h)+SL('M186 120 L194 290',d,2);
  case'cacheado':{const p=[];for(let i=0;i<16;i++){const a=Math.PI*(.85+i*.085);p.push([150+Math.cos(a)*62,118+Math.sin(a)*62])}for(let y=150;y<=236;y+=22){p.push([92,y],[208,y],[104,y+10],[196,y+10])}return curls(p.map(([x,y])=>[+x.toFixed(1),+y.toFixed(1)]),20)}
  case'rabo':return P('M178 66 Q240 84 226 170 Q218 232 194 256 Q208 190 194 118 Z',h,`stroke="${d}" stroke-width="2"`)+SL('M200 100 Q216 160 204 230',l,2);
  case'coque':return `<circle cx="150" cy="44" r="25" fill="${h}" stroke="${d}" stroke-width="2"/>`+SL('M134 40 Q150 30 166 42',l,2);
  case'trancas':return '';
  case'chanel':return P('M94 110 Q92 48 150 48 Q208 48 206 110 L208 176 Q150 188 92 176 Z',h);
  case'afro':{let o=`<circle cx="150" cy="100" r="76" fill="${h}"/>`;for(let i=0;i<22;i++){const a=i*Math.PI*2/22;o+=`<circle cx="${(150+Math.cos(a)*74).toFixed(1)}" cy="${(100+Math.sin(a)*74).toFixed(1)}" r="16" fill="${h}"/>`}return o}
  case'sereia':return P('M96 110 Q94 50 150 50 Q206 50 204 110 Q222 180 204 240 Q224 300 202 384 Q150 398 98 384 Q76 300 96 240 Q78 180 96 110 Z',h)+SL('M190 140 Q204 200 192 250 Q210 310 194 370',l,2.5)+SL('M110 140 Q96 200 108 250 Q90 310 106 370',l,2.5);
 } else switch(k){
  case'liso':return P('M103 120 Q100 54 150 54 Q200 54 197 120 Q190 84 164 80 Q140 98 112 102 Q106 108 103 120 Z',h)+MIR(P('M103 112 Q96 170 102 222 L114 220 Q108 166 112 114 Z',h))+SL('M120 70 Q140 60 160 62',l,2.5);
  case'cacheado':{const p=[];for(let i=0;i<9;i++){const a=Math.PI*(1.1+i*.1);p.push([+(150+Math.cos(a)*46).toFixed(1),+(98+Math.sin(a)*40).toFixed(1)])}return cap+curls(p,13)+curls([[104,120],[196,120],[102,150],[198,150]],11)}
  case'rabo':return cap+SL('M150 56 Q140 70 132 84',d,2)+`<circle cx="186" cy="72" r="8" fill="#ff4fa3"/>`;
  case'coque':return cap+P('M128 66 Q150 58 172 66 L172 72 Q150 64 128 72 Z','#ff4fa3');
  case'trancas':{let o=cap;for(const s of[1,-1])for(let i=0;i<8;i++){const x=150-s*(44+ (i%2?4:0)),y=132+i*20;o+=`<ellipse cx="${x}" cy="${y}" rx="10" ry="12" fill="${h}" stroke="${d}" stroke-width="1.5"/>`}
   return o+MIR(`<circle cx="104" cy="296" r="6" fill="#ff4fa3"/>`)}
  case'chanel':return P('M103 120 Q99 52 150 50 Q201 52 197 120 L195 98 Q150 90 105 98 Z',h)+MIR(P('M100 104 L96 172 L110 172 L108 110 Z',h));
  case'afro':return P('M106 104 Q110 60 150 58 Q190 60 194 104 Q170 80 150 80 Q130 80 106 104 Z',h);
  case'sereia':return P('M103 120 Q100 54 150 54 Q200 54 197 120 Q186 82 150 82 Q120 84 103 120 Z',h)+MIR(P('M103 112 Q94 160 104 200 Q96 240 104 270 L114 266 Q108 236 114 200 Q106 160 112 114 Z',h))+star(178,72,7,'#ffd23f',0);
 }return ''}

const byId={};ITEMS.forEach(i=>byId[i.id]=i);
function itemDraw(it,k){const d=shade(it.h,-.22),l=shade(it.h,.35);return (D[it.k]||ACC[it.k])(it.h,d,l,k)}
function face(lk,k,thin){const e=EYES[lk.eye].h,hc=HAIRCOLORS[lk.hc].h,w=lk.w,g=c=>w[c]&&byId[w[c]];let o='';
 o+=MIR(`<ellipse cx="106" cy="122" rx="7" ry="10" fill="${k}"/>`);
 o+=`<ellipse cx="150" cy="112" rx="${thin}" ry="50" fill="${k}"/>`;
 if(g('shadow'))o+=MIR(P('M119 113 Q132 97 145 113 Q132 105 119 113 Z',g('shadow').h,'opacity=".8"'));
 o+=MIR(SL('M120 96 Q132 89 143 95',shade(hc,-.1),3.5));
 o+=MIR(`<ellipse cx="132" cy="119" rx="10.5" ry="12" fill="#fff"/><circle cx="132" cy="121" r="7.6" fill="${e}"/><circle cx="132" cy="121" r="3.8" fill="#1a0f0a"/><circle cx="135" cy="117" r="2.4" fill="#fff"/><circle cx="129" cy="124" r="1.2" fill="#fff"/>`+SL('M120 114 Q132 102 144 113','#2a1a12',3)+SL('M121 112 L116 107 M124 108 L121 103','#2a1a12',2));
 o+=SL('M148 130 Q150 135 154 131',shade(k,-.28),2.5);
 const bl=g('blush');o+=MIR(`<ellipse cx="122" cy="139" rx="9" ry="5.5" fill="${bl?bl.h:'#ff9fb5'}" opacity="${bl?.6:.25}"/>`);
 const lp=g('lip');o+=lp?P('M139 145 Q145 140 150 143 Q155 140 161 145 Q150 157 139 145 Z',lp.h)+SL('M140 145.5 Q150 149 160 145.5',shade(lp.h,-.3),1.2)+(lp.tag?`<ellipse cx="146" cy="150" rx="3" ry="1.4" fill="#fff" opacity=".8"/>`:''):SL('M140 145 Q150 154 160 145','#c4566e',3);
 const sp=g('spark');if(sp)o+=sp.k=='estrelas'?star(114,128,4,'#ffd23f')+star(186,128,4,'#ffd23f')+star(180,141,3,'#fff')+star(120,141,3,'#fff'):MIR(P('M118 134 L114 130 Q113 126 116 126 Q118 126 118 128 Q118 126 120 126 Q123 126 122 130 Z','#ff4fa3'));
 return o}

/* lk: {skin,body,hair,hc,eye,w:{cat:id}} */
function dollSVG(lk){const k=SKINS[lk.skin].h,ks=shade(k,-.12),s=BODIES[lk.body].s,hc=HAIRCOLORS[lk.hc].h,hk=HAIRS[lk.hair].k,w=lk.w,g=c=>w[c]&&byId[w[c]];
 const T=`matrix(${s} 0 0 1 ${(150-150*s).toFixed(2)} 0)`;let o=hairSVG(hk,hc,0);
 const hd=g('hand');if(hd&&BACK[hd.k])o+=`<g transform="${T}">${BACK[hd.k](hd.h,shade(hd.h,-.22))}</g>`;
 o+=`<rect x="139" y="150" width="22" height="46" rx="9" fill="${ks}"/>`;
 let b=MIR(P('M113 328 L149 328 L147 450 L143 572 L125 572 L119 450 Z',k)+`<ellipse cx="134" cy="579" rx="13" ry="8" fill="${k}"/>`+SL(ARM,k,20)+`<circle cx="89" cy="357" r="10.5" fill="${k}"/>`);
 b+=P('M108 192 Q150 180 192 192 L187 240 Q178 270 181 296 Q191 318 190 336 L110 336 Q109 318 119 296 Q122 270 113 240 Z',k);
 b+=MIR(SL('M128 470 Q134 474 140 470',ks,1.5));
 const top=g('top'),bot=g('bot'),dr=g('dress');
 if(!dr&&!(top&&bot))b+=P('M114 206 Q150 214 186 206 L186 240 Q178 270 181 296 Q191 318 189 338 Q150 352 111 338 Q109 318 119 296 Q122 270 114 240 Z','#f1e4f7')+MIR(SL('M122 206 L126 192','#f1e4f7',4));
 for(const c of['bot','top','dress','shoe','out','glove'])if(g(c))b+=itemDraw(g(c),k);
 if(hd)b+=ACC[hd.k](hd.h,shade(hd.h,-.22),shade(hd.h,.3));
 o+=`<g transform="${T}">${b}</g>`;
 if(g('neck'))o+=itemDraw(g('neck'),k);
 o+=face(lk,k,s>1.1?47:s<.9?42:44);
 o+=hairSVG(hk,hc,1);
 for(const c of['eye','ear','head'])if(g(c))o+=itemDraw(g(c),k);
 return o}

const THUMB={top:'92 172 116 140',bot:'86 282 128 300',dress:'56 180 188 420',out:'78 166 144 280',shoe:'104 450 92 156',head:'52 14 196 104',eye:'94 86 112 60',neck:'104 166 92 116',hand:'150 300 110 270',glove:'60 260 180 120',ear:'92 106 116 48'};
const THUMBK={perolas:'116 176 68 56',colarCor:'122 180 56 52',lei:'106 176 88 70',tiara:'100 30 100 64',coroa:'106 12 88 72',flores:'94 40 112 70',bolsaPraia:'188 326 58 84',clutch:'190 340 52 44',cesta:'188 326 58 80',guarda:'186 334 64 230'};
const FACEBOX='96 54 108 112';
function thumbSVG(it,lk){const k=SKINS[lk.skin].h;
 if(['lip','blush','shadow','spark'].includes(it.c)){const t={...lk,w:{...lk.w,[it.c]:it.id}};return `<svg viewBox="${FACEBOX}">${face(t,k,44)}</svg>`}
 if(BACK[it.k])return `<svg viewBox="96 180 108 156">${BACK[it.k](it.h,shade(it.h,-.22))}${itemDraw(it,k)}</svg>`;
 let inner=itemDraw(it,k);
 if(it.c=='glove')inner=MIR(`<circle cx="89" cy="357" r="10" fill="${k}"/>`)+inner;
 if(it.c=='eye'||it.c=='ear')inner=`<ellipse cx="150" cy="112" rx="44" ry="50" fill="${k}"/>`+MIR(`<ellipse cx="106" cy="122" rx="7" ry="10" fill="${k}"/>`)+inner;
 return `<svg viewBox="${THUMBK[it.k]||THUMB[it.c]}">${inner}</svg>`}
function headThumb(lk,hair){const k=SKINS[lk.skin].h,hc=HAIRCOLORS[lk.hc].h,hk=HAIRS[hair].k;
 return `<svg viewBox="56 14 188 220">${hairSVG(hk,hc,0)}<rect x="139" y="150" width="22" height="46" rx="9" fill="${shade(k,-.12)}"/>${face({...lk,w:{}},k,44)}${hairSVG(hk,hc,1)}</svg>`}
