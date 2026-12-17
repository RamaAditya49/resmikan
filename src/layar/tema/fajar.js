// Tema: Fajar Nusantara. Tiap tangan menyalakan kota di malam hari, lalu matahari terbit.
import kecil from '../../gambar/fajar/kecil.jpg';
import bumiMalam from '../../gambar/fajar/bumi-malam.jpg';
import bumiFajar from '../../gambar/fajar/bumi-fajar.jpg';

export default {
  id: 'fajar',
  nama: 'Fajar Nusantara',
  kecil, // gambar kecil di tombol pemilih tema
  gambar: [bumiMalam, bumiFajar],

  // huruf dan letak tulisan. Ukuran dalam persen lebar layar.
  huruf: 'Marcellus, Georgia, serif',
  tebal: 400, // tebal judul
  tebalKecil: 400, // tebal nama dan keterangan
  rata: 'center', // 'left' atau 'center'
  rapat: '0.01em', // jarak antarhuruf judul
  besarPembuka: 11.4, // tulisan besar di layar siaga
  besarAjakan: 6, // "Tempelkan tangan"
  atas: 6.4, // jarak tulisan siaga dari atas

  // warna
  teks: '#ffffff',
  bayang: 'rgba(0,4,16,0.85)', // bayangan di belakang tulisan
  papan: 'transparent', // alas di belakang nama
  alas: '#01030a', // warna dasar sebelum gambar termuat

  // meja operator
  tombol: ['#f0b44c', '#1b1204'], // warna tombol dan warna tulisannya
  kalimatPuncak: 'Matahari terbit di atas Nusantara dan nama terbuka.',

  // suara: satu nada untuk tiap tangan. Kosongkan (null) untuk gendang dan gong.
  nada: [262, 330, 392, 440, 523, 659, 784, 880],
  gelombang: 'sine',

  // gerak dan cahaya, berjalan di kartu grafis
  lukisan: `
float cakrawala(float x){float u=(x-960.)/960.;return 533.+84.*u*u;}
void main(){
 vec2 p=koord(); float fin=uP<0.?0.:smoothstep(0.,2.4,uP); vec2 O=vec2(960.,cakrawala(960.)-4.);
 float z=1.-.012*sin(uT*.11)-.03*fin; vec2 q=(p-O)*z+O; vec3 A=tex(uA,q),B=tex(uB,q);
 float hy=cakrawala(p.x),L=0.,K=0.; vec3 a=vec3(0.); vec3 em=vec3(1.,.72,.32),pt=vec3(1.,.93,.80),bi=vec3(.25,.5,1.);
 float w0=max(uP,0.); float st=sdf(uTeks,p),sh=sdf(uTang,p); vec4 H;float dc,dk;dekat(p,H,dc,dk);
 for(int i=0;i<8;i++){ if(float(i)>=uN)break; float z1=uH[i].z; if(uH[i].w<0.)continue; float dx=p.x-uH[i].x; L+=z1*exp(-dx*dx/32000.); float d=distance(p,uH[i].xy); K+=z1*exp(-d*d/70000.)+1.4*exp(-abs(d-uH[i].w*520.)/60.)*exp(-uH[i].w*1.5);
  float yt=uH[i].y-165.*uS[i].x; if(p.y<yt&&p.y>hy-6.){ float j=(yt-p.y); float lb=4.+j*.03; float naik=smoothstep(0.,60.,uH[i].w*700.-j); a+=em*exp(-abs(dx)/lb)*z1*naik*.75*(.8+.2*sin(j*.06-uT*6.))*(1.-fin); } }
 vec3 c=A*(1.+.12*sin(uT*.8+p.x*.01)*step(hy,p.y)); float kt=smoothstep(.10,.5,lum(A))*step(hy,p.y); c+=A*K*2.6*(.3+kt)*(1.-fin);
 float jh=p.y-hy; float dkt=exp(-abs(jh)/46.); c=mix(c,max(c,B),clamp(L*dkt*.72,0.,.85)*(1.-fin)); a+=mix(bi,em,clamp(L,0.,1.))*L*exp(-abs(jh)/7.)*1.1*(1.-fin); a+=bi*exp(-abs(jh)/5.)*.22*(1.-fin);
 a+=em*uHold*exp(-abs(jh)/18.)*exp(-pow((p.x-960.)/520.,2.))*(.5+.35*sin(uT*3.));
 if(uP>=0.){ vec2 v=p-O; float r=length(v*vec2(.8,1.15)); float m=smoothstep(0.,520.,w0*760.-r); c=mix(c,B,m);
  float an=atan(v.y,v.x),rl=length(v); float sinar=pow(vn(vec2(an*7.+uT*.05,uT*.12)),2.)*.8+pow(vn(vec2(an*17.-uT*.07,3.)),3.)*.9; float ms=smoothstep(.0,.9,w0);
  float lind=1.-.82*exp(-max(st,0.)/46.)*ms; a+=pt*ms*(5200./(rl*rl+1500.))*lind; a+=em*sinar*exp(-rl/430.)*.75*ms*lind; a+=pt*exp(-abs(v.y)/2.6)*exp(-abs(v.x)/(260.+420.*ms))*1.5*ms; a+=pt*exp(-abs(v.x)/2.2)*exp(-abs(v.y)/150.)*.9*ms*lind;
  a+=pt*exp(-w0*2.4)*1.7; a+=em*exp(-abs(rl-w0*900.)/50.)*exp(-w0*1.5)*.9;
  vec2 pr=p/46.; pr.y+=uT*.25; vec2 ip=floor(pr),fp=fract(pr)-.5; a+=em*step(.93,h2(ip))*exp(-dot(fp,fp)*260.)*(.5+.5*sin(uT*2.+h2(ip+3.)*20.))*ms*step(hy,p.y)*1.3; }
 float ada=uBuka*step(-1.5,H.w); 
 if(H.w<0.){ a+=vec3(.75,.85,1.)*exp(-abs(sh)/1.8)*(.7+.35*sin(uT*2.1+H.x))*ada*(1.-fin)*1.1; a+=bi*isi(sh)*.10*ada*(1.-fin); }
 else { float z1=H.z; float re=1.-.35*fin; a+=pt*exp(-abs(sh)/2.4)*1.7*z1*re; a+=em*exp(-max(sh,0.)/24.)*.75*z1*step(0.,sh)*batas(p,H)*re*(1.+.35*uHold*sin(uT*4.+H.x)); a+=mix(em,pt,smoothstep(-40.,0.,sh))*isi(sh)*z1*(.20+.75*smoothstep(-30.,0.,sh)+.16*fin); }
 if(uAngka>.01){ c*=1.-.35*exp(-max(st,0.)/60.)*uAngka; a+=(pt*isi(st)*3.4+em*exp(-max(st,0.)/30.)*.8)*uAngka; }
 if(uP>=0.){ float pas=smoothstep(0.,1.,(w0*900.-200.-abs(p.x-960.))/260.); c*=1.-.45*exp(-max(st,0.)/40.)*pas; a+=vec3(1.)*isi(st)*4.*pas+em*exp(-max(st,0.)/16.)*.22*pas; }
 c=nyala(c,a); if(uF>0.){ float t=isi(st); c=mix(c*(1.-.42*uF),vec3(1.),t*uF); }
 gl_FragColor=vec4(akhir(c,p),1.);}
`
};
