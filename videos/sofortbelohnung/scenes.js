/* "Der psychologische Trick, der dich davon abhält, reich zu werden" – Millionärs Edition Nr. 11, Mono-Stil, ohne Voice-over
   (t = Sekunden seit Segmentstart, d = Segmentdauer, S = Segment, h = Helfer) -> SVG-String */
const GY=1150;
const pop=(k)=>E.outBack(clamp(k,0,1));
const brain=(s=1,o={})=>`<g transform="scale(${s})" fill="#050505" stroke="${o.col||MW}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${o.glow===false?'':'filter="url(#glowS)"'}>
  <path d="M0,-70 Q-30,-92 -58,-72 Q-96,-66 -92,-26 Q-118,0 -96,34 Q-96,74 -52,76 Q-26,98 0,78 Q26,98 52,76 Q96,74 96,34 Q118,0 92,-26 Q96,-66 58,-72 Q30,-92 0,-70Z"/>
  <path d="M0,-70 V78 M-58,-40 Q-30,-30 -40,0 Q-60,20 -30,40 M58,-40 Q30,-30 40,0 Q60,20 30,40 M-80,10 Q-64,0 -56,14 M80,10 Q64,0 56,14" fill="none"/></g>`;
const bag=(s=1)=>`<g transform="scale(${s})" fill="none" stroke="${MW}" stroke-width="4" stroke-linejoin="round"><path d="M-40,-20 H40 L46,48 H-46Z"/><path d="M-18,-20 V-34 Q0,-56 18,-34 V-20"/></g>`;
const smile=(s=1,o={})=>`<g transform="scale(${s})" fill="none" stroke="${o.col||MW}" stroke-width="4" stroke-linecap="round" ${o.glow?'filter="url(#glowS)"':''}><circle r="40"/><circle cx="-14" cy="-10" r="3" fill="${o.col||MW}"/><circle cx="14" cy="-10" r="3" fill="${o.col||MW}"/><path d="M-20,12 Q0,30 20,12"/></g>`;
const flag=(s=1)=>`<g transform="scale(${s})" filter="url(#glowS)"><path d="M0,0 V-110" stroke="${MW}" stroke-width="5"/><path d="M0,-110 L64,-90 L0,-70Z" fill="${MW}"/></g>`;
const arrowL=(x,y,w,k=1)=>`<g opacity="${k}"><line x1="${x}" y1="${y}" x2="${x-w}" y2="${y}" stroke="${MW}" stroke-width="5"/><path d="M${x-w-4},${y} l22,-14 v28Z" fill="${MW}"/></g>`;
const arrowR=(x,y,w,k=1)=>`<g opacity="${k}"><line x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="${MW}" stroke-width="5"/><path d="M${x+w+4},${y} l-22,-14 v28Z" fill="${MW}"/></g>`;

