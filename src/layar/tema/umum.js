// Fungsi bersama untuk semua tema berbasis gambar: posisi, derau, tepi bentuk, cahaya.
export const umum = `
precision highp float;
uniform vec2 uR; uniform float uT,uSiaga,uBuka,uHold,uAngka,uP,uF,uN,uJ; uniform vec4 uH[8]; uniform vec2 uS[8];
uniform sampler2D uTang,uTeks,uA,uB;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec2 koord(){return vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y)/uR*vec2(1920.,1080.);}
vec3 tex(sampler2D s,vec2 p){return texture2D(s,clamp(p/vec2(1920.,1080.),.001,.999)).rgb;}
float sdf(sampler2D t,vec2 p){vec4 c=texture2D(t,clamp(p/vec2(1920.,1080.),.001,.999));float n=(c.r-.5)*32.,f=(c.g-.5)*440.;return abs(f)<13.?n:f;}
float isi(float d){return smoothstep(1.3,-1.3,d);}
float garis(float d,float w){return smoothstep(w+1.2,w,abs(d));}
vec3 nyala(vec3 c,vec3 a){return 1.-(1.-clamp(c,0.,1.))*exp(-max(a,0.));}
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
void dekat(vec2 p,out vec4 H,out float dc,out float dk){dc=1e9;dk=1e9;H=vec4(0.,0.,0.,-2.);for(int i=0;i<8;i++){if(float(i)>=uN)break;float d=distance(p,uH[i].xy);if(d<dc){dc=d;H=uH[i];}if(uH[i].w>=0.)dk=min(dk,d);}}
float batas(vec2 p,vec4 H){return smoothstep(1.,.62,abs(p.x-H.x)/(uJ*.5));}
float kotak(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
vec3 akhir(vec3 c,vec2 p){return c+(h2(gl_FragCoord.xy+fract(uT)*61.)-.5)/200.;}
`;
