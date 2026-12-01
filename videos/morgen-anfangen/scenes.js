/* "Du willst ein anderes Leben?" – Millionärs Edition Nr. 13, Mono-Stil, ohne Voice-over (Kurzformat)
   (t = Sekunden seit Segmentstart, d = Segmentdauer, S = Segment, h = Helfer) -> SVG-String */
const GY=1150;
const pop=(k)=>E.outBack(clamp(k,0,1));
const flag=(s=1)=>`<g transform="scale(${s})" filter="url(#glowS)"><path d="M0,0 V-110" stroke="${MW}" stroke-width="5"/><path d="M0,-110 L64,-90 L0,-70Z" fill="${MW}"/></g>`;
const sMoon=(x,y,r)=>`<g transform="translate(${x},${y})"><circle r="${r}" fill="${MW}" filter="url(#glowS)"/><circle cx="${r*0.4}" cy="${-r*0.2}" r="${r*0.9}" fill="#0a0a0a"/></g>`;
const cal=(x,y,txt,sub,o={})=>`<g transform="translate(${x},${y}) scale(${o.s??1})" opacity="${o.op??1}"><rect x="-170" y="-150" width="340" height="300" rx="18" fill="#050505" stroke="${MW}" stroke-width="4" filter="url(#glowS)"/><rect x="-170" y="-150" width="340" height="70" rx="18" fill="${MW}"/><rect x="-170" y="-100" width="340" height="20" fill="${MW}"/><circle cx="-90" cy="-150" r="10" fill="#050505" stroke="${MW}" stroke-width="4"/><circle cx="90" cy="-150" r="10" fill="#050505" stroke="${MW}" stroke-width="4"/>${MT(0,-102,sub,{size:26,w:700,fill:'#000'})}${MT(0,50,txt,{size:62,w:700,glow:true})}</g>`;
const sPhone=(x,y,s,t,o={})=>{ let g=`<g transform="translate(${x},${y}) scale(${s})" opacity="${o.op??1}"><rect x="-120" y="-220" width="240" height="440" rx="30" fill="#050505" stroke="${MW}" stroke-width="5" filter="url(#glowS)"/><clipPath id="pc"><rect x="-100" y="-190" width="200" height="380" rx="8"/></clipPath><g clip-path="url(#pc)">`;
  for(let i=0;i<6;i++){ const yy=((i*120-t*260)%720+720)%720-260; g+=`<rect x="-90" y="${yy}" width="180" height="90" rx="10" fill="none" stroke="${MG}" stroke-width="3"/><path d="M-70,${yy+30} h90 M-70,${yy+56} h120" stroke="#555" stroke-width="6" stroke-linecap="round"/>`; }
  return g+`</g></g>`; };

