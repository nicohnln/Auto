/* "Der unsichtbare Grund, warum du finanziell nicht weiterkommst" – Millionärs Edition Nr. 10, Mono-Stil, ohne Voice-over (Kurzformat)
   (t = Sekunden seit Segmentstart, d = Segmentdauer, S = Segment, h = Helfer) -> SVG-String */
const GY=1150;
const pop=(k)=>E.outBack(clamp(k,0,1));
// Hamsterrad mit laufender Person
const wheel=(x,y,r,t,o={})=>{ const rot=t*(o.speed??140); let g=`<g transform="translate(${x},${y})" opacity="${o.op??1}"><g transform="rotate(${rot})"><circle r="${r}" fill="none" stroke="${MW}" stroke-width="8" filter="url(#glowS)"/><circle r="${r-22}" fill="none" stroke="${MG}" stroke-width="3"/>`;
  for(let i=0;i<10;i++) g+=`<line x1="0" y1="0" x2="${Math.cos(i*Math.PI/5)*(r-22)}" y2="${Math.sin(i*Math.PI/5)*(r-22)}" stroke="#333" stroke-width="3"/>`;
  g+=`<circle r="16" fill="${MW}"/></g><path d="M${-r*0.6},${r+80} L0,0 L${r*0.6},${r+80}" fill="none" stroke="${MG}" stroke-width="6"/></g>`;
  return g+mPerson(x,y+r-26,o.ps??0.75,{lit:o.lit,bob:-Math.abs(Math.sin(t*12))*10}); };
const alarm=(s=1)=>`<g transform="scale(${s})" fill="none" stroke="${MW}" stroke-width="4" stroke-linecap="round"><circle r="34"/><path d="M0,-18 V0 L12,8"/><path d="M-30,-40 L-44,-26 M30,-40 L44,-26 M-20,32 L-28,44 M20,32 L28,44"/></g>`;
const hammer=(s=1)=>`<g transform="scale(${s})" fill="none" stroke="${MW}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M-26,40 L14,-6"/><path d="M0,-30 L26,-4 L40,-18 L14,-44Z"/></g>`;
const refresh=(s=1)=>`<g transform="scale(${s})" fill="none" stroke="${MW}" stroke-width="5" stroke-linecap="round"><path d="M30,-14 A34,34 0 1 0 32,14"/><path d="M34,-38 V-10 H8" stroke-linejoin="round"/></g>`;

