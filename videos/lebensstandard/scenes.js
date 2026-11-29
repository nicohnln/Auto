/* "Warum manche trotz gutem Gehalt niemals reich werden" – Millionärs Edition Nr. 9, Mono-Stil, ohne Voice-over (Kurzformat)
   (t = Sekunden seit Segmentstart, d = Segmentdauer, S = Segment, h = Helfer) -> SVG-String */
const GY=1150;
const pop=(k)=>E.outBack(clamp(k,0,1));
const eur=v=>fmtVal(v,'int')+' €';
const arrowR=(x,y,w,k=1)=>`<g opacity="${k}"><line x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="${MW}" stroke-width="5"/><path d="M${x+w+4},${y} l-22,-14 v28Z" fill="${MW}"/></g>`;
const wallet=(s=1)=>`<g transform="scale(${s})" fill="none" stroke="${MW}" stroke-width="4" stroke-linejoin="round"><rect x="-60" y="-40" width="120" height="80" rx="12"/><path d="M20,-14 H60 V14 H20 Q8,14 8,0 Q8,-14 20,-14Z"/><circle cx="26" cy="0" r="4" fill="${MW}"/></g>`;
const bag=(s=1)=>`<g transform="scale(${s})" fill="none" stroke="${MW}" stroke-width="4" stroke-linejoin="round"><path d="M-40,-20 H40 L46,48 H-46Z"/><path d="M-18,-20 V-34 Q0,-56 18,-34 V-20"/></g>`;
const board=(x,y,txt,dir,o={})=>{ const w=300,hh=86, c=o.dim?MG:MW; const p=dir<0?`M${x-w/2},${y} L${x-w/2+34},${y-hh/2} H${x+w/2} V${y+hh/2} H${x-w/2+34}Z`:`M${x+w/2},${y} L${x+w/2-34},${y-hh/2} H${x-w/2} V${y+hh/2} H${x+w/2-34}Z`;
  return `<g opacity="${o.op??1}"><path d="${p}" fill="#050505" stroke="${c}" stroke-width="4" stroke-linejoin="round" ${o.dim?'':'filter="url(#glowS)"'}/>${MT(x+(dir<0?14:-14),y+14,txt,{size:40,w:700,fill:o.dim?'#9a9a9a':MW})}</g>`; };