const SCENES={
hook(t,d,S,h){
  let s=MT(540,520,'Ein anderes Leben?',{size:60,w:700,glow:true,op:E.out(h.p(t,0,0.3))});
  s+=mGround(GY)+mSpot(540,GY,260,420,0.5)+mPerson(540,GY,1.05);
  [['geld','Mehr Geld',270,680],['freiheit','Mehr Freiheit',810,760],['möglichkeiten','Mehr Möglichkeiten',540,640]].forEach(([w,lab,x,y],i)=>{ const tw=h.wt(w), k=h.p(t,tw-0.2,tw+0.2); if(k>0) s+=mPill(x,y,lab,{s:pop(k),outline:i===2?false:true,size:24}); });
  return s;
},
promise(t,d,S,h){
  const mo=h.wt('morgen'), da=h.wt('dasselbe'), k=h.p(t,mo-0.2,mo+0.2);
  let s=sMoon(880,520,46)+mGround(GY)+mPerson(260,GY,0.95,{lit:false});
  const day=t>da-0.1?1+Math.floor((t-da+0.1)*3):1;
  const flip=t>da-0.1?((t-da+0.1)*3)%1:0;
  s+=cal(640,800,'Morgen',`Tag ${day}`,{op:k>0?1:0.3,s:(0.9+0.1*pop(k))*(1-0.08*Math.sin(flip*Math.PI))});
  if(t>da-0.1) s+=`<path d="M840,640 A90,90 0 1 1 840,960" fill="none" stroke="${MW}" stroke-width="4" opacity=".7"/><path d="M846,960 l-26,-12 l14,-22Z" fill="${MW}" opacity=".7"/>`;
  return s;
},
scroll(t,d,S,h){
  const sc=h.wt('scrollst'), tr=h.wt('träumst'), ve=h.wt('verschiebst');
  let s=sPhone(330,830,1.0,t);
  [['Scrollen',sc,560],['Träumen',tr,720],['Verschieben',ve,880]].forEach(([lab,tw,y])=>{ const k=h.p(t,tw-0.2,tw+0.2); if(k>0) s+=mPill(760,y,lab,{s:pop(k),outline:true,size:26}); });
  const fk=E.inOut(h.p(t,ve-0.1,ve+0.8));
  s+=G(flag(0.7),{x:lerp(760,1000,fk),y:1140,op:1-0.7*fk});
  return s;
},
others(t,d,S,h){
  const wa=h.wt('wartest'), kR=E.out(h.p(t,wa-0.2,wa+0.3));
  let s=mDivider(540,430,1220)+mGround(GY,{x1:520})+mGround(GY,{x0:560});
  s+=MCAPS(270,470,'Andere',{size:22,fill:MW})+MCAPS(810,470,'Du',{size:22,op:kR});
  s+=mPerson(170,GY,0.85);
  for(let i=0;i<5;i++){ const k=h.p(t,0.1+i*0.35,0.4+i*0.35); if(k>0) s+=`<rect x="260" y="${GY-52-i*54}" width="200" height="48" rx="6" fill="#050505" stroke="${MW}" stroke-width="3" filter="url(#glowS)" opacity="${k}" transform="translate(0,${(1-E.out(k))*-50})"/>`; }
  s+=mPerson(810,GY,0.85,{lit:false,op:0.3+0.7*kR});
  if(kR>0) s+=mPill(810,700,'Perfekter Moment?',{outline:true,size:22,op:kR*(0.5+0.3*Math.sin(t*3))});
  return s;
},
truth(t,d,S,h){
  const ni=h.wt('niemand'), k=h.p(t,ni-0.1,ni+0.5);
  let s=mGround(GY)+mPerson(260,GY,1.0,{lit:false});
  // Offene Tür mit Licht, niemand kommt
  s+=`<path d="M640,${GY} L600,${GY-460} H860 L820,${GY}Z" fill="#fff" opacity="0.05"/><rect x="620" y="${GY-480}" width="220" height="480" fill="none" stroke="${MW}" stroke-width="5" filter="url(#glowS)"/>`;
  s+=`<g opacity="${0.6*(1-k)}"><path d="M680,${GY} V${GY-62*1.1} Q680,${GY-112*1.1} 730,${GY-112*1.1} Q780,${GY-112*1.1} 780,${GY-62*1.1} V${GY}" fill="none" stroke="${MG}" stroke-width="3" stroke-dasharray="8 8"/><circle cx="730" cy="${GY-165}" r="33" fill="none" stroke="${MG}" stroke-width="3" stroke-dasharray="8 8"/></g>`;
  if(k>0) s+=mPill(730,560,'Niemand kommt',{s:pop(k)});
  return s;
},
end(t,d,S,h){
  const so=h.wt('sondern'), he=h.wt('heute'), k=E.inOut(h.p(t,he-0.2,he+0.8));
  let s=mGround(GY);
  const x0=240, sw=150, sh=70;
  let path=`M${x0},${GY}`; for(let i=0;i<4;i++) path+=` V${GY-(i+1)*sh} H${x0+(i+1)*sw}`;
  s+=`<path d="${path} V${GY}" fill="none" stroke="${MW}" stroke-width="4" opacity="${0.4+0.6*h.p(t,so-0.2,so+0.3)}" filter="url(#glowS)"/>`;
  s+=G(flag(1.0),{x:x0+4*sw-40,y:GY-4*sh,op:0.4+0.6*h.p(t,so-0.2,so+0.3)});
  const px=lerp(160,x0+sw*0.5,k), py=lerp(GY,GY-sh,k)-Math.sin(k*Math.PI)*30;
  s+=mPerson(px,py,0.75,{lit:t>he-0.2});
  if(t>he-0.2) s+=mPill(x0+sw*0.5,GY-sh-230,'Heute',{s:pop(h.p(t,he,he+0.3))});
  return s;
},
};
