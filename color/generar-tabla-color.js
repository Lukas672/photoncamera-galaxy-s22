// lut.js salida.png [intensidad=1] : corrige tinte verde y matices medidos con la carta (S22)
const fs=require('fs'),z=require('zlib');const out=process.argv[2],K=+(process.argv[3]||1);
const N=64,T=8,W=512;const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const lin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,enc=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055;
const toLab=(r,g,b)=>{const q=Math.cbrt,l=q(.4122214708*r+.5363325363*g+.0514459929*b),m=q(.2119034982*r+.6806995451*g+.1073969566*b),s=q(.0883024619*r+.2817188376*g+.6299787005*b);return[.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]};
const toRgb=(L,a,b)=>{const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]};
// matiz observado (grados OKLab) -> corrección (grados), promedio de los dos lentes
const H=[[0,3],[25,-1],[45,-3],[62,-11],[72,-12],[85,-7],[105,-6],[122,-2],[150,-7],[185,-2],[225,0],[245,13],[262,12],[280,10],[310,5],[345,2],[360,3]];
const dh=h=>{for(let i=1;i<H.length;i++)if(h<=H[i][0]){const t=(h-H[i-1][0])/(H[i][0]-H[i-1][0]);return H[i-1][1]+(H[i][1]-H[i-1][1])*t}return 3};
function f(R,G,B){let [L,a,b]=toLab(lin(R),lin(G),lin(B));let C=Math.hypot(a,b),h=(Math.atan2(b,a)*180/Math.PI+360)%360;
 const d=dh(h)*.85*K*ss(.032,.075,C)*Math.PI/180;const a2=a*Math.cos(d)-b*Math.sin(d),b2=a*Math.sin(d)+b*Math.cos(d);
 const ti=.0065*K*ss(.05,.3,L)*(1-ss(.9,.99,L))*(1-ss(.03,.07,C));
 return toRgb(L,a2+ti,b2).map(v=>enc(cl(v)))}
const raw=Buffer.alloc(W*(W*3+1));for(let y=0;y<W;y++){for(let x=0;x<W;x++){const bi=(y/N|0)*T+(x/N|0);const o=f((x%N)/63,(y%N)/63,bi/63);for(let c=0;c<3;c++)raw[y*(W*3+1)+1+x*3+c]=Math.round(o[c]*255)}}
const crcT=[...Array(256)].map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0}),crc=b=>{let c=~0>>>0;for(const v of b)c=crcT[(c^v)&255]^(c>>>8);return(~c)>>>0};
const ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),l=Buffer.alloc(4),e=Buffer.alloc(4);l.writeUInt32BE(d.length);e.writeUInt32BE(crc(b));return Buffer.concat([l,b,e])};
const ih=Buffer.alloc(13);ih.writeUInt32BE(W,0);ih.writeUInt32BE(W,4);ih[8]=8;ih[9]=2;
fs.writeFileSync(out,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',z.deflateSync(raw,{level:9})),ch('IEND',Buffer.alloc(0))]));
for(const c of [[184,192,191],[92,101,100],[40,50,48],[202,147,73],[88,126,180],[55,94,156],[197,169,154],[210,183,171],[176,176,173],[139,142,138],[182,153,127],[204,69,72],[232,212,58],[105,86,38],[255,255,255],[0,0,0]])console.log(c.join(',').padEnd(12),'->',f(...c.map(v=>v/255)).map(v=>Math.round(v*255)).join(','));
