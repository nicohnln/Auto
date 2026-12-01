/* "Niemand interessiert sich für deine Ausreden" – Millionärs Edition Nr. 14, Mono-Stil, ohne Voice-over
   Schnelle Schnitte: ein Satz = eine Szene, Einblendungen 0,15–0,2 s.
   (t = Sekunden seit Segmentstart, d = Segmentdauer, S = Segment, h = Helfer) -> SVG-String */
const GY=1150;
const pop=(k)=>E.outBack(clamp(k,0,1));
const IN=0.18; // Standard-Einblenddauer (schnell)
const fin=(t,a)=>clamp((t-a)/IN,0,1);
const flag=(s=1)=>`<g transform="scale(${s})" filter="url(#glowS)"><path d="M0,0 V-110" stroke="${MW}" stroke-width="5"/><path d="M0,-110 L64,-90 L0,-70Z" fill="${MW}"/></g>`;
const clock=(x,y,r,t,o={})=>`<g transform="translate(${x},${y})" opacity="${o.op??1}"><circle r="${r}" fill="#050505" stroke="${MW}" stroke-width="${r*0.07}" filter="url(#glowS)"/><path d="M0,0 V${-r*0.62}" stroke="${MW}" stroke-width="${r*0.05}" stroke-linecap="round" transform="rotate(${t*400})"/><path d="M0,0 V${-r*0.42}" stroke="${MW}" stroke-width="${r*0.07}" stroke-linecap="round" transform="rotate(${t*33})"/><circle r="${r*0.07}" fill="${MW}"/></g>`;
const paper=(x,y,rot,lab,o={})=>`<g transform="translate(${x},${y}) rotate(${rot}) scale(${o.s??1})" opacity="${o.op??1}"><rect x="-110" y="-70" width="220" height="140" rx="8" fill="#050505" stroke="${MG}" stroke-width="3"/>${MT(0,-12,'Ausrede',{size:30,w:700,fill:'#bdbdbd'})}${MCAPS(0,32,lab,{size:15,ls:2,fill:'#8c8c8c'})}</g>`;
const strike=(x,y,w,k)=>k>0?`<line x1="${x-w/2}" y1="${y}" x2="${x-w/2+w*k}" y2="${y}" stroke="${MW}" stroke-width="6"/>`:'';
const sGlobe=(x,y,r,t)=>{ let g=`<g transform="translate(${x},${y})"><circle r="${r}" fill="#050505" stroke="${MW}" stroke-width="5" filter="url(#glowS)"/>`;
  for(let i=0;i<4;i++){ const ph=((t*0.9+i/4)%1), rx=Math.abs(Math.cos(ph*Math.PI))*r; g+=`<ellipse rx="${rx}" ry="${r}" fill="none" stroke="${MG}" stroke-width="2"/>`; }
  return g+`<path d="M${-r},0 H${r} M${-r*0.87},${-r*0.5} H${r*0.87} M${-r*0.87},${r*0.5} H${r*0.87}" stroke="${MG}" stroke-width="2"/></g>`; };