const SCENES={
hook(t,d,S,h){
  const so=h.wt('sondern'), k=h.p(t,so-0.1,so+0.4);
  let s=mGround(GY+140,{op:0});
  if(k<1){ const op=1-k; s+=MT(540,520,'Zu wenig Gehalt?',{size:56,w:700,glow:true,op:op*E.out(h.p(t,0,0.3))})+mGround(GY,{op:0.7*op})+mPerson(540,GY,1.1,{op})+G(MI.doc(1.2),{x:760,y:GY-110,op:op*0.8})+(t>h.wt('nicht')?mX(540,GY-330,1.3*pop(h.p(t,h.wt('nicht'),h.wt('nicht')+0.3)),{op}):''); }
  if(k>0) s+=wheel(540,860,250,t,{op:k,ps:0.8});
  return s;
},
loop(t,d,S,h){
  const it=[['pünktlich',alarm(1.2),'Aufstehen'],['hart',hammer(1.2),'Arbeiten'],['rechnungen',MI.doc(1.0),'Rechnungen'],['vorne',refresh(1.2),'Von vorne']];
  const cx=540, cy=820, R=260;
  let s=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#333" stroke-width="3" stroke-dasharray="10 12"/>`;
  const vo=h.wt('vorne');
  s+=`<g transform="rotate(${t>vo?(t-vo)*200:0} ${cx} ${cy})"><path d="M${cx},${cy-R} A${R},${R} 0 0 1 ${cx+R},${cy}" fill="none" stroke="${MW}" stroke-width="5" opacity=".7"/><path d="M${cx+R},${cy+6} l-16,-26 h32Z" fill="${MW}" opacity=".7"/></g>`;
  it.forEach(([w,art,lab],i)=>{ const a=-Math.PI/2+i*Math.PI/2, x=cx+Math.cos(a)*R, y=cy+Math.sin(a)*R, tw=h.wt(w), k=h.p(t,tw-0.2,tw+0.2), cur=t>=tw-0.2&&(i===3||t<h.wt(it[i+1][0])-0.2);
    s+=`<circle cx="${x}" cy="${y}" r="78" fill="#050505" stroke="${cur?MW:'#5a5a5a'}" stroke-width="4" ${cur?'filter="url(#glowS)"':''} opacity="${0.3+0.7*k}"/>`+G(art,{x,y,op:0.3+0.7*k,s:cur?1.05:0.9})+MCAPS(x,y+(i===2?-104:112),lab,{size:18,fill:cur?MW:'#8c8c8c',op:0.3+0.7*k}); });
  s+=mPerson(cx,cy+90,0.55,{lit:false});
  return s;
},
twist(t,d,S,h){
  const rows=[['geld','Geld für dich arbeiten lassen'],['vermögen','Vermögen aufbauen'],['zeit','Nicht Zeit gegen Geld tauschen']];
  let s='';
  rows.forEach(([w,lab],i)=>{ const tw=h.wt(w), k=h.p(t,tw-0.25,tw+0.15), y=560+i*190;
    s+=mCard(540,y,860,140,(k>0?MT(-330,18,'?',{size:60,w:700,fill:MG}):'')+MT(-270,15,lab,{size:38,w:600,anchor:'start',fill:k>0?MW:'#444'}),{dim:true,s:0.95+0.05*pop(k),op:0.25+0.75*k}); });
  s+=MCAPS(540,1180,'Nicht in der Schule. Nicht im Job.',{size:18,fill:'#9a9a9a',op:E.out(h.p(t,h.wt('zeit'),h.wt('zeit')+0.5))});
  return s;
},
payoff(t,d,S,h){
  const ni=h.wt('nie'), k=E.inOut(h.p(t,0.2,ni));
  let s=mGround(GY)+mPerson(lerp(200,820,k),GY,0.9,{lit:false});
  s+=mTimeline(540,1260,760,['20','30','40','50','60','67'],k);
  for(let i=0;i<14;i++){ const ki=h.p(t,0.2+i*(ni-0.2)/14,0.4+i*(ni-0.2)/14); if(ki>0) s+=mCoin(220+i*48,GY-260-Math.sin(i*1.7)*40,0.62,{op:1-0.6*E.out(clamp((ki-0.5)*2,0,1))}); }
  s+=MCAPS(540,1215,'Dein Leben',{size:18});
  if(t>ni-0.1) s+=mPill(540,560,'Finanziell frei',{outline:true,op:0.8})+mX(720,560,1.0*pop(h.p(t,ni,ni+0.35)));
  else s+=mNumber(540,640,'Verdient','Ein Leben lang',{size:56,op:E.out(h.p(t,0.6,1.0))});
  return s;
},
final(t,d,S,h){
  const an=h.wt('anders'), k=E.inOut(h.p(t,an-0.3,an+0.6));
  let s=mGround(GY);
  s+=wheel(320,860,200,t*(1-0.8*k),{op:1-0.6*k,ps:0.6,lit:false});
  s+=mSpot(780,GY,260,460,k)+mPerson(780,GY,1.1,{op:0.2+0.8*k});
  if(k>0.3) s+=G(`<path d="M-34,-10 A40,40 0 1 1 34,-10 Q22,8 20,26 H-20 Q-22,8 -34,-10Z" fill="${MW}" stroke="${MW}" stroke-width="4" filter="url(#glow)"/><path d="M-16,36 H16 M-12,46 H12" stroke="${MW}" stroke-width="4" stroke-linecap="round"/>`,{x:780,y:GY-330,s:pop((k-0.3)/0.7)});
  return s;
},
};