const SCENES={
hook(t,d,S,h){
  const ni=h.wt('nie'), me=h.wt('merken'), k=E.inOut(h.p(t,0.2,ni+0.3));
  let s=MT(540,520,'Gutes Gehalt. Nie reich?',{size:56,w:700,glow:true,op:E.out(h.p(t,0,0.3))});
  s+=mGround(GY)+mPerson(270,GY,1.0,{lit:false});
  s+=mNumber(690,760,'Gehalt',eur(Math.round((3000+2500*k)/100)*100),{size:80});
  s+=mNumber(690,990,'Vermögen','0 €',{size:80,fill:'#9a9a9a'});
  if(t>me-0.1) s+=mPill(270,800,'Unbemerkt',{outline:true,s:pop(h.p(t,me-0.1,me+0.25))});
  return s;
},
steps(t,d,S,h){
  const rows=[['mehr','auto',620,MI.car(1.3),'Besseres Auto','Mehr Gehalt'],['noch','wohnung',900,MI.house(1.3),'Teurere Wohnung','Noch mehr Gehalt']];
  let s='';
  rows.forEach(([w1,w2,y,art,lab,pl])=>{ const k1=h.p(t,h.wt(w1)-0.15,h.wt(w1)+0.2), k2=h.p(t,h.wt(w2)-0.2,h.wt(w2)+0.2);
    if(k1>0) s+=mPill(270,y,pl,{s:pop(k1),size:24});
    if(k2>0) s+=arrowR(450,y,120,E.out(k2))+mCard(790,y,300,210,G(art,{y:-20})+MCAPS(0,80,lab,{size:17,ls:3,fill:MW}),{s:pop(k2)}); });
  return s;
},
zero(t,d,S,h){
  const ni=h.wt('nichts'), k=h.p(t,ni,ni+0.4);
  let s=mGround(GY)+mPerson(540,GY,1.0,{lit:false})+G(wallet(1.8),{x:540,y:800,s:1+0.06*h.pulse(t,'nichts',0.4)});
  if(k>0) s+=mX(650,740,1.2*E.outBack(k));
  return s;
},
point(t,d,S,h){
  const sc=h.wt('schneller'), k=E.inOut(h.p(t,0.2,d-0.3));
  const x0=170,y0=1080,w=740,hh=480; let a='',b='';
  for(let i=0;i<=40;i++){ const f=i/40; if(f>k) break; a+=(i?' L':'M')+`${x0+f*w},${y0-Math.pow(f,1.5)*hh}`; b+=(i?' L':'M')+`${x0+f*w},${y0-f*0.18*hh}`; }
  let s=`<line x1="${x0}" y1="${y0}" x2="${x0+w}" y2="${y0}" stroke="#555" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0-hh-30}" stroke="#555" stroke-width="2"/>`;
  s+=`<path d="${a}" stroke="${MW}" stroke-width="6" fill="none" filter="url(#glowS)"/><path d="${b}" stroke="#8c8c8c" stroke-width="6" fill="none" stroke-dasharray="14 10"/>`;
  const ex=x0+k*w;
  s+=MCAPS(Math.min(ex,860),y0-Math.pow(k,1.5)*hh-24,'Lebensstandard',{size:18,fill:MW,anchor:'end',op:E.out(h.p(t,0.6,1))});
  s+=MCAPS(Math.min(ex,860),y0-k*0.18*hh-24,'Vermögen',{size:18,fill:'#9a9a9a',anchor:'end',op:E.out(h.p(t,sc,sc+0.4))});
  s+=MCAPS(910,1120,'Gehalt',{size:18,anchor:'end'});
  return s;
},
others(t,d,S,h){
  const fr=h.wt('freiheit'), si=h.wt('sie'), kL=E.out(h.p(t,0.05,0.4)), kR=E.out(h.p(t,si-0.2,si+0.3));
  let s=mDivider(540,430,1220)+mGround(GY,{x1:520})+mGround(GY,{x0:560});
  s+=MCAPS(270,470,'Andere',{size:22,fill:MW,op:kL})+MCAPS(810,470,'Sie',{size:22,op:kR});
  s+=mPerson(200,GY,0.85,{op:kL})+G(MI.safe(1,E.inOut(h.p(t,0.3,fr+0.3))),{x:390,y:GY-100,s:1.2,op:kL});
  if(t>fr-0.2) s+=mPill(270,700,'Freiheit',{s:pop(h.p(t,fr-0.2,fr+0.2))});
  if(kR>0){ s+=mPerson(720,GY,0.85,{lit:false})+G(bag(1.1),{x:880,y:GY-60,s:kR})+G(MI.car(0.9),{x:880,y:GY-200,s:pop(h.p(t,si,si+0.3))});
    s+=mPill(810,700,'Teurerer Alltag',{outline:true,s:pop(h.p(t,h.wt('alltag')-0.2,h.wt('alltag')+0.2))}); }
  return s;
},
end(t,d,S,h){
  const fr=h.wt('frei'), le=h.wt('leben');
  let s;
  s=mGround(GY)+mPerson(330,GY,1.1);
  s+=`<line x1="760" y1="${GY}" x2="760" y2="640" stroke="${MW}" stroke-width="6"/>`;
  s+=board(760,700,'Frei',-1,{op:E.out(h.p(t,fr-0.2,fr+0.2))});
  s+=board(760,830,'Teurer',1,{dim:true,op:E.out(h.p(t,le-0.3,le+0.1))});
  return s;
},
};
