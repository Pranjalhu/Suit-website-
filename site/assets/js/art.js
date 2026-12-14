/* Product illustrations (drawn in code). Replace with real photos by adding
   "images": ["assets/img/<file>.jpg", ...] to a product in data.js. */
(function(){
let uid=0;
function shade(hex,amt){ // amt -1..1
  const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
  const t=amt<0?0:255,p=Math.abs(amt);
  r=Math.round((t-r)*p+r);g=Math.round((t-g)*p+g);b=Math.round((t-b)*p+b);
  return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
}
function lum(hex){const n=parseInt(hex.slice(1),16);return ((n>>16)*.299+(n>>8&255)*.587+(n&255)*.114)/255}

function pattern(id,type,base,acc){
  const a=acc, l=lum(base)>.6?shade(base,-.18):shade(base,.22);
  const P={
    chikan:`<pattern id="${id}" width="34" height="34" patternUnits="userSpaceOnUse"><g fill="none" stroke="${a}" stroke-width="1.3" opacity=".85"><circle cx="17" cy="17" r="3"/><path d="M17 8v4M17 22v4M8 17h4M22 17h4M11 11l3 3M23 11l-3 3M11 23l3-3M23 23l-3-3"/></g><circle cx="0" cy="0" r="1.6" fill="${a}"/><circle cx="34" cy="34" r="1.6" fill="${a}"/></pattern>`,
    bandhani:`<pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.2" fill="${a}"/><circle cx="12" cy="12" r="2.2" fill="#fff" opacity=".8"/></pattern>`,
    buta:`<pattern id="${id}" width="40" height="46" patternUnits="userSpaceOnUse"><path d="M20 8c7 4 8 14 0 20-6-4-7-10-3-14 2-2 3-4 3-6z" fill="${a}" opacity=".9"/><circle cx="20" cy="20" r="2" fill="${l}"/><path d="M0 34c4 2 4 8 0 10M40 34c-4 2-4 8 0 10" stroke="${a}" fill="none" stroke-width="1.5"/></pattern>`,
    zari:`<pattern id="${id}" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M11 0v22" stroke="${a}" stroke-width="1" opacity=".55"/><path d="M11 6l3 5-3 5-3-5z" fill="${a}"/></pattern>`,
    mirror:`<pattern id="${id}" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="4.5" fill="#f4f4f4" stroke="${a}" stroke-width="1.6"/><circle cx="15" cy="15" r="1.6" fill="#fff"/><path d="M0 0l6 6M30 0l-6 6M0 30l6-6M30 30l-6-6" stroke="${a}" stroke-width="1.2"/></pattern>`,
    floral:`<pattern id="${id}" width="56" height="56" patternUnits="userSpaceOnUse"><g fill="${a}" opacity=".9"><circle cx="14" cy="14" r="3"/><ellipse cx="14" cy="7" rx="2.6" ry="4.5"/><ellipse cx="14" cy="21" rx="2.6" ry="4.5"/><ellipse cx="7" cy="14" rx="4.5" ry="2.6"/><ellipse cx="21" cy="14" rx="4.5" ry="2.6"/></g><path d="M34 38c6-6 12-2 14 2" stroke="${a}" fill="none" stroke-width="1.4"/><circle cx="42" cy="44" r="3" fill="${l}"/></pattern>`,
    gota:`<pattern id="${id}" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 10l5 12-5 12-5-12z" fill="${a}" opacity=".8"/><path d="M10 22l12-5 12 5-12 5z" fill="${a}" opacity=".5"/></pattern>`,
  };
  return P[type]||P.floral;
}

const KURTA={
  anarkali:{hem:620,w:165,body:'M270 132 Q300 150 330 132 L372 152 Q380 200 366 250 L360 292 Q420 400 452 610 Q300 640 148 610 Q180 400 240 292 L234 250 Q220 200 228 152 Z'},
  aline:{hem:585,w:105,body:'M270 132 Q300 150 330 132 L372 152 Q380 200 366 250 L362 300 Q385 440 400 580 Q300 596 200 580 Q215 440 238 300 L234 250 Q220 200 228 152 Z'},
  straight:{hem:575,w:70,body:'M270 132 Q300 150 330 132 L372 152 Q380 200 366 250 L362 300 Q366 440 368 570 Q300 580 232 570 Q234 440 238 300 L234 250 Q220 200 228 152 Z'},
  long:{hem:620,w:72,body:'M270 132 Q300 150 330 132 L372 152 Q380 200 366 250 L362 300 Q368 460 372 615 Q300 626 228 615 Q232 460 238 300 L234 250 Q220 200 228 152 Z'},
  short:{hem:455,w:85,body:'M270 132 Q300 150 330 132 L372 152 Q380 200 366 250 L362 300 Q372 380 384 450 Q300 462 216 450 Q228 380 238 300 L234 250 Q220 200 228 152 Z'},
};
const HEM={
  anarkali:'M148 610 Q300 640 452 610', aline:'M200 580 Q300 596 400 580', straight:'M232 570 Q300 580 368 570',
  long:'M228 615 Q300 626 372 615', short:'M216 450 Q300 462 384 450'
};
function bottoms(type,c,hem){
  const d=shade(c,-.15);
  if(type==='sharara') return `<path d="M244 ${hem-10} L356 ${hem-10} L362 560 Q420 640 430 700 L306 700 L300 600 L294 700 L170 700 Q180 640 238 560 Z" fill="${c}"/><path d="M300 600 L300 700" stroke="${d}" stroke-width="2"/><path d="M174 690 L298 690 M302 690 L426 690" stroke="${shade(c,.35)}" stroke-width="6"/>`;
  if(type==='palazzo') return `<path d="M246 ${hem-10} L354 ${hem-10} L392 700 L304 700 L300 ${hem+40} L296 700 L208 700 Z" fill="${c}"/><path d="M300 ${hem+40} L300 700" stroke="${d}" stroke-width="2"/><path d="M262 ${hem+30} L250 700 M338 ${hem+30} L350 700" stroke="${d}" stroke-width="1.2" opacity=".6"/>`;
  if(type==='churidar') return `<path d="M262 ${hem-10} L298 ${hem-10} L292 700 L272 700 Z M302 ${hem-10} L338 ${hem-10} L328 700 L308 700 Z" fill="${c}"/>${[0,1,2,3,4].map(i=>`<path d="M268 ${652+i*9} q12 4 26 0 M306 ${652+i*9} q12 4 24 0" stroke="${d}" fill="none" stroke-width="1.2"/>`).join('')}`;
  return `<path d="M256 ${hem-10} L298 ${hem-10} L294 700 L262 700 Z M302 ${hem-10} L344 ${hem-10} L338 700 L306 700 Z" fill="${c}"/><path d="M262 690h32M306 690h32" stroke="${shade(c,.3)}" stroke-width="4"/>`;
}

function figure(p,ids,back){
  const k=KURTA[p.cut]||KURTA.straight,c=p.colors,hem=k.hem;
  const folds=p.cut==='anarkali'?[...Array(9)].map((_,i)=>{const x=170+i*32.5;return `<path d="M${270+i*7.5} 300 L${x} ${hem+6}" stroke="#000" stroke-opacity=".07" stroke-width="2"/>`}).join(''):'';
  const sleeve='M228 152 Q205 220 198 330 L224 336 Q232 250 240 200 Z M372 152 Q395 220 402 330 L376 336 Q368 250 360 200 Z';
  const yoke=back?'':`<path d="M268 134 Q300 205 332 134" fill="none" stroke="${c.accent}" stroke-width="6"/><path d="M262 136 Q300 225 338 136" fill="none" stroke="${c.accent}" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/><circle cx="300" cy="212" r="5" fill="${c.accent}"/>`;
  const dup=back?`<path d="M232 150 Q300 172 368 150 L392 520 Q300 540 208 520 Z" fill="${c.dupatta}" opacity=".55"/><path d="M208 520 Q300 540 392 520" stroke="${c.accent}" stroke-width="7" fill="none"/>`
    :`<path d="M232 148 L264 142 L398 430 L424 650 L384 660 L366 448 Z" fill="${c.dupatta}" opacity=".78"/><path d="M232 148 L264 142 L398 430 L424 650 L384 660 L366 448 Z" fill="url(#${ids.pd})" opacity=".55"/><path d="M384 660 L424 650" stroke="${c.accent}" stroke-width="8"/><path d="M366 448 L384 660" stroke="${c.accent}" stroke-width="3" stroke-dasharray="6 5"/>`;
  return `
  <rect x="293" y="62" width="14" height="80" rx="4" fill="#8a7b70"/><ellipse cx="300" cy="62" rx="20" ry="9" fill="#a8988b"/>
  <rect x="295" y="690" width="10" height="44" fill="#8a7b70"/><ellipse cx="300" cy="738" rx="58" ry="9" fill="#7a6b60"/>
  ${bottoms(p.bottom,c.bottom,hem)}
  <path d="${sleeve}" fill="${c.base}"/><path d="${sleeve}" fill="url(#${ids.p})" opacity=".9"/>
  <path d="M198 330 L224 336 M402 330 L376 336" stroke="${c.accent}" stroke-width="6"/>
  <path d="${k.body}" fill="${c.base}"/>
  <path d="${k.body}" fill="url(#${ids.p})"/>
  ${folds}
  <path d="${k.body}" fill="url(#${ids.sh})"/>
  <path d="${HEM[p.cut]||HEM.straight}" fill="none" stroke="${c.accent}" stroke-width="10"/>
  <path d="${HEM[p.cut]||HEM.straight}" transform="translate(0,-14)" fill="none" stroke="${c.accent}" stroke-width="2" stroke-dasharray="3 5"/>
  ${yoke}${dup}`;
}

function defs(p,ids,bg1,bg2){
  const c=p.colors;
  return `<defs>
  <linearGradient id="${ids.bg}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient>
  <linearGradient id="${ids.sh}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".35" stop-color="#fff" stop-opacity=".10"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
  <radialGradient id="${ids.fl}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  ${pattern(ids.p,p.work,c.base,c.accent)}
  ${pattern(ids.pd,p.work,c.dupatta,c.accent)}
  </defs>`;
}

function bgFor(p){const b=p.colors.base;return lum(b)>.7?[shade(b,-.06),shade(b,-.16)]:[shade(b,.82),shade(b,.66)]}

window.suitArt=function(p,view,opts){
  view=view||0;opts=opts||{};
  const n=++uid,ids={bg:'bg'+n,sh:'sh'+n,fl:'fl'+n,p:'p'+n,pd:'pd'+n};
  const [b1,b2]=opts.dark?['#5a1433','#3a0a22']:bgFor(p);
  const c=p.colors;
  let body='';
  if(view===0||view===2){
    body=`<rect width="600" height="750" fill="url(#${ids.bg})"/>${opts.dark?'':`<rect y="600" width="600" height="150" fill="#000" opacity=".04"/>`}<ellipse cx="300" cy="736" rx="170" ry="20" fill="url(#${ids.fl})"/>${figure(p,ids,view===2)}`;
  } else if(view===1){
    body=`<rect width="600" height="750" fill="url(#${ids.bg})"/><g transform="translate(-480,-160) scale(2.6)">${figure(p,ids,false)}</g>`;
  } else if(view===3){
    body=`<rect width="600" height="750" fill="url(#${ids.bg})"/>
    <g transform="rotate(-8 300 375)"><path d="M120 120 Q300 90 480 120 L470 640 Q300 680 130 640 Z" fill="${c.dupatta}"/><path d="M120 120 Q300 90 480 120 L470 640 Q300 680 130 640 Z" fill="url(#${ids.pd})" opacity=".8"/>
    <path d="M130 610 Q300 650 470 610" stroke="${c.accent}" stroke-width="16" fill="none"/><path d="M130 590 Q300 628 470 590" stroke="${c.accent}" stroke-width="2" stroke-dasharray="4 6" fill="none"/>
    ${[...Array(12)].map((_,i)=>`<path d="M${150+i*28} 650 l-3 30" stroke="${c.accent}" stroke-width="3"/>`).join('')}
    <path d="M150 200 Q300 260 450 200" stroke="#000" stroke-opacity=".06" stroke-width="22" fill="none"/></g>`;
  } else {
    body=`<rect width="600" height="750" fill="url(#${ids.bg})"/>
    <g transform="translate(0,40)">
    <rect x="110" y="420" width="380" height="120" rx="10" fill="${c.bottom}"/><rect x="110" y="420" width="380" height="16" fill="${c.accent}" opacity=".6"/>
    <rect x="130" y="300" width="340" height="140" rx="10" fill="${c.dupatta}"/><rect x="130" y="300" width="340" height="140" rx="10" fill="url(#${ids.pd})" opacity=".6"/><rect x="130" y="420" width="340" height="12" fill="${c.accent}"/>
    <rect x="150" y="150" width="300" height="170" rx="12" fill="${c.base}"/><rect x="150" y="150" width="300" height="170" rx="12" fill="url(#${ids.p})"/>
    <path d="M262 150 Q300 210 338 150" fill="none" stroke="${c.accent}" stroke-width="6"/><rect x="150" y="300" width="300" height="12" fill="${c.accent}"/>
    <rect x="150" y="150" width="300" height="170" rx="12" fill="url(#${ids.sh})" opacity=".6"/></g>`;
  }
  return `<svg viewBox="0 0 600 750" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${(p.name||'').replace(/"/g,'')}" preserveAspectRatio="xMidYMid slice">${defs(p,ids,b1,b2)}${body}</svg>`;
};
window.VIEW_NAMES=['Full look','Embroidery detail','Back view','Dupatta','Complete set'];
})();
