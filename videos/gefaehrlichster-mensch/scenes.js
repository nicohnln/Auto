/* "Der gefährlichste Mensch ist nicht der mit Geld" – Millionärs Edition Nr. 8, Mono-Stil, ohne Voice-over (Kurzformat)
   (t = Sekunden seit Segmentstart, d = Segmentdauer, S = Segment, h = Helfer) -> SVG-String */
const GY=1150;
const pop=(k)=>E.outBack(clamp(k,0,1));
const shirt=(s=1)=>`<g transform="scale(${s})" fill="none" stroke="${MW}" stroke-width="4" stroke-linejoin="round"><path d="M-22,-44 L-60,-26 L-48,4 L-34,-2 V46 H34 V-2 L48,4 L60,-26 L22,-44 Q0,-26 -22,-44Z"/><path d="M-10,-6 h20"/></g>`;
const heart=(s=1)=>`<g transform="scale(${s})"><path d="M0,40 C-60,0 -54,-44 -22,-44 C-8,-44 0,-34 0,-24 C0,-34 8,-44 22,-44 C54,-44 60,0 0,40Z" fill="none" stroke="${MW}" stroke-width="4" stroke-linejoin="round"/></g>`;
const coinStack=(x,y,n,op=1)=>{ let g=''; for(let i=0;i<n;i++) g+=`<ellipse cx="${x}" cy="${y-i*18}" rx="48" ry="13" fill="#050505" stroke="${MW}" stroke-width="3" opacity="${op}"/>`; return g; };
const sPhone=(x,y,s,o={})=>`<g transform="translate(${x},${y}) scale(${s})" opacity="${o.op??1}"><rect x="-22" y="-38" width="44" height="76" rx="8" fill="#050505" stroke="${MG}" stroke-width="3"/>${heart(0.28).replace(MW,MG)}</g>`;

const SCENES={
hook(t,d,S,h){
  const ni=h.wt('nicht'), so=h.wt('sondern'), kx=h.p(t,ni,ni+0.3), ks=h.p(t,so-0.15,so+0.35);
  let s=mGround(GY);
  if(ks<1){ const op=1-ks;
    s+=G(coinStack(0,0,9)+coinStack(110,0,6)+coinStack(-110,0,5),{x:300,y:GY-14,op})+mPerson(620,GY,1.0,{lit:false,op});
    s+=MCAPS(540,470,'Der gefährlichste Mensch',{size:22,op:op*E.out(h.p(t,0,0.3))})+MT(540,550,'Der mit dem meisten Geld?',{size:52,w:700,glow:true,op:op*E.out(h.p(t,0.05,0.35))});
    if(kx>0) s+=mX(620,GY-330,1.5*pop(kx),{op}); }
  if(ks>0) s+=mSpot(540,GY,300,520,ks)+mStage(540,GY,140)+mPerson(540,GY,1.25,{op:ks});
  return s;
},
items(t,d,S,h){
  const items=[['auto',230,MI.car(1.6),'Teures Auto'],['designerklamotten',540,shirt(1.3),'Designer'],['anerkennung',850,heart(1.2),'Likes']];
  let s=mGround(GY)+mPerson(540,GY,0.9);
  items.forEach(([w,x,art,lab])=>{ const tw=h.wt(w), k=E.out(h.p(t,tw-0.3,tw+0.1)), kx=h.p(t,tw+0.2,tw+0.5);
    s+=mCard(x,680,260,300,G(art,{y:-20,op:k>0?1:0.3})+MCAPS(0,118,lab,{size:18,ls:3,fill:MW}),{s:0.85+0.15*pop(k),op:0.2+0.8*k,dim:kx>0.5});
    if(kx>0) s+=mX(x+100,560,1.0*pop(kx)); });
  s+=MCAPS(540,460,'Braucht er nicht',{size:22,fill:MW,op:E.out(h.p(t,h.wt('auto')+0.2,h.wt('auto')+0.6))});
  return s;
},
others(t,d,S,h){
  const ba=h.wt('baut'), kR=E.out(h.p(t,ba-0.2,ba+0.3));
  let s=mDivider(540,430,1220)+mGround(GY,{x1:520})+mGround(GY,{x0:560});
  s+=MCAPS(270,470,'Andere',{size:22})+MCAPS(810,470,'Er',{size:22,fill:MW,op:kR});
  [[170,0],[290,1],[410,2]].forEach(([x,i])=>{ s+=mPerson(x,GY,0.62,{lit:false})+sPhone(x+34,GY-120,0.9,{op:E.out(h.p(t,0.1+i*0.15,0.4+i*0.15))}); });
  for(let i=0;i<5;i++){ const p=((t*0.7)+i/5)%1; s+=G(heart(0.35),{x:150+i*60,y:GY-300-p*260,op:(1-p)*0.6}); }
  s+=mPerson(720,GY,0.9,{op:0.3+0.7*kR});
  for(let i=0;i<4;i++){ const k=h.p(t,ba+i*0.35,ba+0.3+i*0.35); if(k>0) s+=`<rect x="800" y="${GY-56-i*58}" width="190" height="52" rx="6" fill="#050505" stroke="${MW}" stroke-width="3" filter="url(#glowS)" opacity="${k}" transform="translate(0,${(1-E.out(k))*-50})"/>`; }
  return s;
},
three(t,d,S,h){
  const rows=[['vergleicht','Vergleicht sich'],['prahlt','Prahlt'],['sucht','Sucht Bestätigung']];
  let s='';
  rows.forEach(([w,lab],i)=>{ const tw=h.wt(w), k=h.p(t,tw-0.25,tw+0.15), y=560+i*190;
    s+=mCard(540,y,720,140,MT(-260,16,lab,{size:44,w:600,anchor:'start',fill:k>0?MW:'#555'})+(k>0?`<line x1="-260" y1="2" x2="${-260+(lab.length*21.5)*E.out(h.p(t,tw,tw+0.3))}" y2="2" stroke="${MW}" stroke-width="5"/>`:'')+(k>0?mX(300,0,1.0*pop(k)):''),{dim:k<0.5}); });
  s+=MCAPS(540,430,'Er …',{size:22,fill:MW});
  return s;
},
end(t,d,S,h){
  const le=h.wt('lebst'), k=h.p(t,0,le);
  let s=mGround(GY)+mSpot(540,GY,300,520)+mStage(540,GY,140)+mPerson(540,GY,1.25);
  [['Was denken die?',250,820,0],['Bin ich genug?',830,760,1],['Likes?',300,620,2]].forEach(([txt,x,y,i])=>{ const op=clamp(1-k*1.4+i*0.15,0,1); if(op>0) s+=mPill(x,y-k*80,txt,{outline:true,op:op*0.7,size:20}); });
  return s;
},
};
