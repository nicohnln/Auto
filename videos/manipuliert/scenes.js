/* "Du wirst manipuliert, ohne es zu merken" – Millionärs Edition Nr. 12, Mono-Stil, ohne Voice-over (Kurzformat)
   (t = Sekunden seit Segmentstart, d = Segmentdauer, S = Segment, h = Helfer) -> SVG-String */
const GY=1150;
const pop=(k)=>E.outBack(clamp(k,0,1));
const shirt=(s=1)=>`<g transform="scale(${s})" fill="none" stroke="${MW}" stroke-width="4" stroke-linejoin="round"><path d="M-22,-44 L-60,-26 L-48,4 L-34,-2 V46 H34 V-2 L48,4 L60,-26 L22,-44 Q0,-26 -22,-44Z"/></g>`;
const trophy=(s=1)=>`<g transform="scale(${s})" fill="none" stroke="${MW}" stroke-width="4" stroke-linejoin="round"><path d="M-30,-40 H30 V-10 Q30,20 0,24 Q-30,20 -30,-10Z"/><path d="M-30,-30 H-46 Q-48,0 -28,4 M30,-30 H46 Q48,0 28,4"/><path d="M0,24 V40 M-20,44 H20"/></g>`;
// Marionetten-Kreuz + Fäden zu einer Person (Fußpunkt x,y, Skala s)
const strings=(x,y,s,k,sway=0,o={})=>{ if(k<=0) return ''; const by=o.by??470, bx=x+sway;
  const pts=[[x-50*s,y-60*s],[x+50*s,y-60*s],[x,y-180*s]];
  let g=`<g opacity="${k}"><path d="M${bx-110},${by} H${bx+110} M${bx},${by-40} V${by+40}" stroke="${MW}" stroke-width="7" stroke-linecap="round" filter="url(#glowS)"/>`;
  [[bx-110,by],[bx+110,by],[bx,by+40]].forEach(([sx,sy],i)=>{ const [ex,ey]=pts[i]; g+=`<line x1="${sx}" y1="${sy}" x2="${lerp(sx,ex,k)}" y2="${lerp(sy,ey,k)}" stroke="#bdbdbd" stroke-width="2"/>`; });
  return g+`</g>`; };
const eyes=(x,y,s=1,op=1)=>`<g transform="translate(${x},${y}) scale(${s})" opacity="${op}"><ellipse cx="-16" cy="0" rx="13" ry="9" fill="none" stroke="${MG}" stroke-width="3"/><ellipse cx="16" cy="0" rx="13" ry="9" fill="none" stroke="${MG}" stroke-width="3"/><circle cx="-14" cy="1" r="4" fill="${MG}"/><circle cx="18" cy="1" r="4" fill="${MG}"/></g>`;

const SCENES={
hook(t,d,S,h){
  const ei=h.wt('eigenen'), k=E.out(h.p(t,ei-0.2,ei+0.6)), sway=Math.sin(t*1.6)*18*k;
  let s=MT(540,520,'Deine Wünsche?',{size:60,w:700,glow:true,op:E.out(h.p(t,0,0.3))*(1-0.6*k)});
  s+=mGround(GY)+mPerson(540+sway*0.4,GY,1.2,{bob:-k*Math.abs(Math.sin(t*3))*10});
  s+=G(mCloud(0,0,0.65,MT(0,24,'♥',{size:70,fill:MW})),{x:770,y:800,s:pop(h.p(t,0.2,0.6))});
  s+=strings(540+sway*0.4,GY,1.2,k,sway,{by:620});
  return s;
},
wants(t,d,S,h){
  const rows=[['auto',MI.car(1.0),'Neues Auto','Weil andere es fahren'],['kleidung',shirt(0.9),'Teure Kleidung','Weil andere bewundern'],['erfolg',trophy(1.0),'Erfolg','Aus Angst, weniger wert zu sein']];
  let s='';
  rows.forEach(([w,art,lab,why],i)=>{ const tw=h.wt(w), k=h.p(t,tw-0.25,tw+0.15), kw=h.p(t,tw+0.5,tw+0.9), y=600+i*200;
    s+=mCard(540,y,860,160,G(art,{x:-340})+MT(-260,-6,lab,{size:40,w:700,anchor:'start',fill:k>0?MW:'#444'})+MCAPS(-260,40,why,{size:17,ls:3,anchor:'start',fill:'#9a9a9a',op:kw}),{dim:k<0.5,op:0.25+0.75*k});
    if(kw>0) s+=eyes(900,y-2,1.0,kw); });
  return s;
},
crazy(t,d,S,h){
  const ka=h.wt('kaufst'), br=h.wt('brauchst'), kb=h.p(t,br-0.1,br+0.4);
  let s=mGround(GY)+mPerson(260,GY,1.0);
  [[680,0],[800,1],[920,2]].forEach(([x,i])=>{ s+=mPerson(x,GY,0.75,{lit:false,op:1-0.5*kb})+eyes(x,GY-210,0.8,1-kb); });
  if(t>ka) for(let i=0;i<3;i++){ const p=((t-ka)*0.9+i/3)%1; s+=mCoin(lerp(340,640,p),GY-200-Math.sin(p*Math.PI)*120,0.55,{op:1-p*0.4}); }
  if(kb>0) s+=mPill(800,640,'Ihre Meinung',{outline:true,op:0.8})+`<line x1="${660}" y1="640" x2="${660+280*E.out(kb)}" y2="640" stroke="${MW}" stroke-width="5"/>`;
  return s;
},
end(t,d,S,h){
  const ve=h.wt('verdient'), k=E.out(h.p(t,ve-0.2,ve+0.4)), sway=Math.sin(t*1.6)*16;
  let s=mGround(GY)+mPerson(420+sway*0.3,GY,1.1,{bob:-Math.abs(Math.sin(t*3))*8});
  s+=strings(420+sway*0.3,GY,1.1,1,sway,{by:640});
  // Wer die Fäden hält: großes €-Symbol mit Münzen, die nach oben fließen
  if(k>0){ s+=mCoin(820,620,2.4*pop(k),{fill:true});
    for(let i=0;i<4;i++){ const p=((t*0.8)+i/4)%1; s+=mCoin(lerp(470,770,p),lerp(GY-220,650,p),0.5,{op:(1-p)*k}); } }
  return s;
},
};
