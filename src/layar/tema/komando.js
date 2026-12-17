// Tema: Ruang komando. Telapak dipindai jari demi jari, lalu gedung hologram terbangun dari bawah.
import kecil from '../../gambar/komando/kecil.jpg';
import hologram from '../../gambar/komando/hologram.jpg';
import telapak from '../../gambar/komando/telapak.jpg';

export default {
  id: 'komando',
  nama: 'Ruang komando',
  kecil, // gambar kecil di tombol pemilih tema
  gambar: [hologram, telapak],
  ajakan: 'Tempelkan telapak tangan', // menggantikan kalimat ajakan umum, khusus tema ini
  statusTangan: true, // tulis Menunggu / Memindai / Diterima di bawah nama
  jarakNama: 172, // jarak nama di atas tangan

  // huruf dan letak tulisan. Ukuran dalam persen lebar layar.
  huruf: '"Chakra Petch", "Arial Narrow", sans-serif',
  tebal: 700, // tebal judul
  tebalKecil: 500, // tebal nama dan keterangan
  rata: 'left', // 'left' atau 'center'
  rapat: '-0.01em', // jarak antarhuruf judul
  besarPembuka: 10.4, // tulisan besar di layar siaga
  besarAjakan: 5.4, // "Tempelkan tangan"
  atas: 7, // jarak tulisan siaga dari atas

  // warna
  teks: '#eefaff',
  bayang: 'rgba(0,10,18,0.9)', // bayangan di belakang tulisan
  papan: 'transparent', // alas di belakang nama
  alas: '#02060a', // warna dasar sebelum gambar termuat

  // meja operator
  tombol: ['#3fc8ee', '#04141c'], // warna tombol dan warna tulisannya
  kalimatPuncak: 'Gedung terbangun dari cahaya dan nama terbuka.',

  // suara: satu nada untuk tiap tangan. Kosongkan (null) untuk gendang dan gong.
  nada: [440, 494, 587, 659, 740, 880, 988, 1175],
  gelombang: 'square',

  // gerak dan cahaya, berjalan di kartu grafis
  lukisan: `
float dial(vec2 p,float s){float r=length(p),a=atan(p.y,p.x)/6.28318,v=0.;
 v+=garis(r-s,.7)*.55; v+=garis(r-.935*s,s*.012)*step(.38,fract(a*3.+uT*.05))*.55;
 v+=step(.8,fract(a*96.))*step(.845*s,r)*step(r,.885*s)*.6; v+=step(.5,fract(a*12.))*garis(r-.80*s,1.)*.8;
 v+=garis(r-.72*s,s*.007)*step(.62,fract(a*2.-uT*.09))*.9; v+=garis(r-.66*s,.6)*.3; return v;}
void main(){
 vec2 p=koord(); vec3 es=vec3(.72,.94,1.),si=vec3(.10,.62,.92),am=vec3(1.,.62,.18),hj=vec3(.30,1.,.58);
 float fin=uP<0.?0.:smoothstep(.1,1.,uP);
 vec3 c=vec3(.006,.014,.024)+vec3(0.,.026,.045)*exp(-pow(distance(p,vec2(960.,600.))/820.,2.)); vec3 a=vec3(0.);
 vec2 g=abs(fract(p/60.-.5)-.5)*60.; a+=si*.085*(smoothstep(1.3,.2,g.x)+smoothstep(1.3,.2,g.y));
 vec2 g2=abs(fract(p/240.-.5)-.5)*240.; a+=es*.34*max(step(g2.x,1.2)*step(g2.y,8.),step(g2.y,1.2)*step(g2.x,8.));
 float sy=mod(uT*190.,1500.)-200.; a+=si*.10*smoothstep(-150.,0.,p.y-sy)*step(p.y,sy);
 float kol=step(p.x,66.)*step(22.,p.x)+step(1854.,p.x)*step(p.x,1898.); vec2 dq=floor(p/vec2(8.,15.)); a+=si*.5*kol*step(.5,h2(dq+vec2(0.,floor(uT*3.+h1(dq.y)*9.))))*step(.45,fract(p.y/15.))*step(.2,fract(p.x/8.));
 if(uSiaga>.01){ vec2 q=p-vec2(1400.,560.); a+=si*dial(q,470.)*uSiaga*1.2; vec2 u=q/900.+.5; if(abs(q.x)<440.&&abs(q.y)<440.){ float t=texture2D(uB,u).r; float b=360.*sin(uT*.75); float dk=q.y-b; float arah=cos(uT*.75)>0.?1.:-1.; float ekor=exp(-max(-dk*arah,0.)/230.)*step(-dk*arah,400.)*step(dk*arah,0.); a+=mix(si,es,ekor)*t*(.16+1.5*ekor)*uSiaga; a+=es*exp(-abs(dk)/3.)*smoothstep(400.,250.,abs(q.x))*1.3*uSiaga; } }
 float slot=uBuka*max(1.-fin,uF*.9);
 if(slot>.01) for(int i=0;i<8;i++){ if(float(i)>=uN)break; vec4 H=uH[i]; if(H.w<-1.5)continue; vec2 q=p-H.xy; float s=uS[i].x; float mr=uS[i].y;
  // jalur daya ke tengah
  if(H.w>=0.){ float v=smoothstep(1.75,2.3,H.w),y0=H.y+160.*s,yb=985.; float dl=1e9,pj=0.; if(p.y>y0&&p.y<yb){dl=abs(q.x);pj=p.y-y0;} if(abs(p.y-yb)<9.&&(p.x-H.x)*(p.x-960.)<=0.){dl=min(dl,abs(p.y-yb));pj=yb-y0+abs(q.x);} float den=exp(-mod(uT*420.-pj,300.)/70.); a+=hj*smoothstep(2.4,.8,dl)*(.35+1.9*den)*v*slot*(1.+uHold); }
  if(abs(q.x)>178.*s||abs(q.y)>230.*s)continue;
  vec2 b=vec2(134.,158.)*s; float kb=kotak(q,b); float sd=step(b.x-28.*s,abs(q.x))*step(b.y-28.*s,abs(q.y));
  vec2 u=vec2(q.x*mr,q.y)/(300.*s)+.5; float t=(abs(u.x-.5)<.5&&abs(u.y-.5)<.5)?texture2D(uB,u).r:0.;
  if(H.w<0.){ float nf=.5+.5*sin(uT*2.4+float(i)); a+=es*(sd*garis(kb,1.6)*(.7+.5*nf)+garis(kb,.5)*.12)*slot; a+=si*t*(.30+.16*nf)*slot; a+=si*exp(-abs(q.y-(fract(uT*.4+float(i)*.21)*2.-1.)*b.y)/2.)*step(abs(q.x),b.x)*.35*slot; }
  else { float w=H.w,v=smoothstep(1.75,1.95,w),sc=mix(-b.y,b.y,clamp(w/1.25,0.,1.)); float tb=step(q.y,sc); vec3 wr=mix(es,hj,v);
   a+=wr*t*tb*(1.25+1.6*exp(-abs(w-1.85)*5.))*slot; a+=si*t*(1.-tb)*.28*slot;
   a+=am*exp(-abs(q.y-sc)/3.5)*step(abs(q.x),b.x)*step(w,1.3)*2.2*slot; a+=am*.28*exp(-max(sc-q.y,0.)/60.)*step(q.y,sc)*step(abs(q.x),b.x)*step(w,1.3)*slot;
   a+=wr*(sd*garis(kb,2.4)*1.6+garis(kb,.7)*.4)*slot; a+=hj*.10*v*step(kb,0.)*slot; a+=hj*exp(-max(kb,0.)/26.)*.22*v*slot*(1.+.6*uHold*sin(uT*5.));
   for(int j=0;j<5;j++){ float fj=float(j); vec2 tp=j==0?vec2(-43.,-115.):j==1?vec2(7.,-132.):j==2?vec2(57.,-112.):j==3?vec2(98.,-58.):vec2(-108.,0.); tp.x*=mr; tp*=s; float m=smoothstep(.45+fj*.2,.6+fj*.2,w); float kk=kotak(q-tp,vec2(16.*s)); a+=mix(am,hj,v)*garis(kk,1.)*m*1.4*slot; vec2 arh=normalize(tp+vec2(.01,-60.)); float pr=clamp(dot(q-tp,arh),16.*s,40.*s); a+=mix(am,hj,v)*smoothstep(2.,.6,length(q-tp-arh*pr))*m*.9*slot; }
   float rr=(w-1.75)*620.; a+=hj*step(0.,rr)*exp(-abs(length(q)-rr)/9.)*exp(-max(w-1.75,0.)*4.)*2.*slot; }
 }
 float st=sdf(uTeks,p);
 if(uAngka>.01){ vec2 q=p-vec2(960.,250.); a+=si*dial(q,228.)*1.3*uAngka; c*=1.-.5*smoothstep(228.,200.,length(q))*uAngka; a+=es*isi(st)*3.*uAngka+si*exp(-max(st,0.)/18.)*.7*uAngka; }
 if(uP>=0.){ float yl=mix(1130.,330.,smoothstep(.15,2.5,uP)); float gl=exp(-uP*1.3); vec2 q=p; q.x+=(h2(vec2(floor(p.y/9.),floor(uT*14.)))-.5)*90.*gl*step(.6,h1(floor(p.y/9.)+floor(uT*9.))); q.x+=3.*sin(uT*.6+p.y*.004);
  vec3 t=tex(uA,q); float bk=smoothstep(yl-4.,yl+30.,p.y); float gr=1.-.75*uF; a+=t*bk*(2.1+1.8*exp(-max(p.y-yl,0.)/90.)*gl)*(.88+.12*sin(p.y*1.7-uT*7.))*gr; a+=es*exp(-abs(p.y-yl)/3.)*step(uP,2.6)*smoothstep(960.,500.,abs(p.x-960.))*1.6;
  vec2 pc=p/vec2(22.,30.); pc.y+=uT*(1.+h1(floor(pc.x))*2.2); vec2 ic=floor(pc),fc=fract(pc)-.5; float hp=h2(ic); a+=mix(es,am,step(.75,h2(ic+7.)))*step(.955,hp)*exp(-dot(fc*vec2(22.,30.),fc*vec2(22.,30.))/3.)*smoothstep(330.,900.,p.y)*1.5*gr*smoothstep(.4,1.6,uP);
  a+=es*exp(-uP*3.2)*.9; float pas=smoothstep(0.,1.,(uP*1500.-p.x)/260.); float gs=(h2(vec2(floor(p.y/7.),floor(uT*18.)))-.5)*60.*exp(-uP*2.4); float s2=sdf(uTeks,p+vec2(gs,0.)); c*=1.-.6*exp(-max(st,0.)/40.); a*=1.-.55*exp(-max(st,0.)/40.); a+=vec3(1.)*isi(s2)*4.*pas+si*exp(-max(s2,0.)/22.)*.55*pas; }
 gl_FragColor=vec4(akhir(nyala(c,a),p),1.);}
`
};
