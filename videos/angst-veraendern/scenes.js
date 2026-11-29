/* "Vielleicht ist nicht dein Geld das Problem …" – Millionärs Edition Nr. 7, Mono-Stil, ohne Voice-over (Kurzformat)
   (t = Sekunden seit Segmentstart, d = Segmentdauer, S = Segment, h = Helfer) -> SVG-String */
const GY=1150;
const pop=(k)=>E.outBack(clamp(k,0,1));
const flag=(s=1)=>`<g transform="scale(${s})" filter="url(#glowS)"><path d="M0,0 V-110" stroke="${MW}" stroke-width="5"/><path d="M0,-110 L64,-90 L0,-70Z" fill="${MW}"/></g>`;
// Käfig aus Gitterstäben um die Person
const cage=(x,y,k)=>{ let g=`<g opacity="${k}"><path d="M${x-150},${y} V${y-380} Q${x},${y-470} ${x+150},${y-380} V${y}" fill="none" stroke="${MW}" stroke-width="5" filter="url(#glowS)"/>`;
  for(let i=1;i<6;i++){ const xx=x-150+i*50, top=y-380-Math.sin(i/6*Math.PI)*80; g+=`<line x1="${xx}" y1="${y}" x2="${xx}" y2="${y-380-(top-(y-380))*-1*((1-E.out(k))*0)+ (top-(y-380))}" stroke="${MW}" stroke-width="4"/>`; }
  return g+`<line x1="${x-160}" y1="${y}" x2="${x+160}" y2="${y}" stroke="${MW}" stroke-width="6"/></g>`; };
const hourglass=(x,y,s,f)=>{ // f = 0..1 abgelaufen
  const top=60*(1-f), bot=60*f;
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-110 H60 M-60,110 H60" stroke="${MW}" stroke-width="6" stroke-linecap="round"/><path d="M-50,-110 Q-50,-30 0,0 Q50,-30 50,-110 M-50,110 Q-50,30 0,0 Q50,30 50,110" fill="none" stroke="${MW}" stroke-width="4" filter="url(#glowS)"/>
    <path d="M${-top*0.7},${-top-8} Q0,${-8} ${top*0.7},${-top-8}Z" fill="${MW}" opacity=".9"/><path d="M-44,104 Q0,${104-bot*1.3} 44,104Z" fill="${MW}" opacity=".9"/>${f<0.99?`<line x1="0" y1="0" x2="0" y2="104" stroke="${MW}" stroke-width="2" stroke-dasharray="4 6"/>`:''}</g>`; };
const sBubble=(x,y,txt,o={})=>{ const w=o.w||Math.max(220,txt.length*20+60), hh=84;
  return `<g transform="translate(${x},${y}) scale(${o.s??1})" opacity="${o.op??1}"><path d="M${-w/2},${-hh/2} H${w/2} V${hh/2} H${(o.tx||0)+16} L${o.tx||0},${hh/2+26} L${(o.tx||0)-6},${hh/2} H${-w/2}Z" fill="#050505" stroke="#8c8c8c" stroke-width="3" stroke-linejoin="round"/>${MT(0,12,txt,{size:34,w:600,fill:'#bdbdbd'})}</g>`; };

const SCENES={
hook(t,d,S,h){
  const ni=h.wt('nicht'), an=h.wt('angst'), k1=h.p(t,ni-0.1,ni+0.3), k2=h.p(t,an-0.1,an+0.4);
  let s=mGround(GY)+mPerson(540,GY,1.1,{lit:k2<0.5});
  s+=G(MI.safe(1,0.7),{x:840,y:GY-90,s:1.2,op:0.4+0.6*E.out(h.p(t,0.1,0.5))});
  if(k1>0) s+=mCheck(900,GY-200,1.1*pop(k1));
  if(k2>0) s+=cage(540,GY,E.out(k2));
  return s;
},
job(t,d,S,h){
  const si=h.wt('sicher'), k=h.p(t,si-0.1,si+0.3);
  let s=mGround(GY)+G(MI.desk(2.2,MG),{x:540,y:GY-130});
  s+=G(mCloud(0,0,0.6,MT(0,26,'☹',{size:90,fill:MG})),{x:420,y:700,s:pop(h.p(t,0.2,0.6))});
  if(k>0) s+=mPill(700,560,'Sicher',{s:pop(k)});
  return s;
},
dreams(t,d,S,h){
  const un=h.wt('unrealistisch'), k=h.p(t,un-0.1,un+0.5);
  let s=mGround(GY)+mPerson(540,GY,1.0,{lit:k<0.5});
  s+=G(mCloud(0,0,0.8,G(flag(0.75),{y:40,x:-22})),{x:540,y:720,s:pop(h.p(t,0.1,0.5))*(1-0.45*E.inOut(k)),op:1-0.7*k});
  const an=h.wt('andere'), kb=h.p(t,an-0.1,an+0.3);
  [[200,0],[880,1]].forEach(([x,i])=>{ s+=mPerson(x,GY,0.75,{lit:false,op:E.out(kb)}); });
  if(t>un-0.2){ s+=sBubble(250,560,'Unrealistisch.',{s:pop(h.p(t,un-0.2,un+0.1)),tx:-40}); s+=sBubble(820,880,'Vergiss es.',{s:pop(h.p(t,un+0.1,un+0.4)),tx:40}); }
  return s;
},
wait(t,d,S,h){
  const ja=h.wt('jahre'), f=E.inOut(h.p(t,0.2,ja+0.2));
  let s=mGround(GY)+mPerson(260,GY,0.95,{lit:false});
  s+=hourglass(700,790,1.6,f);
  s+=mTimeline(540,1260,700,['25','30','35','40','45'],f);
  s+=MCAPS(540,1215,'Deine besten Jahre',{size:20,fill:MW,op:E.out(h.p(t,ja-0.3,ja+0.1))});
  s+=mPill(700,520,'Der perfekte Moment?',{outline:true,op:0.4+0.3*Math.sin(t*3)});
  return s;
},
money(t,d,S,h){
  const ge=h.wt('geld'), k=h.p(t,ge-0.1,ge+0.3);
  let s=mGround(GY)+mPerson(260,GY,1.0);
  s+=mCoin(720,840,2.6*(0.6+0.4*pop(k)),{op:0.3+0.7*k});
  if(k>0) s+=`<g transform="rotate(${t*90} 720 840)" opacity="${k}"><path d="M720,640 A200,200 0 1 1 540,760" fill="none" stroke="${MW}" stroke-width="4"/><path d="M720,620 l26,20 l-26,20Z" fill="${MW}"/></g>`+MCAPS(720,1080,'Kommt immer wieder',{size:20,fill:MW,op:k});
  return s;
},
end(t,d,S,h){
  const ni=h.wt('nie'), k=h.p(t,ni-0.1,ni+0.4);
  let s=mGround(GY)+mSpot(540,GY,280,460,0.6)+mPerson(380,GY,1.0,{lit:false});
  s+=hourglass(720,880,1.3,1);
  if(k>0) s+=mX(820,730,1.4*pop(k));
  return s;
},
};
