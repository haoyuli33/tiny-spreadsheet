import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,D,R,N,A,U,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const Y=v=>v?.e,F=x=>x-x==0?x:U,w=v=>Y(v)?v:Math.trunc(v),P=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const n=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>typeof v=='number'?v:v===null?0:Y(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:V)(n.exec(v));
const tt=v=>typeof v=='string'?v:v===null?'':Y(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const tb=v=>typeof v=='boolean'?v:Y(v)?v:v===null?false:typeof v=='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:V;
const h=v=>v===+v?0:typeof v=='string'?1:2;
function s(a,b){let x=h(a),y=h(b);if(a===null)a=[0,'',false][y],x=y;if(b===null)b=[0,'',false][x],y=x;if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const r=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|([A-Z][1-9]\d{0,2}(?::[A-Z][1-9]\d{0,2})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function T(s,S,R){s=s.trim();let o=[],a=0,m;for(;a<s.length;){r.lastIndex=a;m=r.exec(s);if(!m)throw 0;a=r.lastIndex;if(m[1])o.push(['l',+m[1]]);else if(m[2])o.push(['l',m[2].slice(1,-1).replace(/""/g,'"')]);else if(m[3]){let p=m[3].split(':'),u=P(p[0]),v=p[1]&&P(p[1]),n;if(!v){n=['f',u[0],u[1]];S.push(n)}else{n=['g',Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1])];R.push(n)}o.push(n)}else if(m[4])o.push(['w',m[4].toUpperCase()]);else o.push(['o',m[5]])}return o}
function p(s){s=s.replace(/\$/g,'');let S=[],R=[],t=T(s,S,R),i=0;const o=v=>t[i]?.[1]==v&&t[i][0]=='o',bi=(n,p)=>()=>{let a=n();for(;p.includes(t[i]&&t[i][0]=='o'&&t[i][1]);){let q=t[i++][1];a=['b',q,a,n()]}return a},pr=()=>{let e=t[i++];if(!e)throw 0;if(e[0]!='w'&&e[0]!='o')return e;if(e[0]=='w'){if(o('(')){i++;let a=[];for(;!o(')');){a.push(cm());if(!o(','))break;i++}if(!o(')'))throw 0;i++;return['c',e[1],a]}if(e[1]=='TRUE'||e[1]=='FALSE')return['l',e[1]=='TRUE'];return['m',e[1]]}if(e[1]=='('){let g=cm();if(!o(')'))throw 0;i++;return g}throw 0};const un=()=>{let a=o('-')||o('+')?['u',t[i++][1],un()]:pr();for(;o('%');){i++;a=['p',a]}return a};let cm=['^','*/','+-','&','<>=<='].reduce((f,p)=>bi(f,p),un);let r=cm();if(t[i])throw 0;return r.S=S,r.R=R,r}
const e=Date.UTC(1899,11,30);
let a={};
function E(s){return s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
function M(x){let s=new Set([x]),q=[...x.d];for(;q.length;){let y=q.pop();if(y===x)return true;if(s.has(y))continue;s.add(y);q.push(...y.d)}return false}
function u(c,r){let x=a[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.i)return C;if(x.v!==undefined)return x.v;return x.v=(v=>v===null?0:v??V)(g(x.a))}
const k=n=>n[0]=='g'?n:n[0]=='f'?['g',n[1],n[2],n[1],n[2]]:null;
function y(q){let o=[],r=q[2];for(;r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(u(c,r));return o}
function b(a){let o=[];for(let x of a){let q=k(x);for(let v of q?y(q):[g(x)]){if(Y(v))return v;let n=q?v===+v?v:null:tn(v);if(Y(n))return n;n!==null&&o.push(n)}}return o}
function d(v,l,t){let f=-1,k=0,R=h(v);for(let x of l){if(x!==null&&!Y(x)&&h(x)==R){let d=s(x,v);if(t){if(t==1?d<=0:d>=0)f=k;else break}else if(!d)return k}k++}return f}
const EV={l:n=>n[1],f:n=>u(n[1],n[2]),g:()=>V,m:()=>N,u:n=>{let x=tn(g(n[2]));return n[1]=='+'?g(n[2]):Y(x)?x:-x||0},p:n=>((x)=>Y(x)?x:x/100)(tn(g(n[1]))),c:n=>((f)=>f?f(n[2]):N)(i[n[1]]),b:n=>B(n[1],g(n[2]),g(n[3]))};
const g=n=>EV[n[0]](n);
function B(o,a,b){if(o=='&')return((s,t)=>Y(s)?s:Y(t)?t:s+t)(tt(a),tt(b));if('=<>'.includes(o[0]))return Y(a)?a:Y(b)?b:eval('s(a,b)'+(o=='='?'==':o=='<>'?'!=':o)+'0');let x=tn(a),y=tn(b);if(Y(x))return x;if(Y(y))return y;if(o=='/')return y==0?D:F(x/y);if(o=='^'){if(x==0)return y==0?U:y<0?D:0;return(x**y)!=(x**y)?U:F(x**y)}return F(eval('x'+o+'y'))}
const Z=(a,f)=>{let x=b(a);return Y(x)?x:f(x)};
const H=(a,l,h)=>a.length<l||a.length>h?V:0;
let X,Q;const q=(a,l,h)=>{let z=H(a,l,h);if(z)return z;X=g(a[0]);if(Y(X))return X;if(X===null)return A;Q=k(a[1]);if(!Q)return V;return 0};
const j=x=>x.reduce((s,v)=>s+v,0);
const i={
SUM:a=>Z(a,x=>F(j(x))),
AVERAGE:a=>Z(a,x=>x.length?F(j(x)/x.length):D),
MIN:a=>Z(a,x=>x.length?Math.min(...x):0),
MAX:a=>Z(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(let x of a){let q=k(x);if(q){for(let v of y(q))v===+v&&n++;continue}let v=g(x);if(v!==null&&!Y(v)&&(typeof v!='string'||!Y(tn(v))))n++}return n},
IF:a=>{let z=H(a,2,3);if(z)return z;let c=tb(g(a[0]));return Y(c)?c:c?g(a[1]):a.length>2?g(a[2]):false},
VLOOKUP:a=>{let z=q(a,3,4);if(z)return z;let c=w(tn(g(a[2])));if(Y(c))return c;let p=a.length>3?tb(g(a[3])):true;if(Y(p))return p;let k=c<1?V:c>Q[3]-Q[1]+1?R:d(X,y([0,Q[1],Q[2],Q[1],Q[4]]),p?1:0);return Y(k)?k:k<0?A:u(Q[1]+c-1,Q[2]+k)},
INDEX:a=>{let z=H(a,2,3);if(z)return z;let q=k(a[0]);if(!q)return V;let r=w(tn(g(a[1])));if(Y(r))return r;let c=1;if(a.length>2){c=w(tn(g(a[2])));if(Y(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}return r<1||c<1?V:r>q[4]-q[2]+1||c>q[3]-q[1]+1?R:u(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{let z=q(a,2,3);if(z)return z;let t=1;if(a.length>2){t=w(tn(g(a[2])));if(Y(t))return t;t=Math.sign(t)}if(Q[2]!=Q[4]&&Q[1]!=Q[3])return A;let k=d(X,y(Q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=k(x);for(let v of q?y(q):[g(x)]){let t=tt(v);if(Y(t))return t;s+=t}}return s},
LEFT:a=>J(a,1),RIGHT:a=>J(a,0),
LEN:a=>{let z=H(a,1,1);if(z)return z;let t=tt(g(a[0]));return Y(t)?t:t.length},
DATE:a=>{let z=H(a,3,3);if(z)return z;let p=a.map(x=>w(tn(g(x))));for(let v of p)if(Y(v))return v;if(p[0]<1900||p[0]>9999)return U;let s=(Date.UTC(p[0],p[1]-1,p[2])-e)/864e5;return s<61||s>2958465?U:s},
YEAR:a=>G(a,0),MONTH:a=>G(a,1),DAY:a=>G(a,2)};
function J(a,l){let z=H(a,1,2);if(z)return z;let t=tt(g(a[0]));if(Y(t))return t;let n=a.length>1?w(tn(g(a[1]))):1;if(Y(n))return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''}
function G(a,k){let z=H(a,1,1);if(z)return z;let n=tn(g(a[0]));if(Y(n))return n;n=n|0;let d=new Date(e+n*864e5);return n<61||n>2958465?U:[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function K(v){return v===null?'0':Y(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):(v||0)+''}
function L(t){a={};let fm=[];for(let l of t.split('\n').slice(0,-1)){let[g,s]=l.split('\t'),f=s[0]=='=',q=P(g),x={c:q[0],r:q[1],ref:g,f};if(f)x.a=p(s.slice(1)),fm.push(x);else x.v=E(s);a[x.r*32+x.c]=x}fm.forEach(x=>{let o=new Set();for(let s of x.a.S){let g=a[s[2]*32+s[1]];g&&g.f&&o.add(g)}for(let q of x.a.R)for(let g of fm)g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4]&&o.add(g);x.d=o});fm.forEach(x=>x.i=M(x));return fm.reduce((s,x)=>s+x.ref+'\t'+K(u(x.c,x.r))+'\n','')}
process.umask(0);fs.readdirSync(I).forEach(id=>{let d=O+'/'+id;fs.mkdirSync(d,{recursive:true,mode:493});fs.writeFileSync(d+'/values.txt',L(fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8')),{mode:420})})
