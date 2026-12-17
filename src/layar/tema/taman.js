// Tema: Taman mekar. Bunga mekar di sekitar tiap tangan, lalu seluruh taman ikut mekar.
import kecil from '../../gambar/taman/kecil.jpg';
import tamanKuncup from '../../gambar/taman/taman-kuncup.jpg';
import tamanMekar from '../../gambar/taman/taman-mekar.jpg';

export default {
  id: 'taman',
  nama: 'Taman mekar',
  kecil, // gambar kecil di tombol pemilih tema
  gambar: [tamanKuncup, tamanMekar],

  // huruf dan letak tulisan. Ukuran dalam persen lebar layar.
  huruf: 'Caprasimo, Georgia, serif',
  tebal: 400, // tebal judul
  tebalKecil: 400, // tebal nama dan keterangan
  rata: 'center', // 'left' atau 'center'
  rapat: '-0.01em', // jarak antarhuruf judul
  besarPembuka: 12, // tulisan besar di layar siaga
  besarAjakan: 6.2, // "Tempelkan tangan"
  atas: 6, // jarak tulisan siaga dari atas

  // warna
  teks: '#ffffff',
  bayang: 'rgba(0,24,14,0.9)', // bayangan di belakang tulisan
  papan: 'rgba(3,30,19,0.8)', // alas di belakang nama
  alas: '#04180f', // warna dasar sebelum gambar termuat

  // meja operator
  tombol: ['#0d6b47', '#ffffff'], // warna tombol dan warna tulisannya
  kalimatPuncak: 'Seluruh taman mekar dan nama terbuka.',

  // suara: satu nada untuk tiap tangan. Kosongkan (null) untuk gendang dan gong.
  nada: [523, 587, 659, 784, 880, 1047, 1175, 1319],
  gelombang: 'triangle',

  // gerak dan cahaya, berjalan di kartu grafis
  lukisan: `
float kel(vec2 u,float r){float a=atan(u.y,u.x);return length(u)-r*(.78+.22*cos(a*2.));}
void main(){
 vec2 p=koord(); float w0=max(uP,0.); vec2 ay=vec2(sin(uT*.9+p.y*.008+p.x*.003),cos(uT*.7+p.x*.007))*2.2; vec2 pp=p+ay; float S=96.; vec2 ip=floor(pp/S); vec3 c=tex(uA,pp)*(1.05+.12*sin(uT*.5));
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 id=ip+vec2(float(i),float(j)),ce=(id+h22(id)*.8+.1)*S; float hc=h2(id+5.),b=0.,dkk=1e9;
  for(int k=0;k<8;k++){ if(float(k)>=uN)break; float w=uH[k].w; if(w<0.)continue; float d=distance(ce,uH[k].xy+vec2(0.,-8.)); dkk=min(dkk,d); if(d<uJ*.72+hc*34.)b=max(b,smoothstep(0.,.8,w*1.15-d*.0034-hc*.35)); }
  if(uP>=0.)b=max(b,smoothstep(0.,1.,(w0*640.-dkk)*.0032-hc*.45)); if(b<.004)continue;
  float tb=b+.22*sin(b*3.14159); vec2 q=pp-ce; float r=length(q),an=atan(q.y,q.x)+hc*6.28+(1.-b)*1.4,kl=5.+floor(hc*3.); float Rr=tb*S*(.80+.13*cos(an*kl)); if(r>Rr+22.)continue;
  c*=1.-.5*smoothstep(Rr+20.,Rr-4.,r)*step(Rr,r); vec3 B=tex(uB,ce+q/mix(.30,1.,tb)); c=mix(c,B*(1.+.5*sin(b*3.14159))*(1.-.22*smoothstep(Rr-12.,Rr,r)*(1.-step(0.,uP)*smoothstep(0.,2.,w0))),smoothstep(Rr,Rr-2.5,r)); }
 float dkp=1e9; for(int k=0;k<8;k++){ if(float(k)>=uN)break; if(uH[k].w>=0.)dkp=min(dkp,distance(pp,uH[k].xy)); } if(uP>=0.)c=mix(c,tex(uB,pp),smoothstep(0.,260.,w0*640.-dkp-620.));
 vec3 a=vec3(0.); vec3 pu=vec3(1.,.98,.92),em=vec3(1.,.82,.40); float st=sdf(uTeks,p),sh=sdf(uTang,p); vec4 H;float dc,dk;dekat(p,H,dc,dk);
 vec2 k=p/72.; k.y+=uT*.22; k.x+=.4*sin(uT*.3+k.y); vec2 ik=floor(k),fk=fract(k)-.5-(h22(ik)-.5)*.6; a+=em*step(.80,h2(ik+2.))*exp(-dot(fk,fk)*520.)*(.5+.5*sin(uT*2.4+h2(ik)*30.))*(.9+.8*uSiaga);
 float kb=vn(p*.0032+vec2(uT*.05,0.))*vn(p*.006-vec2(uT*.04,uT*.02)); c=mix(c,vec3(.45,.62,.60),kb*.26*(1.-smoothstep(0.,1.5,w0))); a+=em*.10*smoothstep(900.,0.,distance(p,vec2(300.,-100.)))*(.6+.9*smoothstep(0.,2.,w0));
 if(uP>=0.)for(int L=0;L<2;L++){ float fl=float(L); vec2 g=vec2(260.-70.*fl,300.-80.*fl),q=p; q.y-=uT*(64.+40.*fl)*1.; q.x+=40.*sin(uT*.5+p.y*.006+fl*2.); vec2 ix=floor(q/g),fx=(fract(q/g)-.5)*g-(h22(ix+fl*9.)-.5)*g*.55; float hh=h2(ix+fl*17.),an=uT*(.6+hh)+hh*6.3; fx=mat2(cos(an),-sin(an),sin(an),cos(an))*fx; fx.y/=.45+.5*abs(sin(uT*1.1+hh*9.)); float kd=kel(fx,23.-6.*fl); vec3 wk=hh<.35?vec3(1.,.55,.70):hh<.65?vec3(1.,.97,.93):vec3(.98,.35,.42); float mk=smoothstep(1.2,-1.2,kd)*step(.22,h2(ix+3.+fl))*smoothstep(.6,2.2,w0); c=mix(c,wk*(.82+.18*smoothstep(14.,-14.,fx.x)),mk*.95*(1.-.9*smoothstep(26.,10.,st))); }
 float ada=uBuka*step(-1.5,H.w),fin=smoothstep(0.,1.2,w0);
 if(H.w<0.){ a+=pu*exp(-abs(sh)/2.)*(.95+.4*sin(uT*2.+H.x))*ada*(1.-fin); c=mix(c,c*1.5+.03,isi(sh)*.5*ada*(1.-fin)); }
 else { float z=H.z; c*=1.-.6*exp(-max(sh,0.)/20.)*z*step(0.,sh)*batas(p,H); c=mix(c,mix(c*.5+pu*.52,pu,smoothstep(-34.,-2.,sh)),isi(sh)*z); a+=em*exp(-max(sh,0.)/18.)*.35*z*batas(p,H)*(1.+uHold*sin(uT*4.+H.x)); }
 if(uAngka>.01){ vec3 B=tex(uB,vec2(p.x,p.y+430.)); c*=1.-.5*exp(-max(st,0.)/40.)*uAngka; c=mix(c,B*1.12,isi(st)*uAngka); a+=pu*exp(-abs(st)/2.6)*2.2*uAngka+em*exp(-max(st,0.)/28.)*.5*uAngka; }
 a+=pu*exp(-w0*2.8)*step(0.,uP)*.8;
 if(uP>=0.){ float pas=smoothstep(.35,1.2,w0-abs(p.x-960.)*.0006); c*=1.-.58*exp(-max(st,0.)/44.)*pas; c=mix(c,vec3(1.),isi(st)*pas); }
 c=nyala(c,a); if(uF>0.)c=mix(c*(1.-.34*uF),vec3(1.),isi(st)*uF);
 gl_FragColor=vec4(akhir(c,p),1.);}
`
};
