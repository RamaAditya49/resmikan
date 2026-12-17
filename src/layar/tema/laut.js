// Tema: Laut menyala. Riak bercahaya dari tiap tangan, lalu ombak menyingkap terumbu karang.
import kecil from '../../gambar/laut/kecil.jpg';
import lautMalam from '../../gambar/laut/laut-malam.jpg';
import lautKarang from '../../gambar/laut/laut-karang.jpg';

export default {
  id: 'laut',
  nama: 'Laut menyala',
  kecil, // gambar kecil di tombol pemilih tema
  gambar: [lautMalam, lautKarang],

  // huruf dan letak tulisan. Ukuran dalam persen lebar layar.
  huruf: 'Syne, "Arial Black", sans-serif',
  tebal: 800, // tebal judul
  tebalKecil: 600, // tebal nama dan keterangan
  rata: 'left', // 'left' atau 'center'
  rapat: '-0.02em', // jarak antarhuruf judul
  besarPembuka: 10.6, // tulisan besar di layar siaga
  besarAjakan: 5.6, // "Tempelkan tangan"
  atas: 6, // jarak tulisan siaga dari atas

  // warna
  teks: '#f2fdff',
  bayang: 'rgba(0,16,30,0.85)', // bayangan di belakang tulisan
  papan: 'rgba(2,22,40,0.62)', // alas di belakang nama
  alas: '#020b16', // warna dasar sebelum gambar termuat

  // meja operator
  tombol: ['#0f7f96', '#ffffff'], // warna tombol dan warna tulisannya
  kalimatPuncak: 'Ombak menyingkap karang dan nama terbuka.',

  // suara: satu nada untuk tiap tangan. Kosongkan (null) untuk gendang dan gong.
  nada: [196, 247, 294, 330, 392, 494, 587, 659],
  gelombang: 'sine',

  // gerak dan cahaya, berjalan di kartu grafis
  lukisan: `
float riak(vec2 p,out float e){ float h=0.;e=0.; for(int i=0;i<8;i++){ if(float(i)>=uN)break; float w=uH[i].w; if(w<0.)continue; float d=distance(p,uH[i].xy)-70.; float fr=w*330.; float en=smoothstep(fr+10.,fr-130.,d)*exp(-max(d,0.)/300.)*(.26+.74*exp(-w*.5)); float s=sin(d*.066-w*6.2); h+=s*en; e+=pow(max(s,0.),3.)*en; }
 if(uSiaga>.01) for(int k=0;k<4;k++){ float fk=float(k),u=uT*.23+fk*.27,id=floor(u),w=fract(u)*4.35; vec2 o=h22(vec2(id,fk+3.))*vec2(1500.,640.)+vec2(260.,380.); float d=distance(p,o),fr=w*230.; float en=smoothstep(fr+10.,fr-110.,d)*exp(-w*.75)*exp(-d/420.); float s=sin((d-fr)*.085); h+=s*en*.9*uSiaga; e+=pow(max(s,0.),3.)*en*uSiaga; } return h; }
float alun(vec2 p){ return (vn(p*.010+vec2(uT*.32,uT*.1))+vn(p*.019-vec2(uT*.12,uT*.42)))*.55+.16*vn(p*.055+vec2(uT*.7,-uT*.4)); }
float tinggi(vec2 p,out float e){ float h=alun(p)+riak(p,e)*.75; if(uP>=0.){ float dk=1e9; for(int i=0;i<8;i++){ if(float(i)>=uN)break; if(uH[i].w>=0.)dk=min(dk,distance(p,uH[i].xy)); } float q=(dk-uP*620.)/90.; h+=2.2*exp(-q*q)*sin(q*3.); e+=2.*exp(-q*q*1.5)*step(uP,3.2); } return h; }
float kaustik(vec2 u,float t){ vec2 p=mod(u*6.28318,6.28318)-250.,i=p;float c=1.;for(int n=0;n<4;n++){float k=t*(1.-3.5/float(n+1));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x/(sin(i.x+k)/.005),p.y/(cos(i.y+k)/.005)));}c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
void main(){
 vec2 p=koord(); float e,e1,e2; float h0=tinggi(p,e),hx=tinggi(p+vec2(4.,0.),e1),hy=tinggi(p+vec2(0.,4.),e2); vec2 n=vec2(hx-h0,hy-h0);
 float w0=max(uP,0.); vec4 H;float dc,dk;dekat(p,H,dc,dk); vec3 nl=normalize(vec3(-n*3.4,1.));
 vec2 rb=n*120.; float sh=sdf(uTang,p+n*70.),st=sdf(uTeks,p+n*(26.+90.*exp(-w0*1.6)));
 vec3 A=tex(uA,p+rb),B=tex(uB,p+rb*.7); float ka=kaustik(p/vec2(620.),uT*.55);
 vec3 bio=vec3(.06,.62,1.),put=vec3(.80,.98,1.),tos=vec3(.10,.95,.90);
 float m=uP<0.?0.:smoothstep(0.,150.,w0*620.-dk+60.*(vn(p*.02)-.5)); float lok=0.; for(int i=0;i<8;i++){ if(float(i)>=uN)break; if(uH[i].w>=0.)lok=max(lok,uH[i].z*smoothstep(uJ*.80,uJ*.30,distance(p+n*60.,uH[i].xy)+26.*(vn(p*.03)-.5))); }
 vec3 c=A*(1.1+.5*uSiaga); vec3 B2=B*(.86+.75*ka*smoothstep(250.,600.,p.y)+.22*ka); c=mix(c,B*(.55+.9*ka)+bio*.12,lok*.85); c=mix(c,B2,m);
 vec3 a=vec3(0.); a+=(bio*.9+tos*.25)*e*(1.-m*.75)*1.35; vec2 ic=floor(p/6.),fc=fract(p/6.)-.5; float pl=step(.90,h2(ic))*exp(-dot(fc,fc)*9.)*(.4+.6*sin(uT*4.+h2(ic+9.)*40.)); a+=bio*pl*(e*2.6+.05+.5*exp(-max(sh,0.)/60.)*max(H.z,0.)*batas(p,H))*(1.-m);
 float sp=pow(max(dot(nl,normalize(vec3(.42,-.55,.85))),0.),46.); a+=put*sp*mix(.20,.34,m); a+=put*exp(-pow((dk-w0*620.)/46.,2.))*step(0.,uP)*1.5*exp(-w0*.35);
 float ada=uBuka*step(-1.5,H.w);
 if(H.w<0.){ a+=put*exp(-abs(sh)/2.)*(.75+.35*sin(uT*2.+H.x))*ada*(1.-m)*1.1; a+=bio*isi(sh)*.16*ada*(1.-m); }
 else { float z=H.z; a+=put*exp(-abs(sh)/3.)*1.5*z; a+=bio*exp(-max(sh,0.)/34.)*1.1*z*batas(p,H)*(1.-m)*(1.+.5*uHold*sin(uT*4.)); c=mix(c,c*(1.-.55*exp(-max(sh,0.)/26.)),m*.8*step(0.,sh)); a+=mix(tos,put,.65)*isi(sh)*z*(.55+.5*ka+.55*smoothstep(-36.,0.,sh)+.35*m); }
 if(uAngka>.01){ a+=(put*isi(st)*3.2+bio*exp(-max(st,0.)/34.)*1.2)*uAngka; }
 a+=put*exp(-w0*2.6)*step(0.,uP)*.9;
 if(uP>=0.){ float pas=smoothstep(.5,1.5,w0-p.x*.0004); c*=1.-.62*exp(-max(st,0.)/52.)*pas; a*=1.-.8*exp(-max(st,0.)/30.)*pas; a+=vec3(1.)*isi(st)*4.*pas+tos*exp(-max(st,0.)/14.)*.25*pas; }
 c=nyala(c,a); if(uF>0.)c=mix(c*(1.-.36*uF),vec3(1.),isi(st)*uF);
 gl_FragColor=vec4(akhir(c,p),1.);}
`
};
