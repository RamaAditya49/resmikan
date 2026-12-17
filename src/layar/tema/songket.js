// Tema: Tenun songket. Benang emas menenun motif dari tiap tangan sampai kain penuh.
import kecil from '../../gambar/songket/kecil.jpg';
import songket from '../../gambar/songket/songket.jpg';

export default {
  id: 'songket',
  nama: 'Tenun songket',
  kecil, // gambar kecil di tombol pemilih tema
  gambar: [songket],

  // huruf dan letak tulisan. Ukuran dalam persen lebar layar.
  huruf: '"Yeseva One", Georgia, serif',
  tebal: 400, // tebal judul
  tebalKecil: 400, // tebal nama dan keterangan
  rata: 'center', // 'left' atau 'center'
  rapat: '0', // jarak antarhuruf judul
  besarPembuka: 10, // tulisan besar di layar siaga
  besarAjakan: 6, // "Tempelkan tangan"
  atas: 3.2, // jarak tulisan siaga dari atas

  // warna
  teks: '#ffe2a0',
  bayang: 'rgba(28,0,6,0.9)', // bayangan di belakang tulisan
  papan: 'rgba(34,0,9,0.86)', // alas di belakang nama
  alas: '#1a0308', // warna dasar sebelum gambar termuat

  // meja operator
  tombol: ['#a3222f', '#ffffff'], // warna tombol dan warna tulisannya
  kalimatPuncak: 'Kain selesai ditenun dan nama terbuka.',

  // suara: satu nada untuk tiap tangan. Kosongkan (null) untuk gendang dan gong.
  nada: null,
  gelombang: null,

  // gerak dan cahaya, berjalan di kartu grafis
  lukisan: `
void main(){
 vec2 p=koord(); vec2 G=vec2(5.,5.),id=floor(p/G),f=fract(p/G),pc=(id+.5)*G; float w0=max(uP,0.),jt=h1(id.y+3.); vec4 H;float dc,dk;dekat(p,H,dc,dk);
 float tn=0.,ki=0.; for(int i=0;i<8;i++){ if(float(i)>=uN)break; float w=uH[i].w; if(w<0.)continue; float dy=abs(pc.y-uH[i].y),dx=abs(pc.x-uH[i].x); float R=250.*uH[i].z+(uP<0.?0.:w0*w0*260.+w0*330.); float u=R*R-dy*dy; if(u<0.)continue; float ex=sqrt(u)*(.84+.30*jt); tn=max(tn,smoothstep(ex,ex-26.,dx)); float grk=uP<0.?exp(-w*1.7):exp(-max(w0-2.6,0.)*3.); ki+=exp(-abs(dx-ex)/7.)*grk; }
 vec3 T=tex(uA,p); float gm=smoothstep(.16,.40,T.g); vec3 em=vec3(1.,.74,.30),te=vec3(1.,.93,.70);
 float sapu=pow(.5+.5*cos(p.x*.0034+p.y*.0021-uT*.85),26.),sapu2=pow(.5+.5*cos(p.x*.0062-p.y*.0016-uT*.6+(jt-.5)*.9),20.);
 vec3 lus=mix(vec3(.10,.006,.018),vec3(.30,.028,.060),pow(sin(f.x*3.14159),.8))*(.75+.5*h1(id.x)); lus*=.75+.35*sin(f.y*3.14159);
 float ts=max(tn,max(uSiaga*(.20+.80*sapu),.07)); vec3 c=mix(lus,T*1.08,ts);
 c*=.80+.20*sin(p.x*.0043+1.4*sin(p.y*.0031+uT*.22)+uT*.18); vec3 a=em*gm*ts*(sapu2*.75+sapu*.5); vec2 kc=floor(p/3.); a+=te*gm*ts*step(.985,h2(kc+floor(uT*3.)))*.9; a+=te*ki*1.5;
 vec2 ph=(floor(p/3.)+.5)*3.; float sh=sdf(uTang,ph),st=sdf(uTeks,ph),shh=sdf(uTang,p),stt=sdf(uTeks,p); float pr=sin(f.y*3.14159); vec3 ben=mix(vec3(.50,.25,.04),vec3(1.,.80,.38),pr)*(.86+.28*jt); ben+=te*(sapu*.55+sapu2*.35); float ada=uBuka*step(-1.5,H.w);
 if(H.w<0.){ float gr=step(abs(sh),3.6)*step(.5,fract((id.x+id.y)*.5)); c=mix(c,ben,gr*ada*(.75+.25*sin(uT*2.2+H.x))*(1.-smoothstep(0.,1.2,w0))); a+=em*exp(-abs(shh)/7.)*.22*ada*(1.-smoothstep(0.,1.2,w0)); }
 else { float z=H.z; float lg=smoothstep(26.,18.,sh)*z; c=mix(c,vec3(.17,.012,.028)*(.7+.6*sin(f.x*3.14159)),lg); a*=1.-lg; float gl=step(abs(sh-13.),2.6)*z; float is=step(sh,0.)*smoothstep(0.,.05,z*1.05-(1.-clamp((pc.y-H.y+170.)/340.,0.,1.))*.999+.0); c=mix(c,ben,max(gl,is)); a+=em*is*(.10+.35*uHold*(.5+.5*sin(uT*4.+H.x))); }
 if(uAngka>.01){ float lg=smoothstep(30.,20.,st)*uAngka; c=mix(c,vec3(.14,.008,.022)*(.7+.6*sin(f.x*3.14159)),lg*.9); c=mix(c,ben*1.1,step(st,0.)*uAngka); a+=em*exp(-max(stt,0.)/26.)*.35*uAngka; }
 if(uP>=0.){ float pas=step(pc.x+jt*220.,w0*1250.-160.); c*=1.-.55*exp(-max(stt,0.)/30.)*smoothstep(0.,1.5,w0); a*=1.-.8*exp(-max(stt,0.)/22.); c=mix(c,min(ben*1.16+.06,1.),step(st,0.)*pas); a+=te*exp(-abs(pc.x+jt*220.-(w0*1250.-160.))/10.)*step(st,0.)*2.; a+=te*exp(-w0*3.)*.6; }
 c=nyala(c,a); if(uF>0.)c=mix(c*(1.-.36*uF),min(ben*1.2+.08,1.),step(st,0.)*uF);
 gl_FragColor=vec4(akhir(c,p),1.);}
`
};
