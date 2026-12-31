const B='#224182',R='#d81f26';let u=0;const f1=x=>(+x).toFixed(2);
const bowl='M5.250 46a18.750 18.750 0 1 0 37.500 0a18.750 18.750 0 1 0 -37.500 0Z';
const arch='M5.250 70V42A15 15 0 0 1 35.250 42V70';
const L={I:[10.5,'M5.250 0V70'],C:[56,'M54 16A29.750 29.750 0 1 0 54 54'],B:[45,'M5.250 33.750H22A14.250 14.250 0 0 0 22 5.250H5.250V64.750H24A15.500 15.500 0 0 0 24 33.750H20'],D:[57,'M5.250 5.250V64.750H22A29.750 29.750 0 0 0 22 5.250Z'],
n:[40.5,'M5.250 22V46'+arch],h:[40.5,'M5.250 0V46'+arch],o:[48,bowl],t:[25,'M11 7V70M0 27.250H24'],e:[47.5,'M5.250 46.500H42.500A18.750 18.750 0 1 0 38 58.500'],r:[24,'M5.250 22V70M5.250 46C5.250 34 12 27.250 23.500 27.250'],a:[48,'M42.750 22V70'+bowl],i:[10.5,'M5.250 22V70',1],l:[10.5,'M5.250 0V70'],f:[26,'M11 70V18C11 9 16 5.250 25 5.250M0 27.250H24'],c:[41,'M37.500 33A18.750 18.750 0 1 0 37.500 59'],s:[33.5,'M29.500 33C27.500 29 23 27.250 17.500 27.250 10.500 27.250 6 30.300 6 35.500 6 48 29.500 42.500 29.500 55 29.500 61 24.500 64.750 17.500 64.750 11 64.750 6 62 3.700 57']};
const word=(t,col,sp=8,wd=10.5)=>{let x=0,g='';for(const ch of t){if(ch==' '){x+=24;continue}const [w,d,dot]=L[ch];g+=`<path transform="translate(${x.toFixed(1)} 0)" d="${d}"/>`;if(dot)g+=`<circle cx="${(x+5.25).toFixed(1)}" cy="7.500" r="6.800" fill="${col}" stroke="none"/>`;x+=w+(ch=='t'||ch=='r'||ch=='f'?sp-3:sp)}return [x-sp,`<g fill="none" stroke="${col}" stroke-width="${wd}">${g}</g>`]};
const put=(x,y,s,[w,g])=>[w*s,`<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`];
const rot=(x,y,a)=>{a*=Math.PI/180;return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]};
// dot globe: a flat grid; dots grow toward the upper right, the leading ones are red
const grid=(b,r,n,step,rad,lo,hi,isR)=>{let g='';const m=(n-1)/2;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=(i-m)*step,y=(j-m)*step;if(Math.hypot(x,y)>rad)continue;const k=(x-y)/(2*m*step)*.5+.5;g+=`<circle cx="${f1(50+x)}" cy="${f1(50+y)}" r="${f1(lo+k*(hi-lo))}" fill="${isR(i,j,x,y)?r:b}"/>`}return g};
// globe with grid lines; red path starts on the surface and leaves it. Gaps are cut out.
const path=(b,r,s,rx,lines,lw=3.6,gap=6.5)=>{const i='m'+u++;return `<mask id="${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="110" height="110"><rect width="110" height="110" fill="#fff"/><path d="${s}" stroke="#000" stroke-width="${gap}"/>${lines?`<g fill="none" stroke="#000" stroke-width="${lw}" transform="rotate(-20 46 54)"><ellipse cx="46" cy="54" rx="${rx}" ry="42"/><path d="M0 54H92M4 33Q46 43 88 33M4 75Q46 65 88 75"/></g>`:''}</mask><circle cx="46" cy="54" r="42" fill="${b}" mask="url(#${i})"/><path d="${s}" fill="${r}"/>`};
const s1='M5 66C40 72 72 50 97 6 92 56 56 88 14 81.500Z',s2='M4.200 58C38 70 74 50 98 5 95 52 62 80 7 70.500Z';
const M={
A:(b=B,r=R)=>grid(b,r,7,14,46,3.1,6.7,(i,j)=>i-j>=4),
F4:(b=B,r=R)=>grid(b,r,4,25,48,8,12,(i,j)=>i-j>=2),
F5:(b=B,r=R)=>grid(b,r,5,20.5,47,5.6,10,(i,j)=>i-j>=3),
B:(b=B,r=R)=>grid(b,r,7,14,46,4.9,4.9,(i,j)=>new Set(['1,5','2,4','3,3','4,2','5,1','4,1','3,1','5,2','5,3']).has(i+','+j)),
C:(b=B,r=R)=>path(b,r,s1,18,1),
D:(b=B,r=R)=>path(b,r,s2,17,1),
E:(b=B,r=R)=>path(b,r,s2,17,0),
// dot globe crossed by the red path
F:(b=B,r=R)=>{const i='m'+u++;return `<mask id="${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="110" height="110"><rect width="110" height="110" fill="#fff"/><path d="${s2}" stroke="#000" stroke-width="6"/></mask><g mask="url(#${i})"><g transform="translate(-4 4)">${grid(b,r,9,10.4,44,3.9,3.9,()=>0)}</g></g><path d="${s2}" fill="${r}"/>`}
};
const lock=(k,h,b,r,c)=>{const [w,g]=put(114,15,1.02,word('ICBD',c,12,11.5));return `<svg height="${h}" viewBox="0 0 ${Math.ceil(116+w)} 100">${M[k](b,r)}${g}</svg>`};
// real globe projection: dots along parallels and meridians, smaller toward the edge
const globe=(f,n,dl,r0,cx,cy,Rr,tilt)=>{let g='';for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const la=a*dl*Math.PI/180,lo=b*dl*Math.PI/180;const x=Math.sin(lo)*Math.cos(la),y=-Math.sin(la),z=Math.cos(la)*Math.cos(lo);if(z<.12)continue;const [X,Y]=rot(x,y,tilt);g+=`<circle cx="${f1(cx+Rr*X)}" cy="${f1(cy+Rr*Y)}" r="${f1(r0*(.38+.62*z))}" fill="${f}"/>`}return g};
const over=(dots,r,s,gap)=>{const i='m'+u++;return `<mask id="${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="110" height="110"><rect width="110" height="110" fill="#fff"/><path d="${s}" stroke="#000" stroke-width="${gap}"/></mask><g mask="url(#${i})">${dots}</g><path d="${s}" fill="${r}"/>`};
const K={
G1:(b=B,r=R)=>over(globe(b,3,24,6.6,46,54,43,-20),r,s2,6),
G2:(b=B,r=R)=>over(globe(b,4,19,5.6,46,54,43,-20),r,s2,5.5),
G3:(b=B,r=R)=>over(`<g transform="translate(-4 4)">${grid(b,r,7,13,44,5.2,5.2,()=>0)}</g>`,r,s2,5),
D:M.D,A:M.A};
for(const k in K)M[k]=K[k];
let h='<body style="margin:0;font:13px sans-serif;background:#fff">';
for(const k in K){const s=n=>`<svg width="${n}" height="${n}" viewBox="0 0 100 100">${M[k]()}</svg>`;h+=`<div style="display:flex;align-items:center;gap:22px;padding:8px 20px">${k} ${s(140)}${s(32)}${s(16)}${lock(k,84,B,R,B)}${lock(k,36,B,R,B)}<span style="background:#0c5a66;padding:14px">${lock(k,42,'#fff','#ff8a90','#fff')}</span></div>`}
const S='C:/_work/icbd_website/',out=S+'images/icbd-logo/',N='International Center on Birth Defects (ICBD)',INK='#1c2333',P='#ff8a90';
const svg=(w,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 100" role="img"><title>${N}</title>${b}</svg>\n`;
const X=112,short=(m,c)=>{const [w,g]=put(X,15,1.02,word('ICBD',c,12,11.5));return svg(Math.ceil(X+w+2),m+g)};
const full=(m,c)=>{const [,a]=put(X,9,.72,word('ICBD',c,12,12.5));const [w,b]=put(X,71,.27,word('International Center on Birth Defects',c,9,10));return svg(Math.ceil(X+w+2),m+a+b)};
const opt={1:['G3','Data globe in motion','Dots are data from many countries, the circle is the world, the red path is action.'],2:['D','Globe in motion','The most direct: a world globe with a red path of action.'],3:['A','Growing data globe','The quietest: data points grow, and the leading edge turns red.']};
const pick=M[opt[Deno.args[0]||3][0]];
const f={'icbd-logo':short(pick(),B),'icbd-logo-full-name':full(pick(),B),'icbd-logo-on-dark':short(pick('#ffffff',P),'#ffffff'),'icbd-logo-full-name-on-dark':full(pick('#ffffff',P),'#ffffff'),'icbd-logo-one-color':short(pick(INK,INK),INK),'icbd-mark':svg(100,pick()),'icbd-favicon':svg(100,M.F4())};
for(const k in f)Deno.writeTextFileSync(out+k+'.svg',f[k]);
let q=0;const im=(s,hh)=>{const t='z'+q++;return s.replace('<svg ',`<svg height="${hh}" `).replace(/id="(\w+)"/g,`id="${t}$1"`).replace(/url\(#(\w+)\)/g,`url(#${t}$1)`)};

