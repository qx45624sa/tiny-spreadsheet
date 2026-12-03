import{readdirSync as R,readFileSync as J,mkdirSync as M,writeFileSync as W}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',U=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const K=(c,r)=>r*32+c,at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const E=c=>{throw{e:c}},F=x=>Number.isFinite(x)?x:E('#NUM!'),H=Math.trunc;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?v?1:0:NT.test(v)?+v.replace('%','')/(v.includes('%')?100:1):E('#VALUE!');
const S=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):v==0?'0':String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:E('#VALUE!');
const Rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{a??=typeof b=='number'?0:typeof b=='string'?'':false;b??=typeof a=='number'?0:typeof a=='string'?'':false;const x=Rk(a)-Rk(b);if(x)return x;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const D=(a,b)=>b==0?E('#DIV/0!'):F(a/b);
const P=(a,b)=>a==0&&b==0?E('#NUM!'):a==0&&b<0?E('#DIV/0!'):(b=Math.pow(a,b),Number.isNaN(b)?E('#NUM!'):F(b));
let cells,C,d,Dp;
const V=k=>{const x=cells.get(k);if(!x)return null;if(!x.f)return x.v;if(C.has(k))E('#CIRC!');if('v' in x)return x.v;const v=eval(x.f);x.v=v==null?0:v;return x.v};
const L=(q,s)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){if(s){try{o.push(V(K(c,r)))}catch(e){o.push(null)}}else o.push(V(K(c,r)))}return o};
const n=a=>{const o=[];for(const x of a){if(Array.isArray(x)){for(const v of L(x))if(typeof v=='number')o.push(v)}else o.push(N(x()))}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||Rk(x)!=Rk(v))continue;const o=O(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const lk=(v,q,t)=>{const k=look(v,L(q,1),t);if(k<0)E('#N/A');return k};
const g2=a=>H(N(a()));
const ext=(a,h)=>{const x=n(a);let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const agg=(a,g)=>{const x=n(a);if(g&&!x.length)E('#DIV/0!');let s=0;for(const v of x)s+=v;return F(s/(g?x.length:1))};
const side=(a,l)=>{const t=S(a[0]());const m=a.length>1?g2(a[1]):1;if(m<0)E('#VALUE!');return l?t.slice(0,m):m==0?'':t.slice(-m)};
const part=(a,g)=>{let m=Math.floor(N(a[0]()));if(m<61||m>2958465)E('#NUM!');return g(new Date((m-25569)*864e5))};
const Y={
SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>ext(a,0),MAX:a=>ext(a,1),
COUNT:a=>{let c=0;for(const x of a){if(Array.isArray(x)){for(const v of L(x,1))if(typeof v=='number')c++}else{let v;try{v=x()}catch(e){continue}if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&NT.test(v)))c++}}return c},
IF:a=>B(a[0]())?a[1]():a[2](),
VLOOKUP:a=>{const v=a[0]();if(v==null)E('#N/A');const q=a[1];const c=g2(a[2]);const p=a.length>3?B(a[3]()):true;if(c<1)E('#VALUE!');if(c>q[2]-q[0]+1)E('#REF!');return V(K(q[0]+c-1,q[1]+lk(v,[q[0],q[1],q[0],q[3]],p?1:0)))},
INDEX:a=>{const q=a[0];let r=g2(a[1]);let c=1;if(a.length>2)c=g2(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)E('#REF!');return V(K(q[0]+c-1,q[1]+r-1))},
MATCH:a=>{const v=a[0]();if(v==null)E('#N/A');const q=a[1];let t=1;if(a.length>2)t=Math.sign(g2(a[2]));return lk(v,q,t)+1},
CONCAT:a=>{let s='';for(const x of a){if(Array.isArray(x))for(const v of L(x))s+=S(v);else s+=S(x())}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>S(a[0]()).length,
DATE:a=>{const y=g2(a[0]),m=g2(a[1]),z=g2(a[2]);if(y<1900||y>9999)E('#NUM!');const s=Date.UTC(y,m-1,z)/864e5+25569;return s<61||s>2958465?E('#NUM!'):s},
YEAR:a=>part(a,x=>x.getUTCFullYear()),MONTH:a=>part(a,x=>x.getUTCMonth()+1),DAY:a=>part(a,x=>x.getUTCDate())};
const A={SUM:0,AVERAGE:0,MIN:0,MAX:0,COUNT:0,CONCAT:0,VLOOKUP:2,INDEX:1,MATCH:2};
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const w=(o,a,b)=>{const c=o=='&'?`S(${a})+S(${b})`:o=='/'?`D(N(${a}),N(${b}))`:o=='^'?`P(N(${a}),N(${b}))`:o=='+'||o=='-'||o=='*'?`F(N(${a})${o}N(${b}))`:`O(${a},${b})${o=='='?'===':o=='<>'?'!==':o}0`;return`(${c})`};
function Q(s){const ts=[];let m,i=0;for(T.lastIndex=0;T.lastIndex<s.length&&(m=T.exec(s));)ts.push(m);
const o=v=>ts[i]?.[5]==v;
const e=r=>{let a=nud();for(;;){const t=ts[i];if(!t)break;if(t[5]=='%'){i++;a=[`N(${a[0]})/100`,0];continue}const b=BP[t[5]];if(b===undefined||b<=r)break;i++;const c=e(b);a=[w(t[5],a[0],c[0]),0]}return a};
const nud=()=>{const t=ts[i++];
if(t[1])return[t[1],0];
if(t[2])return[JSON.stringify(t[2].slice(1,-1).replaceAll('""','"')),0];
if(t[3]){const s=t[3].replaceAll('$','').split(':'),p=at(s[0]),u=at(s[1]||s[0]),r=[Math.min(p[0],u[0]),Math.min(p[1],u[1]),Math.max(p[0],u[0]),Math.max(p[1],u[1])];
for(let y=r[1];y<=r[3];y++)for(let x=r[0];x<=r[2];x++){const z=cells.get(K(x,y));if(z&&z.f)d.add(K(x,y))}
return[s[1]===undefined?`V(${K(p[0],p[1])})`:`E('#VALUE!')`,r]}
if(t[4]){const nm=t[4].toUpperCase();
if(!o('('))return nm=='TRUE'?['true',0]:nm=='FALSE'?['false',0]:[`E('#NAME?')`,0];
const a=[];for(i++;!o(')');o(',')&&i++)a.push(e(0));i++;
if(!Y[nm])return[`E('#NAME?')`,0];
const rp=A[nm];
return[`Y.${nm}([${a.map((x,j)=>rp!==undefined&&(rp===0||rp===j+1)&&x[1]?`[${x[1]}]`: `()=>${x[0]}`).join(',')}])`,0]}
if(t[5]=='-'||t[5]=='+'){const p=t[5],a=e(6);return[p=='-'?`(-N(${a[0]})||0)`:a[0],0]}
const a=e(0);i++;return a};
return e(0)[0]}
const Z=(k,t,s)=>{for(const y of Dp.get(k)){if(y==t)return 1;if(!s.has(y)){s.add(y);if(Z(y,t,s))return 1}}return 0};
const fmt=v=>v&&typeof v=='object'?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':String(v);
for(const id of R(I).sort()){let ord=[];
try{
cells=new Map();C=new Set();Dp=new Map();
for(const line of J(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!line)continue;
const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1),k=K(...at(ref));
if(s[0]=='='){cells.set(k,{f:s.slice(1)});ord.push([ref,k])}else cells.set(k,{v:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s})}
for(const[k,x]of cells){if(!x.f)continue;d=new Set();x.f=Q(x.f);Dp.set(k,d)}
for(const k of Dp.keys())if(Z(k,k,new Set([k])))C.add(k);
let out='';
for(const[ref,k]of ord){let v;try{v=V(k)}catch(e){if(e&&typeof e.e=='string')v=e;else throw e}out+=ref+'\t'+fmt(v)+'\n'}
M(U+'/'+id,{recursive:true});W(U+'/'+id+'/values.txt',out);
}catch(e){try{M(U+'/'+id,{recursive:true});W(U+'/'+id+'/values.txt',ord.map(r=>r[0]+'\t0\n').join(''))}catch(_){}}}
