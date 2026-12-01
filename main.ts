import fs from'node:fs';
const $=x=>x?.e,G=-22091616e5,cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const[V,J,R,N,Q,U,H]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
function tk(s){const R=/^\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/,o=[];let i=0,m;while(i<s.length){const t=s.slice(i);if(!t.trim())break;m=R.exec(t);i+=m[0].length;o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return o}
function ps(t){let i=0;
const P=()=>{const x=t[i++];
if(x[0]<2)return['l',x[1]];
if(x[0]==2){const p=x[1].split(':');if(p.length<2)return['r',...cc(p[0])];const u=cc(p[0]),w=cc(p[1]);return['g',Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])]}
if(x[0]==3){if(nx()=='('){i++;const A=[];while(nx()!=')'){A.push(K(0));if(nx()!=',')break;i++}i++;return['f',x[1],A]}const b=x[1];return b=='TRUE'?['l',true]:b=='FALSE'?['l',false]:['n',b]}
if(x[1]=='('){const e=K(0);return i++,e}};
const nx=()=>t[i]?.[0]==4?t[i][1]:0;
const Q=()=>{const o=nx();let a='-+'.includes(o)?['u',t[i++][1],Q()]:P();while(nx()=='%'){i++;a=['p',a]}return a};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const K=m=>{let a=Q();while(BP[nx()]>=m){const o=t[i++][1];a=['b',o,a,K(BP[o]+1)]}return a};
return K(0)}
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%)?\s*$/;
const tn=v=>{if(typeof v!='string')return typeof v=='number'?v:v==null?0:$(v)?v:+v;const m=NT.exec(v);return m?m[4]?+m[1]/100:+m[1]:V};
const tt=v=>{if(typeof v=='string')return v;return v==null?'':$(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15)};
const tb=v=>{if(typeof v!='string')return typeof v=='boolean'?v:$(v)?v:v==null?false:v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,w)=>v==null?[0,'',false][rk(w)]:v;
const od=(a,b)=>{if(a==null||b==null){a=z(a,b);b=z(b,a)}const x=rk(a),y=rk(b);return x!=y?x<y?-1:1:x==1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:a<b?-1:a>b?1:0};
const fin=x=>isFinite(x)?x:U;
function run(txt){
const M={},F=[];
for(const m of txt.matchAll(/^([A-Z][1-9]\d?\d?)\t(.*)$/gm)){const r=m[1],s=m[2],[c,w]=cc(r),f=s[0]=='=';
const v=f?undefined:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const o={c,r:w,f,v,ref:r,ast:f?ps(tk(s.slice(1))):null};M[w*32+c]=o;if(f)F.push(o)}
for(const o of F){const s=new Set();
const wk=n=>{if(n[0]=='r'){const k=n[2]*32+n[1],g=M[k];if(g&&g.f)s.add(k);return}if(n[0]=='g'){for(const g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g.r*32+g.c);return}for(const c of n.slice(1))if(Array.isArray(c))typeof c[0]=='string'?wk(c):c.forEach(wk);};
wk(o.ast);o.dep=s}
for(const o of F){const k=o.r*32+o.c,seen=new Set([k]);const dfs=x=>{for(const y of M[x].dep)if(y==k||!seen.has(y)&&seen.add(y)&&dfs(y))return 1;return 0};if(dfs(k))o.v=H}
const val=(c,r)=>{const k=r*32+c,o=M[k];if(!o)return null;if(!o.f)return o.v;o.v??=ev(o.ast)??0;return o.v};
const rc=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:0;
const co=q=>{const a=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)a.push(val(c,r));return a};
const nums=A=>{const o=[];for(const a of A){const q=rc(a);if(q){for(const v of co(q)){if($(v))return v;if(typeof v=='number')o.push(v)}}else{const v=tn(ev(a));if($(v))return v;o.push(v)}}return o};
const lk=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x==null||$(x)||rk(x)!=rk(v))continue;const o=od(x,v),m=t==0?o==0:t==1?o<=0:o>=0;if(m){if(!t)return k;f=k}else if(t)break}return f};
const wh=v=>$(v)?v:Math.trunc(v);
const ag=(A,f)=>{const x=nums(A);return $(x)?x:f(x)};
function bn(o,a,b){
if(o=='&'){const s=tt(a);if($(s))return s;const t=tt(b);return $(t)?t:s+t}
if(o>'9'&&o<'A'){if($(a))return a;if($(b))return b;const c=od(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=tn(a);if($(x))return x;const y=tn(b);if($(y))return y;
if(o!='/'&&o!='^')return fin(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y==0?J:fin(x/y);
if(x==0&&y==0)return U;if(x==0&&y<0)return J;return fin(x**y)}
function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='r')return val(n[1],n[2]);if(k=='g')return V;if(k=='n')return N;
if(k=='u'){if(n[1]=='+')return ev(n[2]);const x=tn(ev(n[2]));return $(x)?x:x==0?0:-x}
if(k=='p'){const x=tn(ev(n[1]));return $(x)?x:x/100}
if(k=='f'){const f=FN[n[1]];return f?f(n[2]):N}
return bn(n[1],ev(n[2]),ev(n[3]))}
function side(A,L){if(A.length<1||A.length>2)return V;const t=tt(ev(A[0]));if($(t))return t;const n=A.length==2?wh(tn(ev(A[1]))):1;if($(n))return n;if(n<0)return V;return L?t.slice(0,n):t.slice(-n||1/0)}
function part(A,k){if(A.length!=1)return V;let n=tn(ev(A[0]));if($(n))return n;n=Math.floor(n);const t=new Date(G+n*864e5);return n<61||n>2958465?U:[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const FN={
SUM:A=>ag(A,x=>fin(x.reduce((a,b)=>a+b,0))),
AVERAGE:A=>ag(A,x=>x.length?fin(x.reduce((a,b)=>a+b,0)/x.length):J),
MIN:A=>ag(A,x=>x.length?Math.min(...x):0),
MAX:A=>ag(A,x=>x.length?Math.max(...x):0),
COUNT:A=>{let n=0;for(const a of A){const q=rc(a);if(q){for(const v of co(q))if(typeof v=='number')n++;continue}const v=ev(a);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!$(tn(v)))n++}return n},
IF:A=>{if(A.length<2||A.length>3)return V;const c=tb(ev(A[0]));if($(c))return c;return c?ev(A[1]):A.length==3?ev(A[2]):false},
VLOOKUP:A=>{if(A.length<3||A.length>4)return V;const v=ev(A[0]);if($(v))return v;if(v==null)return Q;const q=rc(A[1]);if(!q)return V;const col=wh(tn(ev(A[2])));if($(col))return col;const ap=A.length==4?tb(ev(A[3])):true;if($(ap))return ap;if(col<1||col>q[2]-q[0]+1)return col<1?V:R;q[2]=q[0];const k=lk(v,co(q),ap?1:0);return k<0?Q:val(q[0]+col-1,q[1]+k)},
INDEX:A=>{if(A.length<2||A.length>3)return V;const q=rc(A[0]);if(!q)return V;let r=wh(tn(ev(A[1])));if($(r))return r;let c=1;if(A.length==3){c=wh(tn(ev(A[2])));if($(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return val(q[0]+c-1,q[1]+r-1)},
MATCH:A=>{if(A.length<2||A.length>3)return V;const v=ev(A[0]);if($(v))return v;if(v==null)return Q;const q=rc(A[1]);if(!q)return V;let t=1;if(A.length==3){t=wh(tn(ev(A[2])));if($(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return Q;const k=lk(v,co(q),t);return k<0?Q:k+1},
CONCAT:A=>{let s='';for(const a of A){const q=rc(a);for(const v of q?co(q):[ev(a)]){const t=tt(v);if($(t))return t;s+=t}}return s},
LEFT:A=>side(A,true),RIGHT:A=>side(A,false),
LEN:A=>{if(A.length!=1)return V;const t=tt(ev(A[0]));return $(t)?t:t.length},
DATE:A=>{if(A.length!=3)return V;const p=[];for(const a of A){const x=wh(tn(ev(a)));if($(x))return x;p.push(x)}const t=new Date(G);t.setUTCFullYear(p[0],p[1]-1,p[2]);const s=(t-G)/864e5;return p[0]>=1900&&p[0]<=9999&&s>=61&&s<=2958465?s:U},
YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2)};
const out=[];for(const o of F)out.push([o.ref,val(o.c,o.r)]);return out}
const fv=v=>$(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I)){const out=run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',out.map(([r,v])=>r+'\t'+fv(v)+'\n').join(''))}