const SCENES={
hook(t,d,S,h){
  const ge=h.wt('gehirn'), re=h.wt('reich'), kr=h.p(t,re-0.3,re+0.2);
  let s=MT(540,520,'Dein Gehirn gegen dich?',{size:54,w:700,glow:true,op:E.out(h.p(t,0,0.3))});
  s+=G(brain(1.9),{x:540,y:820,s:(0.8+0.2*pop(h.p(t,0.1,0.5)))*(1+0.04*h.pulse(t,'gehirn',0.4))});
  // Münze fliegt aufs Gehirn zu und prallt ab
  if(t>ge){ const p=clamp((t-ge)/Math.max(0.3,re-ge),0,1), bx=lerp(980,720,p), by=lerp(640,760,p);
    s+=kr>0?mCoin(lerp(720,960,E.out(kr)),lerp(760,1100,E.out(kr)),1.0,{op:1-0.6*kr}):mCoin(bx,by,1.0); }
  if(kr>0) s+=mX(760,620,1.1*pop(kr));
  return s;
},
reward(t,d,S,h){
  const be=h.wt('belohnungen'), ka=h.wt('kaufst'), ze=h.wt('zehn'), zu=h.wt('zurückwerfen');
  const back=E.inOut(h.p(t,zu-0.2,zu+0.6));
  let s=mGround(GY)+mPerson(lerp(540,330,back),GY,1.0,{lit:back<0.5});
  if(t>be-0.2) s+=G(brain(0.7),{x:lerp(540,330,back),y:GY-330,s:pop(h.p(t,be-0.2,be+0.2))});
  if(t>ka-0.2) s+=G(bag(1.4),{x:780,y:GY-90,s:pop(h.p(t,ka-0.2,ka+0.2))});
  if(t>ze-0.2){ const rk=clamp((t-ze)/Math.max(0.5,zu-ze),0,1); s+=mRing(780,700,110,1-rk,{text:'10 Min',label:'Glücklich'})+G(smile(0.7,{glow:rk<0.8}),{x:780,y:470,op:1-rk}); }
  if(back>0) s+=arrowL(lerp(540,330,back)-90,GY-90,120,back)+MCAPS(lerp(540,330,back),GY+50,'Langfristig zurück',{size:18,op:back});
  return s;
},
twist(t,d,S,h){
  const je=h.wt('jetzt'), fu=h.wt('fünf'), kj=h.p(t,je-0.2,je+0.3), kf=h.p(t,fu-0.2,fu+0.3);
  let s=mDivider(540,560,1220);
  const k0=E.out(h.p(t,0.1,0.5));
  s+=MCAPS(270,640,'Jetzt',{size:24,fill:MW,op:k0})+MCAPS(810,640,'In 5 Jahren',{size:22,op:k0});
  const rL=(90+80*pop(kj))*k0, rR=(90-20*E.out(kf))*k0;
  s+=`<circle cx="270" cy="900" r="${rL}" fill="#050505" stroke="${kj>0.3?MW:MG}" stroke-width="${3+2*kj}" ${kj>0.3?'filter="url(#glowS)"':''}/>`+G(smile(0.9+0.9*pop(kj),{glow:kj>0.3,col:kj>0.3?MW:MG}),{x:270,y:900,op:k0});
  s+=`<circle cx="810" cy="900" r="${rR}" fill="#050505" stroke="${MG}" stroke-width="3"/>`+G(flag(0.6-0.12*kf),{x:800,y:935,op:0.7*k0});
  if(kf>0.5) s+=MCAPS(540,1240,'Fühlt sich größer an  ≠  ist größer',{size:18,fill:'#9a9a9a',op:E.out(h.p(t,fu+0.3,fu+0.8))});
  return s;
},
trade(t,d,S,h){
  const zu=h.wt('zukunft'), ei=h.wt('eintauschst'), k=E.out(h.p(t,zu-0.2,zu+0.2));
  let s=mGround(GY)+mPerson(540,GY,0.9,{lit:false});
  const cyc=t>zu?((t-zu)%1.4)/1.4:0, n=t>zu?Math.floor((t-zu)/1.4):0, fs=Math.max(0.35,1-0.18*n);
  s+=mCard(260,760,260,300,G(flag(0.9*fs),{y:60*fs})+MCAPS(0,120,'Zukunft',{size:18,fill:MW}),{op:0.3+0.7*k,s:0.8+0.2*fs});
  s+=arrowR(410,760,180,k)+(t>zu?mCoin(lerp(420,600,cyc),760,0.6,{op:1-cyc}):'');
  s+=mCard(820,760,260,300,G(smile(1.2,{glow:cyc<0.6}),{y:-10,op:cyc<0.7?1:0.4})+MCAPS(0,120,'Kurzes Glück',{size:18,fill:MW}),{op:0.3+0.7*k});
  if(t>ei-0.2) s+=mPill(540,500,'Ohne es zu merken',{outline:true,s:pop(h.p(t,ei-0.2,ei+0.2))});
  return s;
},
final(t,d,S,h){
  const ab=h.wt('aber'), k=h.p(t,ab-0.2,ab+0.4);
  let s=mGround(GY)+mSpot(540,GY,280,460,0.4+0.6*k)+mStage(540,GY,130)+mPerson(540,GY,1.15);
  if(k>0) s+=`<circle cx="540" cy="${GY-150}" r="${230}" fill="none" stroke="${MW}" stroke-width="4" opacity="${0.8*k}" stroke-dasharray="4 10" filter="url(#glowS)"/>`;
  const imps=[[bag(0.8),0],[smile(0.8,{col:MG}),1],[`<g>${mCoin(0,0,0.8)}</g>`,2]];
  imps.forEach(([art,i])=>{ const a=-Math.PI/2+(i-1)*0.9+0.15*Math.sin(t*2+i), base=430, rr=k>0?lerp(base,255,0.5+0.5*Math.sin(t*3+i*2)):lerp(500,300,(t*0.5+i*0.3)%1);
    s+=G(art,{x:540+Math.cos(a)*rr,y:GY-150+Math.sin(a)*rr,op:0.7}); });
  return s;
},
};