const SCENES={
hook(t,d,S,h){
  const au=h.wt('ausreden'), k=fin(t,au);
  let s=MT(540,520,'Deine Ausreden?',{size:64,w:700,glow:true,op:fin(t,0)});
  s+=paper(420,820,-8,'Keine Zeit',{s:pop(fin(t,0.05))})+paper(640,780,6,'Zu müde',{s:pop(fin(t,0.2))})+paper(530,900,-2,'Morgen',{s:pop(fin(t,0.35))});
  if(k>0) s+=`<g transform="translate(540,840) rotate(-12) scale(${1.6-0.6*pop(k)})" opacity="${k}"><rect x="-200" y="-60" width="400" height="120" rx="12" fill="none" stroke="${MW}" stroke-width="8" filter="url(#glowS)"/>${MT(0,24,'EGAL',{size:76,w:700,ls:12})}</g>`;
  return s;
},
ex1(t,d,S,h){
  const ze=h.wt('zeit'), k=fin(t,ze);
  let s=clock(540,800,170,t,{op:fin(t,0)});
  s+=mPill(540,1080,'Keine Zeit',{outline:true,size:30,s:pop(fin(t,0.05))})+strike(540,1080,250,k);
  return s;
},
ex2(t,d,S,h){
  const au=h.wt('aufgegeben'), k=E.inOut(clamp((t-au+0.1)/0.35,0,1));
  let s=mGround(GY)+mPerson(380,GY,1.0,{lit:false,op:fin(t,0)});
  s+=`<g transform="translate(700,${GY}) rotate(${-80*k})">${flag(1.4)}</g>`;
  s+=mPill(540,560,'Aufgegeben',{outline:true,size:30,s:pop(fin(t,0.05))})+strike(540,560,270,fin(t,au+0.1));
  return s;
},
ex3(t,d,S,h){
  const ve=h.wt('verschiebst'), k=E.inOut(clamp((t-ve+0.2)/0.6,0,1));
  let s=mGround(GY)+mTimeline(540,1000,760,['Heute','Morgen','Nächste Woche','Irgendwann'],k*1);
  s+=G(flag(1.0),{x:lerp(160,900,k),y:930,op:fin(t,0)});
  s+=mPill(540,560,'Verschoben',{outline:true,size:30,s:pop(fin(t,0.05))})+strike(540,560,270,fin(t,ve+0.4));
  return s;
},
world(t,d,S,h){
  const ni=h.wt('nicht'), k=fin(t,ni);
  let s=sGlobe(540,800,230,t*(1+3*k));
  for(let i=0;i<6;i++){ const yy=600+i*80, off=((t*900+i*140)%1200)-100; s+=`<line x1="${off}" y1="${yy}" x2="${off+120}" y2="${yy}" stroke="${MW}" stroke-width="3" opacity="${0.25*k}"/>`; }
  if(k>0) s+=mPill(540,1120,'Wartet nicht',{s:pop(k),size:30});
  return s;
},
others(t,d,S,h){
  const ba=h.wt('bauen'), kR=fin(t,ba-0.1);
  let s=mDivider(540,430,1220)+mGround(GY,{x1:520})+mGround(GY,{x0:560});
  s+=MCAPS(270,470,'Du',{size:22,op:fin(t,0)})+MCAPS(810,470,'Andere',{size:22,fill:MW,op:kR});
  s+=mPerson(270,GY,0.95,{lit:false})+G(mCloud(0,0,0.55,MT(0,26,'?',{size:90,w:700,fill:MG})),{x:270,y:760,s:pop(fin(t,0.05))*(1+0.05*Math.sin(t*5))});
  s+=mPerson(700,GY,0.85,{op:0.3+0.7*kR});
  for(let i=0;i<6;i++){ const a=ba+i*0.28, k=fin(t,a); if(k>0) s+=`<rect x="780" y="${GY-52-i*54}" width="200" height="48" rx="6" fill="#050505" stroke="${MW}" stroke-width="3" filter="url(#glowS)" opacity="${k}" transform="translate(0,${(1-E.out(k))*-40})"/>`; }
  return s;
},
chances(t,d,S,h){
  const ch=h.wt('chancen'), k=clamp((t-ch+0.3)/0.6,0,1);
  const r=rng(7); const lit=[...Array(42)].map(()=>r());
  let s=mDots(540,820,7,6,110,(c,rr)=>lit[rr*7+c]<k*0.9);
  for(let rr=0;rr<6;rr++)for(let c=0;c<7;c++){ const q=clamp((k*0.9-lit[rr*7+c])*8,0,1); if(q>0) s+=`<circle cx="${540+(c-3)*110}" cy="${820+(rr-2.5)*110}" r="${20*E.outBack(q)}" fill="${MW}" filter="url(#glowS)"/>`; }
  if(t>ch-0.1) s+=mPill(540,455,'Genug Chancen',{s:pop(fin(t,ch-0.1)),size:30});
  return s;
},
waited(t,d,S,h){
  const ge=h.wt('gewartet'), be=h.wt('bereit'), f=Math.min(0.99,E.out(clamp((t-0.05)/(be-0.05),0,1))*0.99);
  let s=mGround(GY)+mPerson(260,GY,0.95,{lit:false});
  s+=MCAPS(620,700,'Bereit?',{size:24,fill:MW,op:fin(t,0)});
  s+=`<rect x="420" y="760" width="400" height="56" rx="28" fill="none" stroke="${MW}" stroke-width="4" filter="url(#glowS)"/><rect x="430" y="770" width="${380*f}" height="36" rx="18" fill="${MW}"/>`;
  s+=MT(620,890,Math.round(f*100)+' %',{size:56,w:700,glow:true});
  if(t>be) s+=MCAPS(620,960,'Hängt fest',{size:20,op:0.5+0.5*Math.sin(t*10)});
  return s;
},
end(t,d,S,h){
  const so=h.wt('sondern'), ak=h.wt('akzeptieren'), k=clamp((t-so)/0.25,0,1);
  let s=mGround(GY)+mSpot(540,GY,280,460,0.4+0.6*k)+mStage(540,GY,130)+mPerson(540,GY,1.15,{lit:k>0.5});
  [[300,900,-10],[790,860,8],[560,700,-4]].forEach(([x,y,rot],i)=>{ const fk=clamp((t-ak+0.3-i*0.12)/0.4,0,1); if(fk<1) s+=paper(x,y+fk*500,rot+fk*40,['Keine Zeit','Zu müde','Morgen'][i],{s:0.7,op:(1-fk)*(t<so?0.5:0.8)}); });
  return s;
},
};
