import f from"node:fs";
let _=process.env,I=_.MAKEFUN_INPUT_DIR||"/input",O=_.MAKEFUN_OUTPUT_DIR||"/output";
let[v1,v2,v3,v4,v5,v6,v7]=["#VALUE!","#DIV/0!","#REF!","#N/A","#NUM!","#NAME?","#CIRC!"].map(e=>({e}));
let K=v=>v&&v.e;
let P=t=>{let o=[];for(let l of t.split("\n")){if(!l)continue;let[a,b]=l.split("\t");o.push({r:a,c:a.charCodeAt()-64,w:+a.slice(1),s:b})}return o};
let C=s=>s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
let T=s=>{let o=[],i=0,Q=[[/^\d+(?:\.\d+)?/,m=>+m[0]],[/^"([^"]|"")*"/,m=>m[0].slice(1,-1).replaceAll('""','"')],[/^\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![A-Za-z0-9_.(])/,m=>m[0].split("$").join("")],[/^[A-Za-z_][A-Za-z0-9_.]*/,m=>m[0].toUpperCase()],[/^[<>][=>]?|^[-+*/^&=<>%(),]/,m=>m[0]]];
while(i<s.length){if(s[i]<=" "){i++;continue}let m,k=0;while(k<5&&!(m=Q[k][0].exec(s.slice(i))))k++;if(!m)throw 0;o.push({t:k,v:Q[k][1](m)});i+=m[0].length}return o};
let A=s=>{let z=T(s),i=0;
let o=v=>z[i]?.t==4&&z[i].v==v;
let q=v=>{if(!o(v))throw 0;i++};
let d=x=>{let c=x.charCodeAt()-64,w=+x.slice(1);return{k:2,a:c,b:w,c:c,d:w,s:1}};
let L=()=>{let t=z[i++];if(t===undefined)throw 0;
if(t.t==0||t.t==1)return{k:0,v:t.v};
if(t.t==2){let p=t.v.split(":");if(p.length==1)return d(p[0]);let u=d(p[0]),v=d(p[1]);return{k:2,a:u.a<v.a?u.a:v.a,b:u.b<v.b?u.b:v.b,c:u.a>v.a?u.a:v.a,d:u.b>v.b?u.b:v.b}}
if(t.t==3){if(o("(")){i++;let g=[];while(!o(")")){g.push(Y(0));if(o(","))i++;else break}q(")");return{k:5,n:t.v,g}}return t.v=="TRUE"?{k:0,v:true}:t.v=="FALSE"?{k:0,v:false}:{k:3,n:t.v}}
if(t.t==4&&t.v=="("){let g=Y(0);q(")");return g}
throw 0};
let U=()=>{let n;if(o("-")||o("+")){let p=z[i++].v;n={k:6,p,a:U()}}else n=L();while(o("%")){i++;n={k:7,a:n}}return n};
let Y=k=>{if(k>4)return U();let n=Y(k+1),p=k?["&","+-","*/","^"][k-1]:0;while(z[i]?.t==4&&(k?p.includes(z[i].v):"=<>".includes(z[i].v[0]))){let w=z[i++].v;n={k:4,p:w,l:n,r:Y(k+1)}}return n};
let t=Y(0);if(i<z.length)throw 0;return t};
let D=(y,m,d)=>{let t=new Date(0);t.setUTCFullYear(y,m-1,d);return t/864e5+25569};
let J=s=>{let d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
let V=t=>{let m={},fs=[];
for(let x of P(t)){let f=x.s[0]=="=";x.f=f;x.a=f?A(x.s.slice(1)):0;x.v=f?undefined:C(x.s);m[x.w*32+x.c]=x;if(f)fs.push(x)}
let D2=f=>{let o=new Set(),W=x=>{if(x.k==2)fs.forEach(g=>{if(g.c>=x.a&&g.c<=x.c&&g.w>=x.b&&g.w<=x.d)o.add(g)});else if(x.k==4)W(x.l),W(x.r);else if(x.k==6||x.k==7)W(x.a);else if(x.k==5)x.g.forEach(W)};W(f.a);return o};
for(let f of fs){let R2=w=>{if(w===f)return f.cc=1;if(w.sn===f)return;w.sn=f;D2(w).forEach(R2)};D2(f).forEach(R2)}
let U=(c,r)=>{let x=m[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.cc)return v7;x.v??=j(x.a)??0;return x.v};
let R=/^ *([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?) *(%?) *$/;
let n=v=>typeof v=="number"?v:v===null?0:K(v)?v:typeof v=="boolean"?v?1:0:(q=>q?+q[1]/(q[4]?100:1):v1)(R.exec(v));
let y=v=>typeof v=="string"?v:v===null?"":K(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":v===0?"0":""+ +v.toPrecision(15);
let b=v=>typeof v=="boolean"?v:K(v)?v:v===null?false:typeof v=="number"?v!==0:(v=v.toUpperCase())=="TRUE"?true:v=="FALSE"?false:v1;
let N2=(a,c)=>a===null?(c===null?0:typeof c=="number"?0:typeof c=="string"?"":false):a;
let O=(a,c)=>{a=N2(a,c);c=N2(c,a);let d=typeof a,e=typeof c;if(d!==e)return d=="number"||e=="boolean"?-1:1;if(d=="string")a=a.toLowerCase(),c=c.toLowerCase();return a<c?-1:a>c?1:0};
let F=x=>isFinite(x)?x:v5;
let W2=v=>K(v)?v:Math.trunc(v);
let Z=x=>x.k==2?x:null;
let S2=q=>{let o=[];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++)o.push(U(c,r));return o};
let WA=(a,mm)=>(q=>q?S2(q):(v=>mm?[n(v)]:[v])(j(a)))(Z(a));
let gN=g=>{let o=[];for(let a of g)for(let v of WA(a,1)){if(K(v))return v;typeof v=="number"&&o.push(v)}return o};
let gR=(a,f)=>{let x=gN(a);return K(x)?x:f(x)};
let sK=(a,c)=>a!==null&&!K(a)&&typeof a==typeof c;
let L=(v,l,ty)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(!sK(x,v))continue;let o=O(x,v);if(ty==0){if(o==0)return k}else if(o*ty<=0)f=k;else break}return f};
let sT=(a,l)=>a.length<1||a.length>2?v1:(t=>K(t)?t:(q=>K(q)?q:q<0?v1:l?t.slice(0,q):q==0?"":t.slice(-q))(a[1]?W2(n(j(a[1]))):1))(y(j(a[0])));
let dP=(a,w)=>a.length!=1?v1:(q=>K(q)?q:(q=Math.floor(q))<61||q>2958465?v5:J(q)[w])(n(j(a[0])));
let V0=(a,lo,hi)=>a.length<lo||a.length>hi?v1:(v=>K(v)?v:v===null?v4:(q=>q?[v,q]:v1)(Z(a[1])))(j(a[0]));
let FN={
SUM:a=>gR(a,x=>F(x.reduce((p,q)=>p+q,0))),
AVERAGE:a=>gR(a,x=>x.length?F(x.reduce((p,q)=>p+q,0)/x.length):v2),
MIN:a=>gR(a,x=>x.length?Math.min(...x):0),
MAX:a=>gR(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let q=0;for(let x of a){let r=Z(x);if(r){for(let v of S2(r))q+=+(typeof v=="number")}else{let v=j(x);q+=+(v!==null&&!K(v)&&(typeof v!="string"||!K(n(v))))}}return q},
IF:a=>{if(a.length<2||a.length>3)return v1;let c=b(j(a[0]));if(K(c))return c;return c?j(a[1]):a[2]?j(a[2]):false},
VLOOKUP:a=>{let w=V0(a,3,4);if(K(w))return w;let[v,q]=w,c=W2(n(j(a[2])));if(K(c))return c;let p=a[3]?b(j(a[3])):true;if(K(p))return p;if(c<1)return v1;if(c>q.c-q.a+1)return v3;let k=L(v,S2({...q,c:q.a}),p?1:0);return k<0?v4:U(q.a+c-1,q.b+k)},
INDEX:a=>{if(a.length<2||a.length>3)return v1;let q=Z(a[0]);if(!q)return v1;let r=W2(n(j(a[1])));if(K(r))return r;let c=1;if(a[2]){c=W2(n(j(a[2])));if(K(c))return c}else if(q.b==q.d&&q.c>q.a){c=r;r=1}if(r<1||c<1)return v1;if(r>q.d-q.b+1||c>q.c-q.a+1)return v3;return U(q.a+c-1,q.b+r-1)},
MATCH:a=>{let w=V0(a,2,3);if(K(w))return w;let[v,q]=w,t=1;if(a[2]){let x=W2(n(j(a[2])));if(K(x))return x;t=Math.sign(x)}if(q.b!=q.d&&q.a!=q.c)return v4;let k=L(v,S2(q),t);return k<0?v4:k+1},
CONCAT:a=>{let s="";for(let x of a)for(let v of WA(x,0)){let t=y(v);if(K(t))return t;s+=t}return s},
LEFT:a=>sT(a,1),RIGHT:a=>sT(a,0),
LEN:a=>{if(a.length!=1)return v1;let t=y(j(a[0]));return K(t)?t:t.length},
DATE:a=>{if(a.length!=3)return v1;let p=a.map(x=>W2(n(j(x))));let q=p.find(K);if(q)return q;if(p[0]<1900||p[0]>9999)return v5;let t=p[0]*12+p[1]-1,u=Math.floor(t/12),s=D(u,t-u*12+1,p[2]);return s>=61&&s<=2958465?s:v5},
YEAR:a=>dP(a,0),MONTH:a=>dP(a,1),DAY:a=>dP(a,2)};
let B2=(o,a,c)=>{if(o=="&"){let s=y(a),t=y(c);return K(s)?s:K(t)?t:s+t}
if(o[0]=="="||o[0]=="<"||o[0]==">"){if(K(a))return a;if(K(c))return c;let q=O(a,c);return o=="="?q==0:o=="<>"?q!=0:o=="<"?q<0:o==">"?q>0:o=="<="?q<=0:q>=0}
let x=n(a),z=n(c);if(K(x))return x;if(K(z))return z;
let r={"+":x+z,"-":x-z,"*":x*z}[o];if(r!=null)return F(r);
if(o=="/")return z==0?v2:F(x/z);
if(x==0)return z==0?v5:z<0?v2:0;let p=x**z;return p!=p?v5:F(p)};
let j=x=>{switch(x.k){
case 0:return x.v;
case 2:return x.s?U(x.a,x.b):v1;
case 3:return v6;
case 6:{let v=j(x.a);if(x.p=="+")return v;let q=n(v);return K(q)?q:-q||0}
case 7:{let q=n(j(x.a));return K(q)?q:q/100}
case 5:{let f=FN[x.n];return !f?v6:f(x.g)}
case 4:return B2(x.p,j(x.l),j(x.r))}};
let fV=v=>K(v)?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):v===null?"0":v+"";
return fs.map(f=>f.r+"\t"+fV(U(f.c,f.w))+"\n").join("")};
for(let id of f.readdirSync(I)){f.mkdirSync(O+"/"+id,{recursive:true});f.writeFileSync(O+"/"+id+"/values.txt",V(f.readFileSync(I+"/"+id+"/workbook.txt","utf8")))}
