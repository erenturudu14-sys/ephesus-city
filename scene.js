// Ephesus City: kütüphanesiz WebGL2 oyunu. Birim metre; x doğu, y yukarı, z güney.
function scene(RG){
let dead=false;
const oku=k=>{try{return localStorage.getItem(k)}catch(e){return null}},yazK=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
/* ================= DİL: Türkçe ya da İngilizce ================= */
const DIL=(()=>{try{const d=localStorage.getItem('ec-dil');if(d)return d}catch(e){}try{if(Intl.DateTimeFormat().resolvedOptions().timeZone==='Europe/Istanbul')return'tr'}catch(e){}return(navigator.language||'tr').toLowerCase().startsWith('tr')?'tr':'en'})(),EN=DIL==='en';
const dilSec=d=>{try{localStorage.setItem('ec-dil',d)}catch(e){}location.reload()};
const SZ=Object.fromEntries(`Yağmur başladı, yollar kaygan.|It started to rain. Roads are slippery.
Paz|Sun
Pzt|Mon
Sal|Tue
Çar|Wed
Per|Thu
Cum|Fri
Cmt|Sat
Benzin|Fuel
Hasar|Damage
km/sa|km/h
Benzin bitti. Yol yardımı çağırabilirsin.|Out of fuel. You can call roadside help.
Benzin azaldı. Göstergeye dokun, en yakın benzinliğe git.|Fuel is low. Tap the gauge to find the nearest gas station.
Araç bozuldu. Yol yardımı çağır.|The car broke down. Call roadside help.
Araç ağır hasarlı, yavaşladı. Tamirciye götür.|Heavy damage slows the car down. Take it to the repair shop.
Yol yardımı|Roadside help
Tamir ettir|Repair
Benzin al|Refuel
Paran yok. Önce bir iş bitir.|You have no money. Finish a job first.
Paran yettiği kadar benzin aldın.|You bought as much fuel as you could afford.
Depo doldu.|The tank is full.
Paran yettiği kadar tamir edildi.|Repaired as far as your money went.
Araç tamir edildi.|The car is repaired.
Yol yardımı geldi, araç çalışıyor.|Roadside help came. The car runs again.
Önce elindeki işi bitir ya da bırak.|Finish or quit your current job first.
Yolu göster|Show the way
Araç sağlam|No damage
Tamirciye git|Go to repair shop
Yolda kalırsan gelir: biraz benzin koyar, aracı yürür hâle getirir. En çok ₺150|Comes when you are stranded: adds some fuel and gets the car moving. ₺150 at most
Çağır|Call
Kırmızıda geçtin. Ceza ₺50|You ran a red light. Fine: ₺50
Bugün cumartesi: pazar kuruldu, haritada işaretli.|It is Saturday: the street market is open. See the map.
Erkek|Man
Kadın|Woman
Gömlek, pantolon|Shirt, trousers
Tişört, şort|T-shirt, shorts
Uzun kollu|Long sleeves
Bluz, kot|Blouse, jeans
Elbise|Dress
Pardösü, başörtüsü|Long coat, headscarf
Ten|Skin
Saç|Hair
Üst|Top
Alt|Bottom
Örtü|Scarf
Taksi|Taxi
Motosiklet|Motorbike
Hatchback|Hatchback
Klasik sedan|Classic sedan
Kurye scooter’ı|Delivery scooter
Trafik polisi aracı|Traffic police car
Hızlı motosiklet|Fast motorbike
Minibüs|Minibus
Pikap|Pickup
Dolmuş|Dolmuş minibus
Araç yola alındı.|The car was moved back to the road.
1. şahıs|1st person
3. şahıs|3rd person
İş bul|Jobs
Garaj|Garage
Menü|Menu
Radyo|Radio
İşi bırak|Quit job
Korna|Horn
Siren|Siren
Bin|Get in
İn|Get out
Fren|Brake
Gaz|Gas
Zıpla|Jump
Gitmek istediğin yere dokun, yol çizilsin.|Tap where you want to go to draw a route.
İş sürerken yol, işin adresine gider.|During a job the route leads to the job address.
Yakınlaş|Zoom in
Uzaklaş|Zoom out
Kapat|Close
Oyuncu|Player
Vardın.|You have arrived.
Yolcu taksi bekliyor. Taksinle gel.|The passenger wants a taxi. Come with your taxi.
Yolcu geliyor, bekle.|The passenger is coming, wait.
İşaretlediğin yer|Your marker
İşareti kaldır|Remove marker
geç kaldın|you are late
Taksi yolcusu|Taxi passenger
Taksinle yolcuyu al, istediği yere bırak. Hızlı ve kazasız sürersen bahşiş var.|Pick up a passenger with your taxi and drop them off. Drive fast and safely for a tip.
Al|Take
Kurye paketi|Delivery
Paketi dükkândan al, adrese götür. Motosiklet, araba ya da yürüyerek olur.|Collect the package from the shop and deliver it by motorbike, by car or on foot.
Çağırdığın araç yakınındaki yola gelir.|The vehicle you call comes to a road near you.
Şu an kullanıyorsun|You are driving it
Garajda|In the garage
büyük yük, kuryede 1,5 kat ücret|big loads, 1.5x delivery pay
arazide hızlı|fast off-road
Satın al|Buy
Grafik|Graphics
Otomatik, cihazının hızını ölçüp görüntüyü kendi ayarlar. Seçince oyun yeniden açılır, kaydın durur.|Automatic measures your device and adjusts the picture. The game restarts when you choose; your save is kept.
Otomatik|Automatic
Önerilen, her cihaza uyar|Recommended, fits every device
Hafif|Light
En akıcı, sade görüntü|Smoothest, simple picture
Orta|Medium
Dengeli|Balanced
Yüksek|High
Güçlü cihazlar için, en ayrıntılı|For strong devices, most detail
Seçili|Selected
Seç|Choose
Hava durumu|Weather
Yağmur|Rain
Yollar ıslanır, fren mesafesi uzar|Roads get wet and braking takes longer
Kapalı|Off
Açık|On
Arada bir|Sometimes
Sürekli|Always
Kar yağışı|Snowfall
Oyun takılırsa azalt ya da kapat|Reduce or turn off if the game stutters
Az|Light
Çok|Heavy
Yerdeki kar|Snow on the ground
Çatılar ve sokaklar beyaz, yollar kaygan olur|White roofs and streets, slippery roads
Oyun durdu|Game paused
Devam et|Continue
Karakteri değiştir|Change character
Sesi aç|Sound on
Sesi kapat|Sound off
Tam ekran|Full screen
Tam ekrandan çık|Exit full screen
Ana ekran|Main screen
Karakterini oluştur|Create your character
Adın|Your name
Kişi|Person
Kıyafet|Outfit
Desen|Pattern
Düz|Plain
Çizgili|Striped
Kareli|Checked
Sakal|Beard
Yok|None
Kirli|Stubble
Sakallı|Full beard
Oyna|Play
Geri|Back
Taksin ve motosikletin yanında. Yaklaşıp “Bin”e bas.|Your taxi and motorbike are next to you. Walk up and press “Get in”.
Yeni oyun|New game
Kayıt silinsin mi? Evet|Delete your save? Yes
Tarayıcın eski, oyun açılamadı. Tarayıcını güncelle ya da Chrome ile dene.|Your browser is too old for the game. Update it or try Chrome.
Oyun açılamadı. Bağlantını kontrol edip sayfayı yenile.|The game could not start. Check your connection and reload the page.
Oyun açılamadı. Sayfayı yenileyip yeniden dene.|The game could not start. Reload the page and try again.
Bu tarayıcıda WebGL 2 kapalı; 3D sahne açılamıyor.|WebGL 2 is off in this browser, so the 3D scene cannot open.
Bırakıldı.|Job cancelled.
Önce dur.|Stop first.
Yayaya yol ver.|Give way to pedestrians.
Dikkatli sür, bahşiş düşüyor.|Drive carefully, your tip is shrinking.
Yeni: dolmuş şoförü ol, radyoyu aç|New: drive a dolmuş, turn on the radio
Selçuk ve Efes yükleniyor|Loading Selçuk and Ephesus
Selçuk ve Efes yükleniyor…|Loading Selçuk and Ephesus…
Benzinlik|Gas station
Oto tamir|Repair shop
Cumartesi pazarı|Saturday market
Efes|Ephesus
Ayasuluk Kalesi|Ayasuluk Castle
İsa Bey Camii|İsa Bey Mosque
Aziz Yuhanna Bazilikası|Basilica of St. John
Artemis Tapınağı|Temple of Artemis
Selçuk Garı|Selçuk Station
Efes Müzesi|Ephesus Museum
Otogar|Bus station
Celsus Kütüphanesi|Library of Celsus
Büyük Tiyatro|Great Theatre
Hadrian Tapınağı|Temple of Hadrian
Yamaç Evler|Terrace Houses
Liman Caddesi|Harbour Street
Meryem Kilisesi|Church of Mary
Stadyum|Stadium
Dolmuş şoförlüğü|Dolmuş driver
Bu bir şehir minibüsü. Duraklardan yolcu al, para üstünü doğru ver, isteyen yolcuyu yolda indir.|A dolmuş is a shared minibus. Pick up passengers at stops, give the right change and let them off along the way.
Dolmuşun yakınında. Bin, ilk durağa git.|Your dolmuş is nearby. Get in and drive to the first stop.
Dolmuşa bin|Get in the dolmuş
Kaptan, müsait bir yerde inecek var!|Driver, let me off anywhere you can stop!
Müsait bir yerde dur!|Stop where it is safe!
İyi günler kaptan, hayırlı işler!|Thanks driver, have a good day!
Kaptan, geçtin ya!|Driver, you passed it!
Yavaş kaptan, düşeceğiz!|Easy driver, we are falling over!
Kaptan, para üstümü vermedin!|Driver, you did not give me my change!
Üstü tamam, sağ ol kaptan.|That is right, thanks driver.
Kaptan, eksik verdin!|Driver, this is too little!
Fazla verdin, yolcu cebine attı.|You gave too much. The passenger kept it.
Parayı tam verdi.|Paid with exact change.
Son durak, herkes iniyor.|Last stop, everyone gets off.
Yolcular biniyor.|Passengers are getting on.
Yolcular binene kadar bekle.|Wait for the passengers to get on.
Topladığın parayı aldın.|You kept the fares you collected.
Yakında durak yok. Selçuk merkeze gel.|There are no stops nearby. Come to the centre of Selçuk.
Hat bitti!|Route finished!
Yolculardan toplanan|Fares collected
Memnuniyet primi|Satisfaction bonus
Bir tur daha|One more round
Bitir|Finish
Radyo kapandı.|Radio off.
Radyo: Ege FM|Radio: Ege FM
Radyo: Şehir FM|Radio: Şehir FM
Radyo: Gece FM|Radio: Gece FM
Hızlı ol, yol boş değil!|Hurry up, people are waiting!
Şehir kuruluyor|Building the city
Arkadaşına gönder|Send to a friend`.split('\n').map(l=>l.split('|')));
const KL=[[/^En yakın benzinlik: (.+), (\d+) m\. Depoyu doldurmak (.+)$/,'Nearest gas station: $1, $2 m. Full tank $3'],[/^Benzin: %(\d+)$/,'Fuel: $1%'],[/^Hasar: %(\d+)$/,'Damage: $1%'],[/^Tamir (₺.+)$/,'Repair $1'],
  [/^(.+) lütfen!$/,(a,b)=>CV(b)+', please!'],[/^Paketi aldın\. Götür: (.+)$/,(a,b)=>'You have the package. Take it to: '+CV(b)],[/^Yolcu indi\. (.+)$/,(a,b)=>'Passenger dropped off. '+CV(b)],[/^Teslim edildi\. (.+)$/,(a,b)=>'Delivered. '+CV(b)],[/^(₺\S+) bahşiş dahil\.$/,'$1 tip included.'],[/^Geç kaldığın için bahşiş yok\.$/,'No tip because you were late.'],
  [/^Yolcuyu al: (.+)$/,(a,b)=>'Pick up: '+CV(b)],[/^Paketi al: (.+)$/,(a,b)=>'Collect package: '+CV(b)],[/^Yolcuyu bırak: (.+)$/,(a,b)=>'Drop off: '+CV(b)],[/^Teslim et: (.+)$/,(a,b)=>'Deliver to: '+CV(b)],[/^Yolcu bekliyor: (.+)$/,(a,b)=>'Passenger waiting: '+CV(b)],[/^Paket hazır: (.+)$/,(a,b)=>'Package ready: '+CV(b)],
  [/^(\d+) sn$/,'$1 s'],[/^(\d+),(\d) km$/,'$1.$2 km'],[/^(\d+) m uzakta$/,'$1 m away'],[/^en çok (\d+) km\/sa$/,'top speed $1 km/h'],[/^(.+) artık senin\.$/,(a,b)=>CV(b)+' is yours now.'],[/^(.+) yolda, (\d+) m yakınında\.$/,(a,b,c)=>CV(b)+' is waiting, '+c+' m away.'],[/^(\d+) iş tamamladın\. 1 oyun saati 1 dakika sürer\.$/,'You finished $1 jobs. 1 game hour is 1 minute.'],[/^Grafik: (.+)$/,(a,b)=>'Graphics: '+CV(b)],
  [/^(Paz|Pzt|Sal|Çar|Per|Cum|Cmt) (\d\d:\d\d)$/,(a,b,c)=>SZ[b]+' '+c],[/^(.+) rengi (\d+)$/,(a,b,c)=>CV(b)+' colour '+c],[/^Harita verisi: © $/,'Map data: © '],[/^Harita verisi yüklenemedi/,'Map data could not be loaded'],
  [/^Durak (\d+)\/(\d+): (.+)$/,'Stop $1/$2: $3'],[/^Durak (\d+)\/(\d+)$/,'Stop $1/$2'],[/^Yolcu (\d+)\/(\d+)$/,'Passengers $1/$2'],[/^Memnuniyet %(\d+)$/,'Happy $1%'],[/^(\d+) kişi (₺\S+) uzattı\. Ücret (₺\S+)\. Üstü kaç\?$/,(a,b,c,d)=>(b==='1'?'1 person':b+' people')+' gave '+c+'. Fare: '+d+'. How much change?'],[/^(\d+) kişi indi\.$/,'$1 got off.'],[/^(\d+) yolcu taşıdın\. Yolcuların %(\d+) memnun\.$/,'You carried $1 passengers. Satisfaction: $2%.']];
function CV(s){if(!EN||!s)return s;const a=s.match(/^(\s*)([\s\S]*?)(\s*)$/),t=a[2];if(!t)return s;if(t in SZ)return a[1]+SZ[t]+a[3];if(t.includes(' · '))return a[1]+t.split(' · ').map(CV).join(' · ')+a[3];for(const[r,y]of KL)if(r.test(s))return s.replace(r,y);for(const[r,y]of KL)if(r.test(t))return a[1]+t.replace(r,y)+a[3];return s}
if(EN){document.documentElement.lang='en';const gez=n=>{if(n.nodeType===3){const c=CV(n.data);if(c!==n.data)n.data=c}else if(n.nodeType===1&&!/^(STYLE|SCRIPT|INPUT)$/.test(n.tagName)){const l=n.getAttribute('aria-label');if(l){const c=CV(l);if(c!==l)n.setAttribute('aria-label',c)}for(const k of n.childNodes)gez(k)}};gez(document.body);
  new MutationObserver(L=>{for(const m of L)if(m.type==='characterData')gez(m.target);else for(const n of m.addedNodes)gez(n)}).observe(document.body,{subtree:true,childList:true,characterData:true})}
// her cihaz kendi hızını bulur: kademe ölçülen kare süresine göre iner ya da çıkar
const TEL=Math.min(screen.width,screen.height)<560,KAL=oku('ec-grafik')||'oto',KAY=oku('ec-sev'),SEV=[
{cap:.6,hq:.2,bina:380,sis:.0024,agac:180,yer:900,rel:false,yar:2},
{cap:.85,hq:.28,bina:520,sis:.0018,agac:260,yer:1200,rel:false,yar:2},
{cap:1.1,hq:.34,bina:700,sis:.0013,agac:380,yer:1700,rel:false,yar:2},
{cap:1.25,hq:.45,bina:1100,sis:.0007,agac:600,yer:3000,rel:false,yar:1},
{cap:1.5,hq:.62,bina:2200,sis:0,agac:1200,yer:0,rel:true,yar:1},
{cap:1.75,hq:.8,bina:3400,sis:0,agac:2200,yer:0,rel:true,yar:1},
{cap:2,hq:1,bina:6000,sis:0,agac:5000,yer:0,rel:true,yar:1}];
const [SMIN,SMAX]={oto:[0,TEL?4:5],dusuk:[0,2],orta:[2,4],yuksek:[5,6]}[KAL]||[0,5];
let sev=Math.max(SMIN,Math.min(SMAX,KAL==='oto'?(KAY===null?(TEL?2:4):+KAY):{dusuk:1,orta:4,yuksek:6}[KAL])),Q=SEV[sev],tavan=SMAX,olc=0,olcN=0,olcT=0,sisN=-1;
const HAFIF=KAL==='dusuk'||KAL==='oto'&&(TEL||sev<2);const isA=p=>p[0]<-1700&&p[0]>-4100&&p[1]>-250;
const $=i=>document.getElementById(i),{sin,cos,min,max,hypot,PI,floor,abs,sqrt}=Math;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
const rnd=i=>{const s=sin(i*127.1+311.7)*43758.5453;return s-floor(s)};
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];

/* ---------- arazi: Copernicus GLO-30 uydu yükseklik modeli, 24 m ızgara, üçgenlenmiş ---------- */
let TE={nx:1,nz:1,h:[0,0,0,0]},TW=1,TH=1;
const terrain=(o,w,h)=>{TE={nx:o.nx,nz:o.nz,h:Float32Array.from(o.h,v=>v/10)};TW=w;TH=h};
const hAt=(i,j)=>TE.h[min(TE.nz,max(0,j))*(TE.nx+1)+min(TE.nx,max(0,i))];
function ground(x,z){const a=clamp((x+TW)/(2*TW),0,1)*TE.nx,b=clamp((z+TH)/(2*TH),0,1)*TE.nz,i=min(TE.nx-1,floor(a)),j=min(TE.nz-1,floor(b)),u=a-i,v=b-j,p=hAt(i,j),q=hAt(i+1,j+1);
  if(u>v){const r=hAt(i+1,j);return p+(r-p)*u+(q-r)*v}const r=hAt(i,j+1);return p+(q-r)*u+(r-p)*v}
function slopeN(x,z){ // yumuşak normal: köşe türevlerinin ara değeri
  const a=clamp((x+TW)/(2*TW),0,1)*TE.nx,b=clamp((z+TH)/(2*TH),0,1)*TE.nz,i=min(TE.nx-1,floor(a)),j=min(TE.nz-1,floor(b)),u=a-i,v=b-j,X=4*TW/TE.nx,Z=4*TH/TE.nz;let nx=0,nz=0;
  for(const[p,q,w]of[[0,0,(1-u)*(1-v)],[1,0,u*(1-v)],[0,1,(1-u)*v],[1,1,u*v]]){nx+=w*(hAt(i+p-1,j+q)-hAt(i+p+1,j+q))/X;nz+=w*(hAt(i+p,j+q-1)-hAt(i+p,j+q+1))/Z}
  const k=hypot(nx,1,nz);return[nx/k,1/k,nz/k]}

/* ---------- ağ kurucu ---------- */
class Mesh{
  constructor(){this.n=0;this.cap=1<<14;this.buf=new ArrayBuffer(this.cap*28);this.view()}
  view(){this.f=new Float32Array(this.buf);this.b=new Uint8Array(this.buf);this.s=new Int8Array(this.buf)}
  v(x,y,z,nx,ny,nz,c,a=0,u=0,w=0){
    if(this.n===this.cap){const o=this.b;this.cap*=2;this.buf=new ArrayBuffer(this.cap*28);this.view();this.b.set(o)}
    const i=this.n*7,j=this.n*28;this.f[i]=x;this.f[i+1]=y;this.f[i+2]=z;
    this.s[j+12]=nx*127;this.s[j+13]=ny*127;this.s[j+14]=nz*127;
    this.b[j+16]=c[0];this.b[j+17]=c[1];this.b[j+18]=c[2];this.b[j+19]=a;this.f[i+5]=u;this.f[i+6]=w;this.n++}
  tri(a,b,c,col,al=0){ // yönü yukarı/dışa verilen sırayla
    const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
    let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=hypot(x,y,z)||1;x/=l;y/=l;z/=l;
    for(const p of[a,b,c])this.v(p[0],p[1],p[2],x,y,z,col,al)}
  quad(a,b,c,d,col,al=0){this.tri(a,b,c,col,al);this.tri(a,c,d,col,al)}
}
const area2=p=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return s};
function clean(p,tol=.03){ // yinelenen ve doğrusal köşeleri at
  p=p.filter((q,i)=>{const r=p[(i+p.length-1)%p.length];return hypot(q[0]-r[0],q[1]-r[1])>.05});
  let ch=true;while(ch&&p.length>3){ch=false;for(let i=0;i<p.length;i++){const a=p[(i+p.length-1)%p.length],b=p[i],c=p[(i+1)%p.length];
    const x=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]),l=hypot(b[0]-a[0],b[1]-a[1])*hypot(c[0]-b[0],c[1]-b[1]);
    if(abs(x)<tol*l){p.splice(i,1);ch=true;break}}}
  return p}
function ears(p){ // p saat yönü farketmez; üçgen indisleri
  const n=p.length,o=[...Array(n).keys()],T=[];if(area2(p)<0)o.reverse();
  const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);let g=0;
  while(o.length>3&&g<o.length){let i=0,hit=false;
    for(;i<o.length;i++){const A=o[(i+o.length-1)%o.length],B=o[i],C=o[(i+1)%o.length],a=p[A],b=p[B],c=p[C];
      if(cr(a,b,c)<=0)continue;let ok=true;
      for(const k of o){if(k===A||k===B||k===C)continue;const q=p[k];if((q[0]===a[0]&&q[1]===a[1])||(q[0]===c[0]&&q[1]===c[1]))continue;
        if(cr(a,b,q)>=0&&cr(b,c,q)>=0&&cr(c,a,q)>=0){ok=false;break}}
      if(ok){T.push([A,B,C]);o.splice(i,1);hit=true;break}}
    if(!hit){o.splice(0,1);g++}}
  if(o.length===3)T.push([...o]);return T}

const G=new Mesh(),RL=new Mesh();let M=new Mesh(); // RL: korkuluklar
const VS=1.35,FH=3*VS; // VS: görsel yükseltme, FH: kat boyu
let GM=0; // zemin malzemesi: 1 asfalt 2 kaldırım 3 çim 4 toprak 5 parke taşı
const TL=20,ST=30; // yapı malzemesi alfa kodu: kiremit, taş
const lift=l=>.1+l*.13;
// örtü: her parça arazi üçgenlerinin kenarlarından kesilir, böylece yol ve bahçe zemine tam oturur
const cut=(p,f)=>{const o=[];for(let i=0,n=p.length;i<n;i++){const a=p[i],b=p[(i+1)%n],x=f(a),y=f(b);if(x>=0)o.push(a);if(x>0&&y<0||x<0&&y>0){const t=x/(x-y);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return o};
const gv=(x,z,col,l)=>{const n=slopeN(x,z);G.v(x,ground(x,z),z,n[0],n[1],n[2],col,10,lift(l),GM)};
function flatTri(a,b,c,col,l){
  const k=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(abs(k)<1e-6)return;const T=k<0?[a,b,c]:[a,c,b],sx=2*TW/TE.nx,sz=2*TH/TE.nz;
  const emit=p=>{for(let i=2;i<p.length;i++){const A=p[0],B=p[i-1],C=p[i];if(abs((B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]))<1e-4)continue;gv(A[0],A[1],col,l);gv(B[0],B[1],col,l);gv(C[0],C[1],col,l)}};
  const ci=v=>clamp(floor((v+TW)/sx),0,TE.nx-1),cj=v=>clamp(floor((v+TH)/sz),0,TE.nz-1),i0=ci(min(a[0],b[0],c[0])),i1=ci(max(a[0],b[0],c[0])),j0=cj(min(a[1],b[1],c[1])),j1=cj(max(a[1],b[1],c[1]));
  for(let i=i0;i<=i1;i++){const x0=i*sx-TW;let P=T;if(i>i0)P=cut(P,q=>q[0]-x0);if(i<i1)P=cut(P,q=>x0+sx-q[0]);if(P.length<3)continue;
    for(let j=j0;j<=j1;j++){const z0=j*sz-TH;let Q=P;if(j>j0)Q=cut(Q,q=>q[1]-z0);if(j<j1)Q=cut(Q,q=>z0+sz-q[1]);if(Q.length<3)continue;
      const d=q=>(q[0]-x0)/sx-(q[1]-z0)/sz;let lo=0,hi=0;for(const q of Q){const e=d(q);lo=min(lo,e);hi=max(hi,e)}
      if(lo>-1e-5||hi<1e-5)emit(Q);else{const A=cut(Q,d),B=cut(Q,q=>-d(q));A.length>2&&emit(A);B.length>2&&emit(B)}}}}
let KTN=0;const flat=(p,col,l)=>{l+=(KTN++%6)*.15;for(const[a,b,c]of ears(p))flatTri(p[a],p[b],p[c],col,l)};
function ribbon(p,w,col,l,caps=true){l+=(KTN++%6)*.15;
  p=p.filter((q,i)=>!i||hypot(q[0]-p[i-1][0],q[1]-p[i-1][1])>.05);if(p.length<2)return;
  const s=p.map((q,i)=>{const a=p[max(0,i-1)],c=p[min(p.length-1,i+1)];
    const d=(u,v)=>{const k=hypot(v[0]-u[0],v[1]-u[1])||1;return[(v[0]-u[0])/k,(v[1]-u[1])/k]};
    const d1=i?d(a,q):d(q,c),d2=i<p.length-1?d(q,c):d1;let nx=-(d1[1]+d2[1]),nz=d1[0]+d2[0];const k=hypot(nx,nz)||1;nx/=k;nz/=k;
    const m=w/2/max(.5,abs(-nx*d1[1]+nz*d1[0]));return[[q[0]+nx*m,q[1]+nz*m],[q[0]-nx*m,q[1]-nz*m]]});
  for(let i=1;i<s.length;i++){flatTri(s[i-1][0],s[i-1][1],s[i][1],col,l);flatTri(s[i-1][0],s[i][1],s[i][0],col,l)}
  if(caps&&w>2.5)for(const q of[p[0],p[p.length-1]])for(let i=0;i<8;i++){const a=i*PI/4,b=a+PI/4;
    flatTri(q,[q[0]+cos(a)*w/2,q[1]+sin(a)*w/2],[q[0]+cos(b)*w/2,q[1]+sin(b)*w/2],col,l)}}
let REC=[],recOn=false,MAPD=null;
function box(x,y,z,dx,dz,hw,hl,h,col,al=0){ // dx,dz uzunluk yönü
  if(recOn&&h>.6){const g=ground(x,z);if(y<g+.9&&y+h>g+.55)REC.push([x,z,dx,dz,hw,hl])}
  const P=(a,b,t)=>[x+dx*a*hl-dz*b*hw,y+t*h,z+dz*a*hl+dx*b*hw];
  const c=[[-1,-1],[1,-1],[1,1],[-1,1]];
  for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4];M.quad(P(...a,0),P(...a,1),P(...b,1),P(...b,0),col,al)}
  M.quad(P(...c[0],1),P(...c[3],1),P(...c[2],1),P(...c[1],1),col,al)}
function lathe(x,y,z,prof,col,n=12){ // prof: [yarıçap,yükseklik]
  if(recOn&&y<ground(x,z)+.9&&prof[prof.length-1][1]>.6)REC.push([x,z,prof[1][0]]);
  for(let k=1;k<prof.length;k++){const[r0,h0]=prof[k-1],[r1,h1]=prof[k],l=hypot(r1-r0,h1-h0)||1,ny=(r0-r1)/l,nr=(h1-h0)/l;
    for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,q=(r,h,t)=>M.v(x+cos(t)*r,y+h,z+sin(t)*r,cos(t)*nr,ny,sin(t)*nr,col);
      q(r0,h0,a);q(r1,h1,a);q(r1,h1,b);q(r0,h0,a);q(r1,h1,b);q(r0,h0,b)}}}
const dome=(r,h=.62)=>Array.from({length:7},(_,i)=>[r*cos(i/6*PI/2),r*h*sin(i/6*PI/2)]);

/* ---------- renkler ---------- */
const WALL=['#e6e2d8','#dccdb0','#e2ddd1','#d3bb9c','#d6bda8','#cfcbc2','#d9cb9f','#c4b09a'].map(hex),TILE=['#a65a3f','#99503a','#b06b4c','#8d4c38','#a86449'].map(hex);
const STONE=hex('#d9c69d'),STONE2=hex('#c9b487'),GREY=hex('#b9bdb9'),LEAD=hex('#8c9ba1'),WHITE=hex('#e4e1d8');
const BASE=hex('#a39c77'),A={orchard:['#7f8a50',1],farm:['#b5a468',1],forest:['#566f43',1],park:['#6d8748',2],cemetery:['#6e8352',1],yard:['#aba491',0],site:['#a59a72',1],paved:['#9b978e',3],plaza:['#aaa394',3.5],pitch:['#4f9a4a',3],track:['#c26a4a',2],platform:['#d4cfc4',4],water:['#3f6f74',4],hole:['#c9c08c',2]};
const R={trunk:['#5a5d5f',6],trunk_link:['#4d5053',6],primary:['#55585a',6],secondary:['#65676a',6],tertiary:['#6a6c6c',6],unclassified:['#767674',5],residential:['#7b7b78',5],living_street:['#858179',5],service:['#7c7a74',5],pedestrian:['#a49a88',5],track:['#b89f70',4],footway:['#ada594',4],path:['#9f9070',4],steps:['#a89f8e',4]};

const AWN=['#b3352c','#1f6f78','#e0a526','#2d6b45','#27466f','#d9d2c0'].map(hex);
/* ---------- komşuluk ızgaraları ---------- */
const CS=25,gR=new Map(),gB=new Map(),ck=(x,z)=>floor(x/CS)*4096+floor(z/CS);
const put=(m,k,v)=>{const a=m.get(k);a?a.includes(v)||a.push(v):m.set(k,[v])};
function inPoly(p,x,z){let s=false;for(let j=0,k=p.length-1;j<p.length;k=j++)if((p[j][1]>z)!==(p[k][1]>z)&&x<(p[k][0]-p[j][0])*(z-p[j][1])/(p[k][1]-p[j][1])+p[j][0])s=!s;return s}
const inB=(x,z,skip)=>(gB.get(ck(x,z))||[]).some(o=>o!==skip&&inPoly(o.q,x,z));
const segD=(s,x,z)=>{const[a,b]=s,dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);return[hypot(a[0]+dx*t-x,a[1]+dz*t-z),a[0]+dx*t,a[1]+dz*t]};
function nearRoad(x,z,skip){let r=null,m=1e9;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const s of gR.get(ck(x+i*CS,z+j*CS))||[]){if(s[2]===skip)continue;const d=segD(s,x,z),e=d[0]-s[2].w/2;if(e<m)m=e,r=[e,d[1],d[2],s[2]]}return r}
const MAIN={trunk:1,secondary:1,tertiary:1,pedestrian:1,living_street:1};
function facing(a,b,o){const L=hypot(b[0]-a[0],b[1]-a[1]);if(L<3)return null;const nx=(b[1]-a[1])/L,nz=-(b[0]-a[0])/L,x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;if(inB(x+nx*1.6,z+nz*1.6,o))return null;
  const r=nearRoad(x,z);if(!r||r[0]>13)return null;const d=hypot(r[1]-x,r[2]-z)||1;return((r[1]-x)*nx+(r[2]-z)*nz)/d>.6?{main:MAIN[r[3].t]&&r[0]<9}:null}

/* ---------- sokak dolgusu ---------- */
const signs=[],cars=[],lamps=[],folk=[],bench=[];let parks=[];
const PAINT=['#f2f3f1','#f2f3f1','#dfe2e2','#a9b0b3','#5a6267','#23292c','#a92a25','#274f82','#7b8c94','#d8c9a5'].map(h=>hex(h).map(v=>v/255)),CLOTH=['#f0efe9','#23282b','#8b9aa3','#4a5d72','#b3473a','#2d5f86','#e3d9c4','#3c4347','#6b8a52','#d39a3a','#80546e'].map(h=>hex(h).map(v=>v/255));
// eğim ölçekle aynı sayıda taşınır: 10'lar basamağı eğim (yüzde + 40), kalanı ölçek
const enc=(x,z,yaw,s,r=2)=>{const c=cos(yaw)*r,d=sin(yaw)*r;return s+10*Math.round((clamp((ground(x+c,z+d)-ground(x-c,z-d))/(2*r),-.39,.39)+.4)*100)};
const pose=(x,z,yaw,c,w=0,s=1)=>[x,ground(x,z),z,yaw,...c,w,w<0||s===-1?abs(s):enc(x,z,yaw,s,w>0?w/2:2)];
let sd=1;const rr=()=>rnd(sd++*.731);
const spots=new Map(); // eşya üst üste binmesin
function room(q,r){for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const p of spots.get(ck(q[0]*4+i*CS,q[1]*4+j*CS))||[])if(hypot(p[0]-q[0],p[1]-q[1])<max(r,p[2]))return false;const k=ck(q[0]*4,q[1]*4);spots.has(k)?spots.get(k).push([...q,r>4?2.4:r]):spots.set(k,[[...q,r>4?2.4:r]]);return true}
function antikStreet(o){ // mermer cadde: iki yanda sütun ve kaideler, ortada gezenler
  const p=o.q,main=o.t==='pedestrian',w=o.w/2;let s=0;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=hypot(b[0]-a[0],b[1]-a[1]);if(L<1)continue;const dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;
    for(let t=1;t<L;t+=main?3.4:7){s++;const P=e=>[a[0]+dx*t-dz*e,a[1]+dz*t+dx*e];
      if(main)for(const g of[-1,1]){const q=P(g*(w+1.1));if(rr()<.72&&!inMon(...q)&&!inB(...q)){const k=rr();if(k<.34)column(q[0],q[1],4.6+rr()*.8,.33);else if(k<.8)column(q[0],q[1],.5+rr()*2.2,.33,1);else box(q[0],ground(...q),q[1],dx,dz,.45,.6,.5+rr()*.6,MRB)}}
      if(rr()<(main?.8:.16)){const n=main&&rr()<.4?2:1;for(let k=0;k<n;k++){const l=min(16,2*min(t,L-t)),q=P((rr()*2-1)*(main?w-1:.7));if(l>3&&!inMon(...q)&&abs(ground(q[0]+dx*l/2,q[1]+dz*l/2)-ground(q[0]-dx*l/2,q[1]-dz*l/2))<2)folk.push(pose(...q,Math.atan2(dz,dx),CLOTH[floor(rr()*CLOTH.length)],l,.9+rr()*.14))}}}}}
function dressStreet(o){if(o.an&&['pedestrian','footway','steps'].includes(o.t))return antikStreet(o);const p=o.q,park={residential:.6,living_street:.45,tertiary:.35,service:.3,unclassified:.25}[o.t]||0,foot=o.t==='footway'||o.t==='path',town=foot||park||o.t==='trunk'||o.t==='secondary'||o.t==='pedestrian';if(!town)return;
  let s=0;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=hypot(b[0]-a[0],b[1]-a[1]);if(L<.5)continue;const dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,yaw=Math.atan2(dz,dx);
    if(foot){for(let t=2;t<L-1;t+=4.5){s++;const g=s%2?1:-1,P=e=>[a[0]+dx*t-dz*g*e,a[1]+dz*t+dx*g*e],q=P(1.7),pk=parks.some(v=>inPoly(v,...q));if(inB(...q))continue;
        if(pk&&s%3===0&&room(q,1.6))bench.push(pose(...q,Math.atan2(-dx*g,dz*g),[.55,.36,.2]));else if(pk&&s%7===1&&room(q,1.6))lamps.push(pose(...q,Math.atan2(-dx*g,dz*g),[.3,.34,.35],-1,.62));
        else if(pk&&rr()<.6)for(let k=0;k<4;k++){const f=P(1.3+rr()*.9);trees.push([f[0]+rr()-.5,f[1]+rr()-.5,.32,.45,3])}
        if(rr()<(pk?.3:.1)&&L>6){const l=min(14,2*min(t,L-t));if(l>3&&abs(ground(...P(0))-ground(a[0]+dx*(t+l/2),a[1]+dz*(t+l/2)))<.3)folk.push(pose(...P((rr()-.5)*1.2),yaw,CLOTH[floor(rr()*CLOTH.length)],l,.92+rr()*.12))}}continue}
    for(let t=(s?0:3)+1.5;t<L-1.5;t+=2.9){s++;for(const sg of[-1,1]){const px=-dz*sg,pz=dx*sg,P=e=>[a[0]+dx*t+px*(o.w/2+e),a[1]+dz*t+pz*(o.w/2+e)];
      const built=inB(...P(5))||inB(...P(9))||inB(...P(14));if(!built&&o.t!=='trunk')continue;
      const free=(e,m)=>{const q=P(e),n=nearRoad(q[0],q[1],o);return(!n||n[0]>m)&&!inB(q[0]+px,q[1]+pz)&&!inB(...q)?q:null};let q;
      if(s%2===0&&park&&rr()<park&&(q=free(.2,3.2))&&room(q,5))cars.push(pose(...q,yaw+(sg>0?0:PI)+(rr()-.5)*.06,PAINT[floor(rr()*10)],0,1));
      if(s%11===(sg>0?0:5)&&(q=free(1.9,1))&&room(q,1.7))lamps.push(pose(...q,Math.atan2(-pz,-px),[.3,.34,.35],-1));
      else if(s%5===(sg>0?2:4)&&rr()<.62&&(q=free(2.1,1.2))&&room(q,2))trees.push([...q,1.5+rr()*.7,4.6+rr()*2.4,1]);
      const ped=o.t==='pedestrian';if(o.t!=='trunk'&&(ped||s%2===1)&&rr()<(ped?.55:MAIN[o.t]?.6:.25)&&(q=free(ped?-.4-rr()*2:1.5,ped?-9:.3))){const l=min(16,2*min(t,L-t));if(l>4&&abs(ground(q[0]+dx*8,q[1]+dz*8)-ground(q[0]-dx*8,q[1]-dz*8))<.5&&!inB(q[0]+dx*l/2,q[1]+dz*l/2)&&!inB(q[0]-dx*l/2,q[1]-dz*l/2))folk.push(pose(...q,yaw,CLOTH[floor(rr()*CLOTH.length)],l,.92+rr()*.14))}
    }}}}
function playground(x,z){const y=ground(x,z)+.3,b=(a,h,c,dx,hw,hl,H,col)=>box(x+a,y+h,z+c,dx,1-dx,hw,hl,H,hex(col));
  const s=[];for(let i=0;i<10;i++)s.push([x+cos(i*.628)*7,z+sin(i*.628)*6]);flat(s,hex('#c98a5c'),3.4);
  for(const c of[-1,1]){b(-3,0,c*2,1,.06,.06,2.4,'#c8372d');b(-3,0,c*2,1,.05,.9,.1,'#c8372d')}b(-3,2.35,0,0,.06,2.1,.1,'#c8372d'); // salıncak
  for(const c of[-.8,.8]){for(const k of[-.22,.22])b(-3,.55,c+k,1,.02,.02,1.8,'#555b5e');b(-3,.5,c,1,.28,.14,.06,'#27466f')}
  for(const a of[2,3.2])for(const c of[-.6,.6])b(a,0,c,1,.06,.06,2.5,'#1f6f78');b(2.6,1.35,0,1,.66,.66,.1,'#e0a526');
  M.quad([x+1.7,y+2.5,z-.9],[x+1.7,y+2.5,z+.9],[x+2.6,y+3.2,z+.9],[x+2.6,y+3.2,z-.9],hex('#c8372d'));M.quad([x+2.6,y+3.2,z-.9],[x+2.6,y+3.2,z+.9],[x+3.5,y+2.5,z+.9],[x+3.5,y+2.5,z-.9],hex('#c8372d'));
  M.quad([x+3.2,y+1.4,z-.35],[x+3.2,y+1.4,z+.35],[x+5.8,y+.25,z+.35],[x+5.8,y+.25,z-.35],hex('#e0a526'))}
/* ---------- mahalle otoparkları (haritada yok, sonradan eklenir) ---------- */
function infill(D,areas){
  const gF=new Map(),line=(p,m)=>{for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],n=Math.ceil(hypot(b[0]-a[0],b[1]-a[1])/12)||1,s=[a,b,m];for(let k=0;k<=n;k++)put(gF,ck(mix(a[0],b[0],k/n),mix(a[1],b[1],k/n)),s)}};
  for(const o of D){if(o.k==='r'&&(o.w<3||o.t==='track'))line(o.q,o.w/2+.8);else if(o.k==='rail')line(pts(o.p),11);else if(o.k==='w')line(pts(o.p),o.t==='castle'?14:3);else if(o.k==='s')line(pts(o.p),6);else if(['tower','column','play','loco'].includes(o.k)){const q=pts(o.p)[0];line([q,[q[0]+.1,q[1]]],12)}}
  const nearF=(x,z)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const s of gF.get(ck(x+i*CS,z+j*CS))||[])if(segD(s,x,z)[0]<s[2])return true;return false};
  const bad=areas.filter(o=>o.t!=='hole').map(o=>{const x=o.q.map(q=>q[0]),z=o.q.map(q=>q[1]);return{q:o.q,b:[min(...x),min(...z),max(...x),max(...z)]}}),inBad=(x,z)=>bad.some(o=>x>o.b[0]&&x<o.b[2]&&z>o.b[1]&&z<o.b[3]&&inPoly(o.q,x,z));
  const real=D.filter(o=>o.k==='b').map(o=>{const q=o.q,c=[q.reduce((s,v)=>s+v[0],0)/q.length,q.reduce((s,v)=>s+v[1],0)/q.length];let L=0,t=0;q.forEach((a,i)=>{const b=q[(i+1)%q.length],l=hypot(b[0]-a[0],b[1]-a[1]);if(l>L)L=l,t=Math.atan2(b[1]-a[1],b[0]-a[0])});return{x:c[0],z:c[1],t,h:o.h,o:!o.t}}),gC=new Map();for(const r of real)put(gC,ck(r.x,r.z),r);
  const around=(x,z,R)=>{const a=[];for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)for(const r of gC.get(ck(x+i*CS,z+j*CS))||[]){const d=hypot(r.x-x,r.z-z);if(d<R)a.push([d,r])}return a.sort((p,q)=>p[0]-q[0])};
  const fits=(x,z,c,s,hw,hd,mb,mr)=>{const P=(u,v)=>[x+c*u-s*v,z+s*u+c*v];let lo=1e9,hi=-1e9;
    for(const[u,v]of[[0,0],[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]]){const q=P(u,v);if(abs(q[0])>W-5||abs(q[1])>H-5||inBad(...q))return false;const g=ground(...q);lo=min(lo,g);hi=max(hi,g)}if(hi-lo>2.5)return false;
    const A=hw+mb,E=hd+mb,nu=Math.ceil(A),nv=Math.ceil(E);for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=-A+2*A*i/nu,v=-E+2*E*j/nv,q=P(u,v);if(inB(...q))return false;if(abs(u)<=hw+.6&&abs(v)<=hd+.6){const r=nearRoad(...q);if(r&&r[0]<mr||nearF(...q))return false}}return true};
  const streets=D.filter(o=>o.k==='r'&&['residential','living_street','tertiary','unclassified','secondary'].includes(o.t)&&o.q[0][0]>-1500);let lotGap=0;
  const along=(step,f)=>{for(const o of streets)for(let i=1;i<o.q.length;i++){const a=o.q[i-1],b=o.q[i],L=hypot(b[0]-a[0],b[1]-a[1]),c=(b[0]-a[0])/L,s=(b[1]-a[1])/L;for(let t=step/2;t<L;t+=step)for(const g of[1,-1])f(a[0]+c*t,a[1]+s*t,c,s,g,o)}};
  // önce birkaç mahalle otoparkı
  along(9,(x,z,c,s,g,o)=>{if(added.lots>=14||lotGap-->0)return;const hd=8.2,d=o.w/2+3+hd,X=x-s*g*d,Z=z+c*g*d;if(around(X,Z,55).length<5||!fits(X,Z,c,s,11,hd,1.5,2.2))return;
    const q=[[-11,-hd],[11,-hd],[11,hd],[-11,hd]].map(([u,v])=>[X+c*u-s*v,Z+s*u+c*v]);areas.push({k:'a',t:'paved',q,x:1});const Xs=q.map(v=>v[0]),Zs=q.map(v=>v[1]);bad.push({q,b:[min(...Xs),min(...Zs),max(...Xs),max(...Zs)]});newLots.push([X-(-s*g)*(hd-.6)+c*9.4,Z-(c*g)*(hd-.6)+s*9.4,c,s,g]);added.lots++;lotGap=260});
}
const added={homes:0,lots:0},newLots=[];
function fillPark(p,no){ // kamelya, çiçeklik, bank, gezinen insanlar
  const xs=p.map(q=>q[0]),zs=p.map(q=>q[1]),x0=min(...xs),x1=max(...xs),z0=min(...zs),z1=max(...zs),A=abs(area2(p))/2;if(A<250)return;
  const free=(x,z,r)=>{for(let i=0;i<8;i++){const q=[x+cos(i*PI/4)*r,z+sin(i*PI/4)*r];if(!inPoly(p,...q)||inB(...q)||no.some(o=>inPoly(o,...q)))return false;const n=nearRoad(...q);if(n&&n[0]<1.5)return false}return room([x,z],r)};
  const spot=(n,r,f)=>{for(let i=0,k=0;i<n*14&&k<n;i++){const x=mix(x0,x1,rr()),z=mix(z0,z1,rr());if(free(x,z,r)){f(x,z);k++}}};
  spot(min(4,Math.ceil(A/2600)),4.2,(x,z)=>{const y=ground(x,z)+.2,w=hex('#7a4f2e');for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])box(x+a*1.9,y,z+b*1.9,1,0,.09,.09,2.5,w);const E=[[-2.4,-2.4],[2.4,-2.4],[2.4,2.4],[-2.4,2.4]].map(([a,b])=>[x+a,y+2.45,z+b]);E.forEach((e,i)=>M.tri(e,[x,y+3.7,z],E[(i+1)%4],hex('#a8492c'),TL));box(x,y,z,1,0,.45,.9,.75,w);for(const b of[-1,1])box(x,y,z+b*1,1,0,.17,1,.42,w)});
  spot(min(10,Math.ceil(A/700)),1.9,(x,z)=>{for(let i=0;i<14;i++){const a=i*2.4,r=.35*sqrt(i);trees.push([x+cos(a)*r,z+sin(a)*r,.34,.5,3])}trees.push([x,z,.6,1.1,1])});
  spot(min(12,Math.ceil(A/600)),1.3,(x,z)=>bench.push(pose(x,z,rr()*6.28,[.55,.36,.2])));
  spot(min(9,Math.ceil(A/1100)),1,(x,z)=>lamps.push(pose(x,z,rr()*6.28,[.3,.34,.35],-1,.62)));
  spot(min(26,Math.ceil(A/260)),2.4,(x,z)=>{const y=rr()*6.28,l=4.4;if(abs(ground(x+cos(y)*2,z+sin(y)*2)-ground(x-cos(y)*2,z-sin(y)*2))<.25)folk.push(pose(x,z,y,CLOTH[floor(rr()*CLOTH.length)],l,.8+rr()*.24))})}
function gardenSet(o){ // bahçede masa, şemsiye, salıncak
  if(o.t||o.ar>420||o.i?.length)return;const a=rnd(o.cx*.37+o.cz)*6.28;for(let k=0;k<6;k++){const w=a+k*1.05,r=sqrt(o.ar)*.62+2.9,x=o.cx+cos(w)*r,z=o.cz+sin(w)*r,n=nearRoad(x,z);if([0,1,2,3].some(i=>inB(x+cos(i*1.57)*1.5,z+sin(i*1.57)*1.5))||n&&n[0]<4.2||!room([x,z],1.7))continue;
    const y=ground(x,z)+.1,v=rnd(o.cx+o.cz*.7),c=AWN[floor(v*37)%AWN.length];if(v<.62){box(x,y,z,1,0,.5,.5,.72,WHITE);for(const s of[-1,1])box(x+s*.95,y,z,1,0,.22,.22,.45,hex('#d8d3c6'));box(x,y,z,1,0,.03,.03,2.3,GREY);for(let i=0;i<6;i++){const P=t=>[x+cos(t)*1.4,y+2.05,z+sin(t)*1.4];M.tri(P(i*PI/3),[x,y+2.5,z],P((i+1)*PI/3),i%2?WHITE:c)}}
    else{trees.push([x,z,1.5+v*.6,3.6+v*1.4,1]);trees.push([x+1.2,z+.6,.45,.6,3])}return}}
function parkLot(p){let k=0,m=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length],l=hypot(b[0]-a[0],b[1]-a[1]);if(l>m)m=l,k=i});const a=p[k],b=p[(k+1)%p.length],dx=(b[0]-a[0])/m,dz=(b[1]-a[1])/m;
  for(let u=-150;u<150;u+=2.8)for(let v=-150;v<150;v+=1){const row=((v%16)+16)%16;if(row!==3&&row!==9)continue;const x=a[0]+dx*u-dz*v,z=a[1]+dz*u+dx*v;if([[-1.2,-2.6],[1.2,-2.6],[1.2,2.6],[-1.2,2.6]].every(([c,d])=>inPoly(p,x+dx*c-dz*d,z+dz*c+dx*d))&&!inB(x,z)){for(const e of[-1.4,1.4])ribbon([[x+dx*e+dz*2.5,z+dz*e-dx*2.5],[x+dx*e-dz*2.5,z+dz*e+dx*2.5]],.12,WHITE,5,false);if(rr()<.9&&room([x,z],2.5))cars.push(pose(x,z,Math.atan2(dx,-dz)+(row===3?PI:0),PAINT[floor(rr()*10)]))}}}

/* ---------- trafik ve tren ---------- */
const RN=new Map(),mov=[];let rail=null;
const nk=q=>Math.round(q[0]*10)+','+Math.round(q[1]*10);
function link(net,p,o,one){for(let i=0;i<p.length;i++){const k=nk(p[i]);let n=net.get(k);if(!n)net.set(k,n={p:p[i],to:[]});if(i){const m=net.get(nk(p[i-1]));if(m!==n){m.to.push([n,o]);if(!one)n.to.push([m,o])}}}}
function spawn(v){const e=mov.E[floor(Math.random()*mov.E.length)];v.a=e[0];[v.b,v.o]=e[1];v.t=Math.random()*hypot(v.b.p[0]-v.a.p[0],v.b.p[1]-v.a.p[1]);v.yaw=null}
function drive(v,dt){const V={trunk:15,tertiary:10,secondary:11}[v.o.t]||6.5;v.v=game&&ahead(v)?max(0,v.v-18*dt):v.v+(V*v.f-v.v)*min(1,dt);{const s=game?hizSinir(v,dt):99;if(v.v>s)v.v=max(s,v.v-14*dt);if(s<.15&&v.v<1)v.v=0}v.t+=v.v*dt;
  for(let i=0;i<8;i++){const L=hypot(v.b.p[0]-v.a.p[0],v.b.p[1]-v.a.p[1]);if(v.t<L||L<.01&&i>6)break;v.t-=L;
    const d=[v.b.p[0]-v.a.p[0],v.b.p[1]-v.a.p[1]],c=v.b.to.filter(e=>e[0]!==v.a);if(!c.length){spawn(v);break}
    let m=-1,n=c[0];for(const e of c){const q=[e[0].p[0]-v.b.p[0],e[0].p[1]-v.b.p[1]],k=(q[0]*d[0]+q[1]*d[1])/(hypot(...q)*hypot(...d)||1)+Math.random()*.9+(e[1].t===v.o.t?.3:0);if(k>m)m=k,n=e}
    if(v.dol){const q=dolYol(v);if(q)n=q}v.a=v.b;[v.b,v.o]=n}
  const dx=v.b.p[0]-v.a.p[0],dz=v.b.p[1]-v.a.p[1],L=hypot(dx,dz)||1,y=Math.atan2(dz,dx);if(v.yaw===null)v.yaw=y;let e=y-v.yaw;e-=2*PI*Math.round(e/2/PI);v.yaw+=e*min(1,dt*5);
  const off=v.o.y?0:v.o.w<7?game?hypot(game.me.x-v.a.p[0]-dx/L*v.t,game.me.z-v.a.p[1]-dz/L*v.t)<26?1.75:1.2:.6:v.o.w/4;/*karsidan*/v.off+=((v.sol>simT?min(off-2.7,-1.6):off)-v.off)*min(1,dt*2);if(v.sol>simT)v.v=min(v.v,3.2);v.x=v.a.p[0]+dx/L*v.t-sin(v.yaw)*v.off;v.z=v.a.p[1]+dz/L*v.t+cos(v.yaw)*v.off}
function railPath(net){ // kuzey ucundan güney ucuna en kısa ray
  const N=[...net.values()],A=N.reduce((m,n)=>n.p[1]<m.p[1]?n:m),D=new Map([[A,0]]),F=new Map(),Q=new Set([A]);
  while(Q.size){let u=null;for(const q of Q)if(!u||D.get(q)<D.get(u))u=q;Q.delete(u);for(const[v]of u.to){const d=D.get(u)+hypot(v.p[0]-u.p[0],v.p[1]-u.p[1]);if(!(D.get(v)<=d)){D.set(v,d);F.set(v,u);Q.add(v)}}}
  let e=A;for(const[n,d]of D)if(d>D.get(e))e=n;const p=[];for(let n=e;n;n=F.get(n))p.unshift(n.p);const c=[0];for(let i=1;i<p.length;i++)c.push(c[i-1]+hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
  let st=0,m=1e9;p.forEach((q,i)=>{const d=hypot(q[0]-RG.gar[0],q[1]-RG.gar[1]);if(d<m)m=d,st=c[i]});rail={p,c,L:c[c.length-1],st,s:st-260,d:1,v:20,w:0}}
const railAt=s=>{const{p,c}=rail;let i=1;while(i<c.length-1&&c[i]<s)i++;const t=clamp((s-c[i-1])/(c[i]-c[i-1]||1),0,1);return[mix(p[i-1][0],p[i][0],t),mix(p[i-1][1],p[i][1],t)]};
function runTrain(dt){const r=rail,c=r.s,to=(r.st-c)*r.d;if(r.w>0){r.w-=dt;r.v=0;if(r.w<=0)r.go=1;return}
  if(!r.go&&to>0&&to<170){r.v=max(1.2,22*sqrt(to/170));if(to<1.5)r.w=9}else r.v=min(22,r.v+3*dt);r.s+=r.v*dt*r.d;if(r.s>r.L-45||r.s<45){r.d*=-1;r.go=0;r.s=clamp(r.s,45,r.L-45)}}

/* ---------- yükle ---------- */
let SAT=null,COV=null; // uydu fotoğrafı ve ağaç örtüsü
const pic=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u+' yüklenemedi');return createImageBitmap(await r.blob())};
let W,H,B=[],names=[],trees=[],wires=[];
async function load(){
  const r=await fetch(RG.dir+'city.json');if(!r.ok)throw Error('Harita verisi yüklenemedi ('+r.status+')');
  const rd=r.body.getReader(),ch=[];let n=0;
  for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;$('bar').value=min(.9,n/RG.size)}
  return JSON.parse(await new Blob(ch).text())}
const pts=p=>{const o=[];for(let i=0;i<p.length;i+=2)o.push([p[i]/10,p[i+1]/10]);return o};

const RAILC=['#2b3235','#2b3235','#f1f1ec','#6d777b'].map(hex);
function balconies(k,yes,bw,at,dx,dz,nx,nz,y1,fl,idx){ // döşeme + demir, cam ya da dolu korkuluk
  const style=rnd(idx+.2),rc=RAILC[floor(rnd(idx+.9)*4)],D=1.25;
  for(let c=0;c<k;c++)if(yes(c))for(let f=1;f<fl;f++){const y=y1+f*FH,w=min(bw*.48,1.3),t=(c+.5)*bw,[x,z]=at(t,D/2);
    box(x,y-.16,z,dx,dz,D/2,w,.16,WHITE);
    const A=at(t-w,.02),B=at(t-w,D),C=at(t+w,D),E=at(t+w,.02),q=(m,p,r,a,b,ax,az,col,al)=>{const v=(P,h,u)=>m.v(P[0],y+h,P[1],ax,0,az,col,al,u,h);v(p,0,a);v(p,1.05,a);v(r,1.05,b);v(p,0,a);v(r,1.05,b);v(r,0,b)};
    const m=style<.55?RL:M,col=style<.55?rc:style<.8?hex('#a9c6cd'):WHITE,al=style<.55?165:0;
    q(m,B,C,0,2*w,nx,nz,col,al);q(m,A,B,0,D,-dx,-dz,col,al);q(m,C,E,0,D,dx,dz,col,al);
    if(rnd(idx*7+c+f*13)<.3){const g=at(t+w*.6,D-.3);box(g[0],y,g[1],1,0,.16,.16,.35,hex('#b5623c'));box(g[0],y+.35,g[1],1,0,.24,.24,.45,hex('#4f8a3c'))}}}
function garden(o,idx){ // evlerin çevresine bahçe, çarşıda avlu
  if(o.t||o.ar>420||o.ar<25)return;const p=o.poly,n=p.length,g=3.4+rnd(idx+.1)*2,e=p.map((a,i)=>{const b=p[(i+1)%n],L=hypot(b[0]-a[0],b[1]-a[1]);return[(b[1]-a[1])/L,-(b[0]-a[0])/L]});
  const q=p.map((a,i)=>{const u=e[(i+n-1)%n],v=e[i],k=max(.45,1+u[0]*v[0]+u[1]*v[1]);return[a[0]+(u[0]+v[0])/k*g,a[1]+(u[1]+v[1])/k*g]});
  const shop=o.i?.length||p.some((a,i)=>facing(a,p[(i+1)%n],o)?.main);
  GM=shop?2:3.3;flat(q,shop?hex('#cdc6b8'):[[104,126,70],[114,133,76],[128,131,84],[96,119,66]][floor(rnd(idx+.8)*4)],shop?1.4:1.7);
  if(shop)return;
  q.forEach((a,i)=>{const b=q[(i+1)%n],L=hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,ok=(x,z,m)=>{if(inB(x,z))return false;const r=nearRoad(x,z);return!r||r[0]>m};
    if(L<4)return;const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
    if(o.ar<230&&[a,m,b].every(v=>ok(v[0],v[1],2.4))){const y=ground(...m)-.4,w=rnd(idx+i*.3);if(w<.75)for(const[s0,s1]of L>7?[[0,.38],[.62,1]]:[[0,1]])box(a[0]+dx*L*(s0+s1)/2,y,a[1]+dz*L*(s0+s1)/2,dx,dz,w<.4?.12:.35,L*(s1-s0)/2,w<.4?1.3:1.5,w<.4?hex('#e6dcc6'):hex('#4c7a3a'))}
    for(let t=1.5;t<L-1;t+=2.2){const r=rnd(idx*3+i*11+t),x=a[0]+dx*t+e[i][0]*-1.1,z=a[1]+dz*t+e[i][1]*-1.1;if(r<.6&&ok(x,z,2.6))trees.push(r<.13?[x,z,1.7,4.6,1]:r<.3?[x,z,.75,1.15,1]:[x,z,.5,.75,3])}})}
function building(o,idx){
  let p=clean(pts(o.p));if(p.length<3)return;if(area2(p)<0)p.reverse(); // z güney: dış yüz sırası
  const ar=abs(area2(p))/2,xs=p.map(q=>q[0]),zs=p.map(q=>q[1]);
  let y0=1e9,y1=-1e9,cx=0,cz=0;for(const q of p){const g=ground(...q);y0=min(y0,g);y1=max(y1,g);cx+=q[0]/p.length;cz+=q[1]/p.length}
  const ruin=o.t==='ruin',roof=o.t==='roof',h=o.vh=ruin||roof?o.h:o.h*VS,top=y1+h,big=ar>900&&!o.l&&!o.t;
  const wall=ruin?STONE:o.t==='mosque'?hex('#ece0c4'):o.t==='station'?hex('#e8cf9f'):big?hex('#dcdcd4'):WALL[floor(rnd(idx)*8)],tile=ruin?STONE2:big||roof?GREY:TILE[floor(rnd(idx+.5)*5)];
  o.poly=p;o.y0=y0;o.top=top;o.cx=cx;o.cz=cz;o.ar=ar;o.box=[min(...xs),min(...zs),max(...xs),max(...zs)];B.push(o);
  if(roof){const T=ears(p);for(const[a,b,c]of T)M.tri([p[a][0],top,p[a][1]],[p[c][0],top,p[c][1]],[p[b][0],top,p[b][1]],tile);
    for(const[a,b,c]of T)M.tri([p[a][0],top-.4,p[a][1]],[p[b][0],top-.4,p[b][1]],[p[c][0],top-.4,p[c][1]],tile);
    p.forEach((a,i)=>{const b=p[(i+1)%p.length];M.quad([a[0],top-.4,a[1]],[a[0],top,a[1]],[b[0],top,b[1]],[b[0],top-.4,b[1]],tile);if(i%2===0||p.length<6)box(mix(a[0],cx,.06),y0,mix(a[1],cz,.06),1,0,.18,.18,top-y0-.4,GREY)});return}
  const win=ruin||o.t==='mosque'?ST:h<2.6?0:big?128:255,face=win>99?p.map((a,i)=>facing(a,p[(i+1)%p.length],o)):[],shopB=win===255&&(o.i?.length||0)>0;
  let best=-1,bl=0;
  let u=floor(rnd(idx)*40)*2.6;
  p.forEach((a,i)=>{const b=p[(i+1)%p.length],L=hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/L,nz=-(b[0]-a[0])/L;
    const k=max(1,Math.round(L/2.6)),u1=u+k*2.6,e=y0-1; // pencere aralığı duvara tam bölünür
    const st=face[i],shop=win===255&&st&&(shopB||st.main),al=(shop?200:win)-(win>99&&rnd(idx+.33)>.12?1:0);if(st&&L*(st.main?2:1)>bl)bl=L*(st.main?2:1),best=i;
    const q=(P,y,U)=>M.v(P[0],y,P[1],nx,0,nz,wall,al,U,y-y1);
    q(a,e,u);q(a,top,u);q(b,top,u1);q(a,e,u);q(b,top,u1);q(b,e,u1);u=u1;
    if(win!==255)return;
    const dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,bw=L/k,at=(t,out)=>[a[0]+dx*t+nx*out,a[1]+dz*t+nz*out],fl=floor(h/FH+.1);
    if(!st){if(L>5&&fl>1&&!inB(...at(L/2,2.6),o)&&!inB(...at(1,2.6),o)&&!inB(...at(L-1,2.6),o))balconies(k,c=>rnd(idx*17+i*5+c)<.24,bw,at,dx,dz,nx,nz,y1,fl,idx);return}
    if(L>4)balconies(k,c=>rnd(idx*31+i*7+c)<.5,bw,at,dx,dz,nx,nz,y1,fl,idx);
    if(shop){const col=AWN[floor(rnd(idx*3+i)*AWN.length)];for(let c=0;c<k;c+=2){if(rnd(idx*5+c+i)<.25)continue;const t0=c*bw+.15,t1=min(k,c+2)*bw-.15,y=y1+FH*.73;const A=at(t0,.02),Z=at(t1,.02),A1=at(t0,1.35),Z1=at(t1,1.35);
      M.quad([A[0],y,A[1]],[Z[0],y,Z[1]],[Z1[0],y-.6,Z1[1]],[A1[0],y-.6,A1[1]],col);M.quad([A1[0],y-.85,A1[1]],[A1[0],y-.6,A1[1]],[Z1[0],y-.6,Z1[1]],[Z1[0],y-.85,Z1[1]],WHITE)}}});
  if(shopB){if(best<0)best=p.reduce((m,a,i)=>{const b=p[(i+1)%p.length],l=hypot(b[0]-a[0],b[1]-a[1]);return l>m[1]?[i,l]:m},[0,0])[0];
    const a=p[best],b=p[(best+1)%p.length],L=hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,n=min(o.i.length,max(1,floor(L/3.5)));
    for(let k=0;k<n&&signs.length<128;k++){const w=min(8,L/n*.92),t=(k+.5)*L/n;signs.push({n:o.i[k][0],x:a[0]+dx*t+dz*.16,z:a[1]+dz*t-dx*.16,y:y1+FH*.75,dx,dz,w,h:min(1.05,w/6)})}}
  const S=(q,y)=>[q[0],y,q[1]],conv=p.every((b,i)=>{const a=p[(i+p.length-1)%p.length],c=p[(i+1)%p.length];return(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])>0});
  if(p.length===4&&conv&&!ruin&&!big&&o.t!=='mosque'){ // kırma kiremit çatı
    const D=i=>hypot(p[(i+1)%4][0]-p[i][0],p[(i+1)%4][1]-p[i][1]),s=D(0)+D(2)<D(1)+D(3)?0:1;
    const q=[0,1,2,3].map(i=>p[(i+s)%4]),m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],sh=(hypot(q[1][0]-q[0][0],q[1][1]-q[0][1])+hypot(q[3][0]-q[2][0],q[3][1]-q[2][1]))/2;
    let e1=m(q[0],q[1]),e2=m(q[2],q[3]);const L=hypot(e2[0]-e1[0],e2[1]-e1[1])||1,t=min(.46,sh*.45/L),r1=[mix(e1[0],e2[0],t),mix(e1[1],e2[1],t)],r2=[mix(e2[0],e1[0],t),mix(e2[1],e1[1],t)];
    const rh=top+clamp(sh*.2,.8,2.8),ov=1.05,E=q.map(v=>S([cx+(v[0]-cx)*ov,cz+(v[1]-cz)*ov],top-.05)),R1=S(r1,rh),R2=S(r2,rh);
    M.tri(E[0],R1,E[1],tile,TL);M.quad(E[1],R1,R2,E[2],tile,TL);M.tri(E[2],R2,E[3],tile,TL);M.quad(E[3],R2,R1,E[0],tile,TL);o.top=rh;
  }else{const T=ears(p);
    const pr=ruin?0:.5; // parapet
    for(const[a,b,c]of T)M.tri(S(p[a],top),S(p[c],top),S(p[b],top),tile,ruin?ST:big||o.t==='mosque'?0:TL);
    if(pr&&!o.t)p.forEach((a,i)=>{const b=p[(i+1)%p.length],k=min(.12,.5/sqrt(ar)),I=v=>[mix(v[0],cx,k),mix(v[1],cz,k)];
      M.quad(S(a,top),S(a,top+pr),S(b,top+pr),S(b,top),wall);if(conv){M.quad(S(a,top+pr),S(I(a),top+pr),S(I(b),top+pr),S(b,top+pr),WHITE);M.quad(S(I(b),top),S(I(b),top+pr),S(I(a),top+pr),S(I(a),top),wall)}})}
  if(p.length!==4&&!ruin&&!big&&!o.t&&ar<700)for(let k=0;k<2;k++){const x=mix(cx,p[k][0],.45),z=mix(cz,p[k][1],.45);if(!inPoly(p,x,z))continue; // güneş enerjisi
    M.quad([x-1,top+.3,z+.9],[x+1,top+.3,z+.9],[x+1,top+1.3,z-.6],[x-1,top+1.3,z-.6],hex('#2a4260'));box(x,top+1.1,z-.9,1,0,.3,1.05,.6,WHITE)}
  if(o.t==='mosque'){const r=clamp(sqrt(ar)*.32,2,6.5),isa=o.n==='İsa Bey Camii';
    if(isa){ // güney kanadında iki kubbe
      for(const f of[.36,.64]){const a=p.reduce((m,q)=>q[1]>m[1]?q:m),x=mix(o.box[0]+6,o.box[2]-6,f),z=cz+8;lathe(x,top,z,[[r+.5,0],[r+.5,1.6],...dome(r,.75).map(([a,b])=>[a,b+1.6])],LEAD,16)}
    }else lathe(cx,top,cz,[[r+.4,0],[r+.4,1.2],...dome(r,.75).map(([a,b])=>[a,b+1.2])],LEAD,16);
    if(ar>60){const c=p.reduce((m,q)=>q[1]-q[0]<m[1]-m[0]?q:m),x=c[0]+(cx-c[0])*.08,z=c[1]+(cz-c[1])*.08,mh=clamp(sqrt(ar)*1.6,h+12,34);
      lathe(x,y0,z,[[1.5,0],[1.5,h],[1,h+2],[1,mh*.78],[1.7,mh*.8],[1.7,mh*.84],[.8,mh*.84],[.8,mh],[0,mh+5]],WHITE,10);o.top=y0+mh+5}
    else o.top=top+r+1}}

function wall(o){
  const p=pts(o.p),c=o.t==='castle',w=c?1.1:.25,col=c||o.h<1.6?STONE:hex('#cfc3a6');
  for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=hypot(b[0]-a[0],b[1]-a[1]);if(L<.1)continue;
    const n=c?max(1,Math.ceil(L/10)):1,dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;
    for(let k=0;k<n;k++){const x=mix(a[0],b[0],(k+.5)/n),z=mix(a[1],b[1],(k+.5)/n),l=L/n/2,g=min(ground(x-dx*l,z-dz*l),ground(x+dx*l,z+dz*l)),y=ground(x,z)+o.h;
      box(x,g-1,z,dx,dz,w,l+w*.8,y-g+1,col,ST);
      if(c)for(let m=-l+.8;m<l;m+=2.6)box(x+dx*m-dz*w*.7,y,z+dz*m+dx*w*.7,dx,dz,.35,.7,1.1,col,ST)}}}

function tower(x,z){const y=ground(x,z),c=hex('#7f8b90'),h=32;
  for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])M.quad([x+a*3,y,z+b*3],[x+a*.4,y+h,z+b*.4],[x+a*.4-b*.5,y+h,z+b*.4+a*.5],[x+a*3-b*.5,y,z+b*3+a*.5],c),M.quad([x+a*3-b*.5,y,z+b*3+a*.5],[x+a*.4-b*.5,y+h,z+b*.4+a*.5],[x+a*.4,y+h,z+b*.4],[x+a*3,y,z+b*3],c);
  for(const t of[20,25,30])box(x,y+t,z,0,1,.3,30/t*5,.5,c)}

const maki=[];
/* ---------- Efes anıtları: tabanlar haritadan, yükselen biçimler elle modellendi ---------- */
const MRB=hex('#d9cfba'),MR2=hex('#c5b89c'),BRK=hex('#b98a62'),MONP=[];
const inMon=(x,z)=>MONP.some(o=>o.t!=='agora'&&o.t!=='stateagora'&&inPoly(o.q,x,z));
const INFO={celsus:'2. yüzyılda Tiberius Julius Celsus anısına yapılan kütüphane ve anıt mezar. Bugün ayakta duran iki katlı cephe 1970’lerde yeniden kuruldu.',theatre:'Panayır Dağı’nın yamacına oturan, yaklaşık 25 bin kişilik antik tiyatro.',hadrian:'2. yüzyılda yapılan, kemerli cephesiyle tanınan küçük tapınak.',shelter:'Mozaik ve duvar resimleriyle ünlü Roma evleri. Üzeri koruma çatısıyla örtülü.',odeon:'Meclis toplantıları ve konserler için kullanılan küçük tiyatro.',church:'431’deki Efes Konsili’yle ilişkilendirilen kilise.',stadium:'Roma dönemi stadyumunun at nalı biçimli kalıntısı.',trajan:'İmparator Traianus’a adanan anıtsal çeşme.',domitian:'İmparator Domitianus için yapılan tapınağın terası.',agora:'Liman ile kent arasındaki kare planlı ticaret meydanı.',stateagora:'Yukarı kentin resmî meydanı.'};
function column(x,z,h,r,broken=0,y=ground(x,z),c=MRB){box(x,y,z,1,0,r*1.45,r*1.45,.22,c);lathe(x,y+.22,z,broken?[[r*1.15,0],[r,.15],[r*.95,h-.2],[0,h-.12]]:[[r*1.2,0],[r,.18],[r*.86,h-.75],[r*1.35,h-.25]],c,10);if(!broken)box(x,y+h-.05,z,1,0,r*1.45,r*1.45,.26,c)}
function arch(x,y,z,dx,dz,R,th,dp,c){for(let k=0;k<=10;k++){const t=k/10*PI;box(x+dx*cos(t)*(R+th/2),y+sin(t)*(R+th/2)-th*.4,z+dz*cos(t)*(R+th/2),dx,dz,dp,max(th*.55,R*.17),th*.85,c)}}
function frontOf(q){let L=0,k=0;q.forEach((a,i)=>{const b=q[(i+1)%q.length],l=hypot(b[0]-a[0],b[1]-a[1]);if(l>L)L=l,k=i});return[q[k],q[(k+1)%q.length],L]}
function ruinWalls(o,h){const q=o.q;q.forEach((a,i)=>{const b=q[(i+1)%q.length],L=hypot(b[0]-a[0],b[1]-a[1]);if(L<.6)return;const dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,n=max(1,Math.round(L/3.2));
    for(let k=0;k<n;k++){if(rr()<.2)continue;const t=(k+.5)*L/n,x=a[0]+dx*t,z=a[1]+dz*t,H=h*(.25+rr()*rr()*1.1);box(x,ground(x,z)-.6,z,dx,dz,.45,L/n/2,H+.6,o.b&&rr()<.5?BRK:STONE,ST)}});
  const xs=q.map(v=>v[0]),zs=q.map(v=>v[1]),A=abs(area2(q))/2,N=min(60,A/70);for(let i=0;i<N;i++){const x=mix(min(...xs),max(...xs),rr()),z=mix(min(...zs),max(...zs),rr());if(!inPoly(q,x,z))continue;const k=rr();if(k<.3)column(x,z,.5+rr()*1.8,.3,1);else if(k<.36)column(x,z,4.2,.32);else{const w=rr()*3.1,l=k>.75&&A>500?1.5+rr()*3:.5+rr()*.5;box(x,ground(x,z)-.3,z,cos(w),sin(w),.35+rr()*.2,l,(l>1.4?.6+rr()*h*.6:.3+rr()*.5)+.3,o.b&&rr()<.4?BRK:MR2,ST)}}}
function cavea(o,H,rows,open){ // basamaklı oturma yeri, açık yanı sahneye bakar
  const q=o.q,[a,b]=frontOf(q),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];let ux=o.cx-m[0],uz=o.cz-m[1];{const L=hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L,s=nx*ux+nz*uz<0?-1:1;ux=nx*s;uz=nz*s}
  let R=0,dep=0;for(const v of q){const e=(v[0]-m[0])*ux+(v[1]-m[1])*uz,f=abs(-(v[0]-m[0])*uz+(v[1]-m[1])*ux);dep=max(dep,e);R=max(R,f)}const c=[m[0]+ux*max(0,dep-R),m[1]+uz*max(0,dep-R)],base=min(ground(...c),ground(...m))+.2,w0=Math.atan2(uz,ux),N=30,r0=R*.24;
  const P=(r,t,y)=>{const x=c[0]+cos(t)*r,z=c[1]+sin(t)*r;return[x,y,z]},Y=(i,r,t)=>max(base+H*i/rows,ground(c[0]+cos(t)*r,c[1]+sin(t)*r)+.15+i*.02);
  flat(Array.from({length:20},(_,i)=>[c[0]+cos(i*PI/10)*r0,c[1]+sin(i*PI/10)*r0]),MRB,3);
  for(let i=0;i<rows;i++){const ra=mix(r0,R,i/rows),rb=mix(r0,R,(i+1)/rows),dz=i===floor(rows/3)||i===floor(rows*2/3);for(let k=0;k<N;k++){const t0=w0-open+2*open*k/N,t1=w0-open+2*open*(k+1)/N,st=k%5===0,cl=dz?MRB:st?MR2:i%2?hex('#c4b698'):hex('#baab8c'),ya=Y(i,ra,t0),yb=Y(i,ra,t1),pa=i?Y(i-1,ra,t0):base-.4,pb=i?Y(i-1,ra,t1):base-.4;
      M.quad(P(ra,t0,ya),P(rb,t0,ya),P(rb,t1,yb),P(ra,t1,yb),cl);M.quad(P(ra,t0,pa),P(ra,t0,ya),P(ra,t1,yb),P(ra,t1,pb),MR2);
      if(i===rows-1){const g=t=>ground(c[0]+cos(t)*rb,c[1]+sin(t)*rb)-1;M.quad(P(rb,t1,g(t1)),P(rb,t1,yb+.9),P(rb,t0,ya+.9),P(rb,t0,g(t0)),STONE,ST)}}
    for(const e of[-1,1]){const t=w0+e*open,y=Y(i,ra,t);M.quad(P(ra,t,base-1.5),P(ra,t,y),P(rb,t,y),P(rb,t,base-1.5),STONE,ST)}}
  const dx=(b[0]-a[0])/hypot(b[0]-a[0],b[1]-a[1]),dz=(b[1]-a[1])/hypot(b[0]-a[0],b[1]-a[1]),S=R*.5; // sahne binası
  for(let t=-S;t<S;t+=R*.075){const x=m[0]+dx*t,z=m[1]+dz*t,g=ground(x,z);if(rr()<.88)box(x,g-.5,z,dx,dz,R*.02+.3,R*.036,(1+rr()*2.2)*R/45+.6,STONE,ST);if(rr()<.5)column(x+ux*R*.07,z+uz*R*.07,(1.5+rr()*3)*R/45+.6,.34,1)}
  o.top=base+H+1}
function pediment(x,y,z,dx,dz,w,h,dp,c){const nx=dz,nz=-dx,P=(t,v,e)=>[x+dx*t+nx*e,y+v,z+dz*t+nz*e];for(const e of[-dp,dp])M.tri(P(-w,0,e),P(0,h,e),P(w,0,e),c);M.quad(P(-w,0,-dp),P(0,h,-dp),P(0,h,dp),P(-w,0,dp),c);M.quad(P(0,h,-dp),P(w,0,-dp),P(w,0,dp),P(0,h,dp),c)}
function monument(o){
  const q=o.q,n=q.length;o.n=o.n||'Antik kalıntı';if(n>2){o.cx=0;o.cz=0;let A=0;for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n],k=a[0]*b[1]-b[0]*a[1];A+=k;o.cx+=(a[0]+b[0])*k;o.cz+=(a[1]+b[1])*k}o.cx/=3*A;o.cz/=3*A}else{o.cx=q[0][0];o.cz=q[0][1]}
  const T=o.t,x=o.cx,z=o.cz,g=ground(x,z);o.top=g+4;
  if(T==='theatre')cavea(o,29,30,1.82);else if(T==='odeon')cavea(o,8.5,16,1.6);
  else if(T==='celsus'){ // doğuya bakan iki katlı cephe
    let k=0;q.forEach((a,i)=>{const b=q[(i+1)%n];if(a[0]+b[0]>q[k][0]+q[(k+1)%n][0]&&hypot(b[0]-a[0],b[1]-a[1])>15)k=i});const a=q[k],b=q[(k+1)%n],L=hypot(b[0]-a[0],b[1]-a[1]);let dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,nx=-dz,nz=dx;if(nx<0){nx=-nx;nz=-nz}
    const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],w=10.6,y=ground(m[0]+nx*4,m[1]+nz*4)+.1,B1=(t,e,h,ht,hl,hw,c=MRB,al=0)=>box(m[0]+dx*t+nx*e,y+h,m[1]+dz*t+nz*e,dx,dz,hw,hl,ht,c,al);
    for(let i=0;i<9;i++)B1(0,3.6-i*.36,i*.21-1,1.21,w-.4,.3,MR2);B1(0,-.6,-1,2.9,w,1.7,MR2);const f=1.9;
    const seg=[[-w,-7.6],[-6,-1.35],[1.35,6],[7.6,w]],C=[-9.2,-6.4,-3.4,-1.9,1.9,3.4,6.4,9.2]; // duvar: üç kapı
    for(const[s,e]of[[-w,-5.7],[-4.1,-1.05],[1.05,4.1],[5.7,w]])B1((s+e)/2,-1.2,f,7.6,(e-s)/2,.45,MR2,ST);for(const t of[-4.9,0,4.9])B1(t,-1.2,f+(t?4.2:5),t?3.4:2.6,t?.85:1.1,.45,MR2,ST);
    for(const t of[-9.7,-6.9,-3.1,-1.9,1.9,3.1,6.9,9.7])column(m[0]+dx*t+nx*.55,m[1]+dz*t+nz*.55,6.9,.36,0,y+f);
    for(const t of[-8.3,-2.5,2.5,8.3])B1(t,-.1,f+7.1,.95,1.85,1.05);B1(0,-.9,f+7.1,.8,w,.6);
    for(const t of[-8.3,-3.3,3.3,8.3].map(v=>v*.99)){B1(t*.98,-.68,f+1.2,2.6,.55,.12,hex('#8f836c'));lathe(m[0]+dx*t*.98-nx*.5,y+f+1.2,m[1]+dz*t*.98-nz*.5,[[.32,0],[.24,1],[.27,1.55],[.1,1.75],[.15,1.95],[0,2.15]],MRB,8)}
    const u=f+8.05;for(const[s,e]of[[-w,-6],[-3.8,-1.1],[1.1,3.8],[6,w]])B1((s+e)/2,-1.2,u,6,(e-s)/2,.4,MR2,ST);for(const t of[-4.9,0,4.9]){B1(t,-1.2,u,1.3,1.1,.4,MR2,ST);B1(t,-1.2,u+4.1,1.9,1.1,.4,MR2,ST)}
    for(const t of[-9.8,-6.5,-3.4,-1.5,1.5,3.4,6.5,9.8])column(m[0]+dx*t+nx*.45,m[1]+dz*t+nz*.45,5.4,.29,0,y+u);
    for(const t of[-4.95,0,4.95]){B1(t,-.2,u+5.6,.7,2,.95);pediment(m[0]+dx*t-nx*.2,y+u+6.3,m[1]+dz*t-nz*.2,dx,dz,2.05,t?1:1.35,.95,MRB)}for(const t of[-9.8,9.8])B1(t,-.2,u+5.6,.7,.8,.95);B1(0,-1.1,u+5.8,.5,w,.55);
    for(const e of[-1,1])for(let k=0;k<5;k++)B1(e*(w-.4),-2.9-k*2.5,0,9-k*1.5,.5,1.25,STONE,ST);for(let k=0;k<7;k++)B1(-9+k*3,-14.4,0,3+rr()*2,1.5,.5,STONE,ST);o.top=y+18}
  else if(T==='hadrian'){const dx=.707,dz=.707,nx=-.707,nz=.707,y=g+.1,X=t=>x+dx*t,Z=t=>z+dz*t,F=2.6;const P=(t,e)=>[x+dx*t+nx*e,z+dz*t+nz*e];box(x,y-.6,z,dx,dz,4.2,4.8,1.1,MR2,ST);
    for(const t of[-3.9,3.9]){const p=P(t,F);box(p[0],y+.5,p[1],dx,dz,.4,.4,5.6,MRB)}for(const t of[-1.5,1.5])column(...P(t,F),5.6,.34,0,y+.5);for(const e of[-1,1]){const p=P(e*2.8,F);box(p[0],y+6.1,p[1],dx,dz,.42,1.5,.6,MRB)}{const p=P(0,F);arch(p[0],y+6.2,p[1],dx,dz,1.4,.55,.42,MRB)}
    for(const e of[-1,1]){const p=P(e*4,-.4);box(p[0],y,p[1],dx,dz,2.7,.4,6,MR2,ST)}{const p=P(0,-3.2);box(p[0],y,p[1],dx,dz,.4,4.2,6.2,MR2,ST)}for(const e of[-1,1]){const p=P(e*2.7,.2);box(p[0],y,p[1],dx,dz,.35,1.5,5.4,MR2,ST)}{const p=P(0,.2);arch(p[0],y+4.6,p[1],dx,dz,1.2,.6,.3,MRB)}o.top=y+9}
  else if(T==='arch'||T==='triple'||T==='hercules'){const[a,b,L]=n>2?frontOf(q):[[x-3,z-2],[x+3,z+2],6],l=hypot(b[0]-a[0],b[1]-a[1]);let dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l;const y=g;
    if(T==='hercules'){for(const e of[-1.9,1.9]){box(x+dz*e,y,z-dx*e,dx,dz,.45,.45,3.4,MRB);box(x+dz*e,y+3.4,z-dx*e,dx,dz,.6,.6,.35,MR2)}o.top=y+4}
    else if(T==='triple'){dx=.97;dz=.245;const A=[-7.2,-2.6,2.6,7.2];for(const t of A)box(x+dx*t,y,z+dz*t,dx,dz,1.6,1.15,7.6,MRB,ST);for(const t of[-4.9,0,4.9]){arch(x+dx*t,y+5.1,z+dz*t,dx,dz,1.35,.6,1.5,MR2)}box(x,y+7.6,z,dx,dz,1.8,8.6,1.1,MRB);for(const t of[-5.6,5.6])box(x+dx*t,y+8.7,z+dz*t,dx,dz,1.6,2.9,2.4,MR2,ST);o.top=y+11}
    else{for(const e of[-1,1]){box(x+dx*e*2.6,y,z+dz*e*2.6,dx,dz,.75,.8,6,MRB)}arch(x,y+4.4,z,dx,dz,1.7,.65,.7,MRB);box(x,y+6.6,z,dx,dz,.9,3.6,.7,MRB);for(const t of[-2.7,-.9,.9,2.7])column(x+dx*t,z+dz*t,3,.22,0,y+7.3);o.top=y+11}}
  else if(T==='trajan'){const[a,b]=frontOf(q),l=hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l;box(x,g-.4,z,dx,dz,3.4,6.4,1.3,MR2,ST);for(const t of[-5.4,-3.2,3.2,5.4]){column(x+dx*t,z+dz*t,3.4,.3,0,g+.9)}for(const t of[-4.3,4.3])box(x+dx*t,g+4.5,z+dz*t,dx,dz,.6,1.7,.6,MRB);for(const t of[-1.4,1.4])column(x+dx*t,z+dz*t,3.4,.3,0,g+.9);box(x,g+4.5,z,dx,dz,.6,2,.6,MRB);pediment(x,g+5.1,z,dx,dz,2.1,1.3,.6,MRB);o.top=g+7}
  else if(T==='domitian'){ruinWalls(o,3);for(const e of[-1.6,1.6]){column(x+e,z-4,5,.42);column(x+e,z-4,4.2,.34,0,g+5.4)}box(x,g+5.05,z-4,1,0,.6,2.4,.55,MRB);box(x,g+9.7,z-4,1,0,.6,2.4,.6,MRB);o.top=g+10.5}
  else if(T==='memmius'){box(x,g-.4,z,.97,.245,4.2,4.2,1.6,MR2,ST);for(const[a,b]of[[-2.4,-2.4],[2.4,-2.4],[2.4,2.4],[-2.4,2.4]])box(x+a,g+1.2,z+b,.97,.245,.9,.9,2.4+rr()*2.6,MRB,ST);arch(x,g+2.6,z-2.4,1,0,1.3,.5,.6,MRB);o.top=g+7}
  else if(T==='shelter'){const y=q.map(v=>ground(...v)+7.5),c=hex('#dfe2dc'),S=(v,h)=>[v[0],h,v[1]];for(const[a,b,k]of ears(q)){const t=[a,b,k].map(i=>S(q[i],y[i]));M.tri(t[0],t[2],t[1],c)}q.forEach((a,i)=>{const j=(i+1)%n,b=q[j];M.quad(S(a,ground(...a)-1),S(a,y[i]),S(b,y[j]),S(b,ground(...b)-1),hex('#c6cac3'),0)});
      const[a,b,L]=frontOf(q),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;o.top=max(...y)+1}
  else if(T==='octagon'){lathe(x,g-.3,z,[[2.2,0],[2.2,2.6],[1.7,2.6],[1.7,3.4],[1.2,3.4],[1.2,4.6],[0,4.8]],MRB,8);o.top=g+5}
  else if(T==='agora'||T==='stateagora'){q.forEach((a,i)=>{const b=q[(i+1)%n],L=hypot(b[0]-a[0],b[1]-a[1]);if(L<8)return;const dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;for(let t=2;t<L;t+=4)for(const e of T==='agora'?[3,8]:[3]){const s=area2(q)>0?1:-1,X=a[0]+dx*t-dz*e*s,Z=a[1]+dz*t+dx*e*s;if(inMonBut(o,X,Z))continue;const k=rr();if(k<.25)column(X,Z,4.4,.3);else if(k<.75)column(X,Z,.4+rr()*2,.3,1)}});o.top=g+5}
  else{ruinWalls(o,T==='church'?4.5:T==='stadium'?3.4:o.b?5.5:2.6);if(T==='church'){const dx=.97,dz=.245;for(let t=-60;t<60;t+=5.5)for(const e of[-6,6]){const X=x+dx*t-dz*e,Z=z+dz*t+dx*e;if(inPoly(q,X,Z))rr()<.4?column(X,Z,5,.36):column(X,Z,.6+rr()*2,.36,1)}}}
  if(T==='shelter'||T==='theatre'){const xs=q.map(v=>v[0]),zs=q.map(v=>v[1]);for(let a=floor(min(...xs)/CS);a<=floor(max(...xs)/CS);a++)for(let b=floor(min(...zs)/CS);b<=floor(max(...zs)/CS);b++)put(gB,a*4096+b,o)}
  if(n>2){const xs=q.map(v=>v[0]),zs=q.map(v=>v[1]);B.push({t:'mon',n:o.n,c:'Antik yapı',poly:clean(q.slice()),cx:x,cz:z,y0:min(...q.map(v=>ground(...v))),top:o.top,vh:0,h:0,ar:abs(area2(q))/2,box:[min(...xs),min(...zs),max(...xs),max(...zs)],info:INFO[T]||'Efes kalıntısı. Taban planı haritadan, duvar yükseklikleri temsili.'})}}
const inMonBut=(o,x,z)=>MONP.some(k=>k!==o&&k.t!=='agora'&&k.t!=='stateagora'&&inPoly(k.q,x,z));
function build(D){
  W=D[0].W;H=D[0].H;terrain(D.find(o=>o.k==='dem'),W,H);
  recOn=true;
  // zemin levhası
  GM=4;{const sx=2*W/TE.nx,sz=2*H/TE.nz,MK=hex('#8b9659'),RK=hex('#a99c72'),tone=(x,z)=>{const e=1/slopeN(x,z)[1]**2-1,k=clamp((sqrt(max(0,e))-.07)/.2,0,1),r=clamp((sqrt(max(0,e))-.42)/.3,0,1),n=.92+.16*rnd(floor(x/40)*7+floor(z/40)*13);return BASE.map((v,i)=>mix(mix(v,MK[i],k*.85),RK[i],r*.7)*mix(1,n,k))};
    for(let J=0;J<TE.nz;J+=12)for(let I=0;I<TE.nx;I+=12)for(let j=J;j<min(TE.nz,J+12);j++)for(let i=I;i<min(TE.nx,I+12);i++){const x=i*sx-W,z=j*sz-H,v=(p,q)=>gv(x+p*sx,z+q*sz,tone(x+p*sx,z+q*sz),-.7);v(0,0);v(1,1);v(1,0);v(0,0);v(0,1);v(1,1)}
    const cov=(x,z)=>Math.round(COV.d[4*(min(COV.h-1,floor((z+H)/(2*H)*COV.h))*COV.w+min(COV.w-1,floor((x+W)/(2*W)*COV.w)))]/60);let k=0; // 1 bahçe 2 orman 3 makilik
    const sow=(st,t,f)=>{for(let x=-W+4;x<W-4;x+=st)for(let z=-H+4;z<H-4;z+=st){k++;const j=t===1?1.6:st*.85,a=x+(rnd(k*.71)-.5)*j,b=z+(rnd(k*.37+5)-.5)*j;if(cov(a,b)===t)f(a,b,rnd(k*.91+2))}};
    sow(15,1,(a,b,r)=>maki.push([a,b,2.5+r*.9,3.8+r*1.4,0]));sow(17,2,(a,b,r)=>maki.push([a,b,3.4+r*1.6,6.5+r*4,2]));sow(40,3,(a,b,r)=>r<.6&&maki.push([a,b,1.1+r,1.5+r*2,r<.3?1:2]))}
  const C=[[-W,-H],[W,-H],[W,H],[-W,H]],lay=[[0,'#a88a58'],[-14,'#8f6b45'],[-34,'#74563d'],[-70,'#74563d']];
  C.forEach((a,i)=>{const b=C[(i+1)%4],n=i%2?TE.nz:TE.nx;for(let q=0;q<n;q++){const A=[mix(a[0],b[0],q/n),mix(a[1],b[1],q/n)],B=[mix(a[0],b[0],(q+1)/n),mix(a[1],b[1],(q+1)/n)],g=ground(...A),h=ground(...B);
    for(let k=0;k<3;k++){const y=(e,t)=>k+t===0?e:k+t===3?-70:e+lay[k+t][0];M.quad([A[0],y(g,1),A[1]],[A[0],y(g,0),A[1]],[B[0],y(h,0),B[1]],[B[0],y(h,1),B[1]],hex(lay[k][1]))}}});
  // ağaç maskesi
  const S=.4,cv=document.createElement('canvas');cv.width=2*W*S;cv.height=2*H*S;const g=cv.getContext('2d',{willReadFrequently:true});g.setTransform(S,0,0,S,W*S,H*S);g.lineJoin='round';
  const path=(p,c)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));if(c)g.closePath()};
  const code={orchard:'#ff0000',forest:'#00ff00',park:'#0000ff',cemetery:'#ffff00',pitch:'#000',track:'#000',paved:'#000',plaza:'#000',water:'#000',hole:'#000'};
  const order=['orchard','forest','cemetery','park','hole','paved','plaza','pitch','track','water'];
  const areas=D.filter(o=>o.k==='a').map(o=>({...o,q:pts(o.p)}));
  for(const t of order)for(const o of areas)if(o.t===t){path(o.q,1);g.fillStyle=code[t];g.fill()}
  let nb=0;const railNet=new Map();
  for(const o of D)if(o.k==='b'){o.q=pts(o.p);const x=o.q.map(q=>q[0]),z=o.q.map(q=>q[1]);for(let a=floor(min(...x)/CS);a<=floor(max(...x)/CS);a++)for(let b=floor(min(...z)/CS);b<=floor(max(...z)/CS);b++)put(gB,a*4096+b,o)}
    else if(o.k==='mon'){o.q=pts(o.p);if(o.q.length>2)MONP.push(o)}
    else if(o.k==='r'){o.q=pts(o.p);o.an=isA(o.q[o.q.length>>1]);if(o.an&&o.t==='pedestrian')o.w=9;if(o.w<3||o.t==='track')continue;for(let i=1;i<o.q.length;i++){const a=o.q[i-1],b=o.q[i],s=[a,b,o],n=Math.ceil(hypot(b[0]-a[0],b[1]-a[1])/12)||1;for(let k=0;k<=n;k++)put(gR,ck(mix(a[0],b[0],k/n),mix(a[1],b[1],k/n)),s)}
      if(!['service','pedestrian'].includes(o.t))link(RN,o.q,o,o.y||o.t==='trunk')}
    else if(o.k==='rail')link(railNet,pts(o.p),o);
  if(railNet.size)railPath(railNet);
  infill(D,areas);
  for(const o of D){
    if(o.k==='b'){building(o,++nb);path(pts(o.p),1);g.fillStyle=g.strokeStyle='#000';g.lineWidth=5;g.fill();g.stroke()}
    else if(o.k==='r'){const[c,l]=R[o.t]||R.service,p=pts(o.p);if(!o.an&&['residential','living_street','tertiary','secondary','unclassified'].includes(o.t)){GM=2;ribbon(p,o.w+4.6,hex('#cbc4b4'),4)}GM=['footway','steps'].includes(o.t)?2:['pedestrian','living_street'].includes(o.t)?5:['track','path'].includes(o.t)?4.3:1;ribbon(p,o.w,o.an&&o.t==='pedestrian'?hex('#c9bfab'):hex(c),l);GM=0;
      if(o.t==='trunk'){ribbon(p,.35,hex('#f2efe4'),7,false)}
      path(p);g.strokeStyle='#000';g.lineWidth=o.w+4;g.stroke()}
    else if(o.k==='rail'){const p=pts(o.p);GM=4.3;ribbon(p,4,hex('#8d8071'),5,false);GM=0;for(const s of[-.75,.75])ribbon(p.map((q,i)=>{const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return[q[0]-(b[1]-a[1])/l*s,q[1]+(b[0]-a[0])/l*s]}),.22,hex('#4b4a4a'),7,false);
      path(p);g.strokeStyle='#000';g.lineWidth=9;g.stroke()}
    else if(o.k==='s'){const p=pts(o.p);ribbon(p,4,A.water[0]&&hex(A.water[0]),3);path(p);g.strokeStyle='#000';g.lineWidth=7;g.stroke()}
    else if(o.k==='w')wall(o);
    else if(o.k==='mon')monument(o);
    else if(o.k==='tower')tower(...pts(o.p)[0]);
    else if(o.k==='pl')wires.push(pts(o.p));
    else if(o.k==='column'){const[x,z]=pts(o.p)[0];lathe(x,ground(x,z),z,[[1.6,0],[1.6,1],[1.1,1],[.95,13],[1.4,13.4],[1.4,14],[0,14]],STONE,12);lathe(x,ground(x,z)+14,z,[[.7,0],[1.1,.7],[0,.5]],hex('#7a5b3a'),8)}
    else if(o.k==='loco'){const p=clean(pts(o.p));let k=0,b=0;p.forEach((q,i)=>{const r=p[(i+1)%p.length],l=hypot(r[0]-q[0],r[1]-q[1]);if(l>b)b=l,k=i});const q=p[k],r=p[(k+1)%p.length],dx=(r[0]-q[0])/b,dz=(r[1]-q[1])/b,x=p.reduce((s,v)=>s+v[0],0)/p.length,z=p.reduce((s,v)=>s+v[1],0)/p.length,K=hex('#22282b');const gy=ground(x,z);box(x,gy+.4,z,dx,dz,1.3,b/2,1.3,hex('#8f2b22'));box(x+dx*b*.1,gy+1.7,z+dz*b*.1,dx,dz,.95,b*.36,1.8,K);box(x-dx*b*.33,gy+1.7,z-dz*b*.33,dx,dz,1.35,b*.13,2.5,K)}
    else if(o.k==='tree')trees.push([...pts(o.p)[0],2.4,6]);
    else if(o.k==='n')names.push({n:o.n,c:o.c||'',x:o.p[0]/10,z:o.p[1]/10})}
  B.forEach((o,i)=>garden(o,i));
  for(const o of areas)if(A[o.t])GM={orchard:3,farm:4,forest:3,park:3.3,cemetery:3.3,pitch:3.3,site:4,yard:4.3,hole:4,paved:1,plaza:5,platform:2}[o.t]||0,flat(clean(o.q),hex(A[o.t][0]),A[o.t][1]);
  // ağaç dik
  const im=g.getImageData(0,0,cv.width,cv.height).data,at=(x,z)=>{const i=4*(floor((x+W)*S)+cv.width*floor((z+H)*S));return im[i]>200?(im[i+1]>200?'c':'o'):im[i+1]>200?'f':im[i+2]>200?'p':''};
  let k=0;for(const[st,t]of[[14,'o'],[11,'f'],[7.5,'p'],[9,'c']])for(let x=-W+3;x<W-3;x+=st)for(let z=-H+3;z<H-3;z+=st){k++;
    const j=t==='o'?1.6:st*.8,a=x+(rnd(k)-.5)*j,b=z+(rnd(k+.3)-.5)*j;if(at(a,b)!==t||(t==='p'&&rnd(k+.7)<.25))continue;
    const s=.8+rnd(k+.6)*.45;trees.push(t==='o'?[a,b,2.7*s,4.2*s,0]:t==='c'?[a,b,1.2*s,9*s,2]:t==='f'?[a,b,3.2*s,8*s,2]:[a,b,2.8*s,6.5*s,1])}
  parks=areas.filter(o=>o.t==='park'||o.t==='cemetery').map(o=>o.q);
  for(const o of D)if(o.k==='r')dressStreet(o);
  for(const o of D)if(o.k==='play')playground(...pts(o.p)[0]);
  for(const o of areas)if(o.t==='paved'&&!inPoly(o.q,-139.5,113))parkLot(clean(o.q));
  for(const o of areas)if(o.t==='park')fillPark(clean(o.q),areas.filter(a=>['pitch','track','paved','plaza','water','platform'].includes(a.t)).map(a=>a.q));
  for(const[x,z,c,s,g]of newLots){const y=ground(x,z);box(x,y,z,1,0,.05,.05,2.6,GREY);const k=-g;signs.push({n:'Otopark',x:x-c*0-s*g*-.08,z:z+c*g*-.08,y:y+2.3,dx:c*k,dz:s*k,w:2.4,h:.42})}
  B.forEach(gardenSet);
  mov.E=[];for(const n of RN.values())for(const e of n.to){const q=nearRoad(n.p[0],n.p[1]),town=RG.town(n.p);if(q&&town)for(let i=0;i<({trunk:3,tertiary:2,secondary:2}[e[1].t]||1);i++)mov.E.push([n,e])}
  for(let i=0;i<(mov.E.length?RG.cars:0);i++){const v={v:6,f:.8+Math.random()*.4,off:.6,c:PAINT[floor(Math.random()*10)],s:1,ty:i%9===0?'taxi':i%15===4?'polis':i%17===7?'scoot':i%13===2?'van':typeOf(Math.random())};if(i%13===2&&v.ty==='van')v.dol=1;if(v.ty==='taxi')v.c=[.96,.75,.1];if(v.ty==='van')v.c=[.95,.95,.93];if(v.ty==='polis')v.c=[.94,.95,.96];if(v.ty==='scoot'){v.c=[.9,.13,.42];v.ch={kind:'m2',top:0,skin:1,hair:0,bot:1,beard:0,kur:1}}spawn(v);drive(v,.01);mov.push(v)}
  for(const q of maki){if(inMon(q[0],q[1]))continue;const r=nearRoad(q[0],q[1]);if(!inB(q[0],q[1])&&!(r&&r[0]<3)&&!at(q[0],q[1]))trees.push(q)}
  for(const o of PL)if(o.m){const q=D.find(k=>k.k==='mon'&&k.t===o.m);o.x=q.cx;o.z=q.cz}
  hayatKur(D);recOn=false;{const bb=o=>{const x=o.q.map(q=>q[0]),z=o.q.map(q=>q[1]);return{...o,b:[min(...x),min(...z),max(...x),max(...z)]}},ln=k=>D.filter(o=>o.k===k).map(o=>bb({q:pts(o.p),t:o.t,w:o.w,n:o.n}));MAPD={roads:ln('r'),rail:ln('rail'),str:ln('s'),areas:areas.map(o=>bb({q:o.q,t:o.t}))}}
  // aranabilir adlar
  for(const o of B)if(o.n)names.push({n:o.n,c:o.c||'Bina',x:o.cx,z:o.cz,b:o});
  const seen=new Set();names=names.filter(o=>{const k=o.n+'|'+Math.round(o.x/60)+'|'+Math.round(o.z/60);return!seen.has(k)&&seen.add(k)});
  const rs=new Set();for(const o of D)if(o.k==='r'&&o.n&&!rs.has(o.n)){rs.add(o.n);const p=pts(o.p),q=p[p.length>>1];names.push({n:o.n,c:'Cadde / sokak',x:q[0],z:q[1]})}
}

/* ---------- WebGL ---------- */
const cv=$('c'),gl=cv.getContext('webgl2',{antialias:!HAFIF,powerPreference:'high-performance'});
const LIB=`uniform vec3 sun,sunC,sky,gnd,hor;uniform float night,fogK,lw;uniform vec3 eye;uniform highp sampler2DArrayShadow sm;uniform mat4 lps[2];uniform vec2 txl;
// iki kademe: 0 yakın ve keskin, 1 uzak ve geniş. 9 örnek, donanım süzmesiyle yumuşak kenar
${HAFIF?`float pcf(vec3 p,float l){return texture(sm,vec4(p.xy,l,p.z-.0006));}
`:`float pcf(vec3 p,float l){float s=0.,t=1.25/${HAFIF?1024:2048}.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)s+=texture(sm,vec4(p.xy+vec2(x,y)*t,l,p.z))*(x==0&&y==0?4.:x==0||y==0?2.:1.);return s/16.;}
`}float shade(vec3 P,vec3 g,float nl){if(nl<=0.)return 1.;float sl=1.+2.*(1.-clamp(dot(g,sun),0.,1.)),w=0.,s=1.;
 if(txl.x>0.){vec3 p=(lps[0]*vec4(P+g*(txl.x*sl+.01),1)).xyz*.5+.5;float e=max(abs(p.x-.5),abs(p.y-.5))*2.;w=1.-smoothstep(.82,.96,e);if(w>0.)s=pcf(p,0.);}
 if(w<1.){vec3 p=(lps[1]*vec4(P+g*txl.y*sl,1)).xyz*.5+.5;float e=max(abs(p.x-.5),abs(p.y-.5))*2.,f=p.z>1.?1.:e<.98?mix(pcf(p,1.),1.,smoothstep(.88,.98,e)):1.;s=mix(f,s,w);}return s;}
uniform vec4 HA,HB;
uniform float isl,zmn;uniform float kar;float kh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}float kn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(kh(i),kh(i+vec2(1,0)),f.x),mix(kh(i+vec2(0,1)),kh(i+vec2(1,1)),f.x),f.y);}
vec3 lit(vec3 c,vec3 n,float d){if(kar>0.){vec2 w=(X+eye).xz;float up=smoothstep(.35,.75,normalize(N).y),sa=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)),k=${HAFIF?'kn(w*.8)':'kn(w*.55)*.6+kn(w*2.3)*.4'};c=mix(c,vec3(.865,.885,.92),up*kar*mix(smoothstep(.42,.75,k)*.62,.8+.18*k,smoothstep(.04,.13,sa)));}float nl=max(dot(n,sun),0.);vec3 l=mix(gnd,sky,n.y*.5+.5)+sunC*nl*shade(X+eye,normalize(N),nl);if(HA.w>.5){vec3 q=X+eye-HA.xyz;float r=max(length(q),.05);l+=vec3(1.5,1.32,.98)*smoothstep(.8,.97,dot(q/r,HB.xyz))*clamp(dot(n,-q/r)*2.+.25,0.,1.)/(1.+r*r*.0035);}float iu=isl>0.?smoothstep(.55,.95,normalize(N).y):0.;if(isl>0.)c*=1.-isl*(.07+.27*iu);c=c*c*l;if(iu>0.){vec2 w=(X+eye).xz;float pu=smoothstep(.56,.7,kn(w*.42)*.65+kn(w*2.1)*.35)*smoothstep(.975,.995,normalize(N).y),rp=(kn(w*7.+zmn*3.)-.5)*.06+(kn(w*2.1)-.5)*.09*(1.-pu);vec3 V=normalize(X),q=normalize(vec3(rp,1.,rp*.7)),r=reflect(V,q);float fr=.03+.97*pow(1.-max(dot(-V,q),0.),5.);c=mix(c,mix(hor,sky*1.1,clamp(r.y*1.4,0.,1.)),min(.55,fr)*isl*iu*(.34+.5*pu));c+=sunC*pow(max(dot(r,sun),0.),240.)*isl*iu*pu*1.5;}return mix(c,hor,1.-exp(-d*fogK));}
vec3 tone(vec3 c){c*=.66;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);float g=dot(c,vec3(.3,.59,.11));c=mix(vec3(g),c,.93);return sqrt(clamp(c,0.,1.));}`;
const F='#version 300 es\nprecision highp float;precision highp int;\n',V='#version 300 es\n';
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,V+v],[gl.FRAGMENT_SHADER,F+f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.linkProgram(p);const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}}
const VM=`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec4 c;layout(location=3)in vec2 w;`;
const VT=`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=4)in vec3 o;layout(location=5)in vec3 s;`;
const VP=VM+`layout(location=4)in vec4 i;layout(location=5)in vec4 k;layout(location=6)in float s;uniform float time,lk;
float eg(float s){return s<10.?0.:floor(s/10.)/100.-.4;}float ol(float s){return s<10.?s:s-floor(s/10.)*10.;}
vec3 nn;
vec3 place(){float e=eg(s),sc=ol(s),yy=0.;vec3 p=a;nn=n;float c=cos(i.w),d=sin(i.w);
 if(k.w>0.){float t=time*1.25/k.w+fract(i.x*.37+i.z*.71)*2.,f=fract(t*.5),ph=time*6.2+i.x*3.1,sg=f<.5?-1.:1.;
  if(w.y>0.){float an=sin(ph)*w.x,ca=cos(an),sa=sin(an);p.y-=w.y;p.xy=vec2(p.x*ca-p.y*sa,p.x*sa+p.y*ca);p.y+=w.y;nn.xy=vec2(n.x*ca-n.y*sa,n.x*sa+n.y*ca);}
  p.y+=abs(cos(ph))*.025;p*=sc;p.xz*=sg;nn.xz*=sg;yy=(abs(f*2.-1.)-.5)*k.w;p.x+=yy;yy*=e;}
 else{p*=sc;yy=p.x*e;}
 return vec3(i.x+p.x*c-p.z*d,i.y+p.y+yy+.85*lk,i.z+p.x*d+p.z*c);}
`;
// yaygın gövde tipleri; ölçüler metre. st: kaput/bagaj hattı [x,y], g: cam alanı tabanı ve tavanı
const SPEC={
  sedan:{w:.89,st:[[-2.25,.62],[-2.2,.98],[-1.3,1.02],[.75,.98],[1.75,.86],[2.18,.72],[2.25,.55]],g:[-1.62,-.95,.28,1.12],top:1.45,wx:[-1.33,1.36],r:.33},
  hatch:{w:.87,st:[[-1.95,.6],[-1.93,1],[-1.3,1.04],[.75,1],[1.6,.88],[1.95,.72],[2,.52]],g:[-1.86,-1.35,.2,1.05],top:1.5,wx:[-1.2,1.28],r:.32},
  suv:{w:.94,st:[[-2.2,.7],[-2.18,1.14],[-1.3,1.18],[.7,1.14],[1.85,1.04],[2.15,.88],[2.22,.62]],g:[-2.08,-1.75,.15,.98],top:1.72,wx:[-1.32,1.36],r:.38,rack:1},
  van:{w:1,st:[[-2.75,.6],[-2.74,1.2],[-1.3,1.22],[1.5,1.2],[2.35,1.08],[2.68,.85],[2.74,.55]],g:[-2.7,-2.62,1.3,2.15],top:2.35,wx:[-1.75,1.75],r:.35},
  pickup:{w:.94,st:[[-2.6,.68],[-2.58,1.12],[-1,1.12],[.75,1.14],[1.95,1.04],[2.4,.88],[2.48,.62]],g:[-.75,-.6,.5,1.2],top:1.75,wx:[-1.6,1.55],r:.39,bed:1},
  taxi:{w:.89,st:[[-2.25,.62],[-2.2,.98],[-1.3,1.02],[.75,.98],[1.75,.86],[2.18,.72],[2.25,.55]],g:[-1.62,-.95,.28,1.12],top:1.45,wx:[-1.33,1.36],r:.33,taxi:1}};
const TY=Object.keys(SPEC),PTY=TY.map(t=>t+'D'),typeOf=h=>h<.17?'sedan':h<.32?'klasik':h<.6?'hatch':h<.77?'suv':h<.89?'combi':h<.94?'van':'pickup';
function carModel(c){const T=[255,255,255],GL=hex('#26343c'),K=hex('#191c1e'),CR=hex('#c9ced0'),w=c.w,yb=.24,q=(a,b,d,e,col,al=0)=>M.quad(a,b,d,e,col,al);
  const st=c.st,B=y=>y*.62+.1; // yan panelde omuz çizgisi
  for(let i=1;i<st.length;i++){const[x0,y0]=st[i-1],[x1,y1]=st[i];for(const s of[-1,1]){const f=(a,b,d,e,col,al)=>s>0?q(a,b,d,e,col,al):q(e,d,b,a,col,al),n0=i===1?.93:1,n1=i===st.length-1?.86:i===st.length-2?.95:1;
      f([x0,yb,s*w*.95*n0],[x1,yb,s*w*.95*n1],[x1,B(y1),s*w*n1],[x0,B(y0),s*w*n0],T,255);f([x0,B(y0),s*w*n0],[x1,B(y1),s*w*n1],[x1,y1,s*w*.9*n1],[x0,y0,s*w*.9*n0],T,255)}
    const n0=i===1?.93:1,n1=i===st.length-1?.86:i===st.length-2?.95:1;q([x0,y0,w*.9*n0],[x1,y1,w*.9*n1],[x1,y1,-w*.9*n1],[x0,y0,-w*.9*n0],T,255)}
  const xr=st[0][0],xf=st[st.length-1][0],yr=st[0][1],yf=st[st.length-1][1];
  q([xr,yb,-w*.88],[xr,yb,w*.88],[xr,yr,w*.84],[xr,yr,-w*.84],T,255);q([xf,yb,w*.82],[xf,yb,-w*.82],[xf,yf,-w*.78],[xf,yf,w*.78],K);
  // kabin
  const[a,b,d,e]=c.g,h=c.top,at=x=>{let i=1;while(i<st.length-1&&st[i][0]<x)i++;const[p,r]=[st[i-1],st[i]];return mix(p[1],r[1],clamp((x-p[0])/(r[0]-p[0]),0,1))-.02},ya=at(a),ye=at(e),wb=w*.88,wt=w*.7,wm=c.top>2?w*.86:wt;
  const lerp=(p,r,t)=>p.map((v,i)=>mix(v,r[i],t));
  for(const s of[-1,1]){const A=[a,ya,s*wb],Bt=[b,h,s*wm],C=[d,h,s*wm],E=[e,ye,s*wb];q(...(s>0?[A,E,C,Bt]:[Bt,C,E,A]),T,255);
    const o=s*.012,win=(u0,u1)=>{const P=(u,v)=>{const p=lerp(lerp(A,E,u),lerp(Bt,C,u),v);return[p[0],p[1],p[2]+o]};const Z=[P(u0,.1),P(u1,.1),P(u1,.86),P(u0,.86)];q(...(s>0?Z:Z.reverse()),GL)};
    if(c.top>2){win(.05,.33);win(.36,.64);win(.67,.93)}else if(c.bed)win(.08,.86);else{win(.09,.47);win(.51,.88)}}
  const pane=(x0,y0,x1,y1,w0,w1,f)=>{q(...(f>0?[[x0,y0,w0],[x0,y0,-w0],[x1,y1,-w1],[x1,y1,w1]]:[[x0,y0,-w0],[x0,y0,w0],[x1,y1,w1],[x1,y1,-w1]]),T,255);const m=.1,o=f*.012,P=(t,k)=>[mix(x0,x1,t)+o,mix(y0,y1,t)+.008,mix(w0,w1,t)*k];q(...(f>0?[P(m,.92),P(m,-.92),P(.92,-.92),P(.92,.92)]:[P(m,-.92),P(m,.92),P(.92,.92),P(.92,-.92)]),GL)};
  pane(e,ye,d,h,wb,wm,1);pane(a,ya,b,h,wb,wm,-1);q([b,h,wm],[d,h,wm],[d,h,-wm],[b,h,-wm],T,255);
  // tekerlek, çamurluk, ışık, plaka, ayna
  for(const x of c.wx)for(const s of[-1,1]){const r=c.r,n=12,z=s*(w+.012),zi=s*(w-.2);for(let i=0;i<n;i++){const u=i/n*2*PI,v=(i+1)/n*2*PI,P=(t,R,Z)=>[x+cos(t)*R,r+sin(t)*R,Z];
      const f=(A,Bb,C,col)=>s>0?M.tri(A,C,Bb,col):M.tri(A,Bb,C,col);
      if(u<PI*.999)f([x,r,s*(w+.004)],P(v,r*1.2,s*(w+.004)),P(u,r*1.2,s*(w+.004)),K);
      q(P(u,r,zi),P(v,r,zi),P(v,r,z+s*.02),P(u,r,z+s*.02),K);f([x,r,z+s*.02],P(v,r,z+s*.02),P(u,r,z+s*.02),K);f([x,r,z+s*.03],P(v,r*.62,z+s*.028),P(u,r*.62,z+s*.028),CR)}}
  const lf=st[st.length-2],L=[255,240,205];for(const s of[-1,1]){box(lf[0]-.02,lf[1]-.17,s*w*.66,1,0,.17,.08,.14,L,128);box(xr+.02,yr-.02+(c.top>1.6?.2:.12),s*w*.74,1,0,.1,.05,c.top>1.6?.32:.17,[200,28,24],64);
    box(e-.28,ye+.02,s*(w+.06),1,0,.1,.06,.15,T,255);for(const x of c.top>2?[.4]:[-.05])box(x,.45,s*w*1.002,1,0,.004,.012,.5,K);box(-.35,.8,s*(w+.004),1,0,.012,.09,.03,CR)}
  box(xf+.01,.42,0,0,1,.015,.26,.11,[245,245,245]);box(xr-.01,c.top>1.6?.62:.66,0,0,1,.015,.26,.11,[245,245,245]);
  if(c.rack)for(const s of[-1,1])box((b+d)/2,h,s*wm*.86,1,0,.025,(d-b)*.46,.07,K);
  if(c.bed)q([-2.5,1.135,w*.76],[-.85,1.135,w*.76],[-.85,1.135,-w*.76],[-2.5,1.135,-w*.76],K);
  if(c.taxi)box(-.3,h,0,0,1,.09,.24,.14,[255,214,60],128)}
function person(f){ // 1,72 m; eklemler w=(salınım, eksen yüksekliği)
  const S=[255,255,255],blob=(x,y,z,prof,sx,sz,al,sw=0,pv=0,n=8)=>{const i0=M.n;lathe(0,0,0,prof,S,n);for(let i=i0;i<M.n;i++){const k=i*7;M.f[k]=M.f[k]*sx+x;M.f[k+1]+=y;M.f[k+2]=M.f[k+2]*sz+z;M.f[k+5]=sw;M.f[k+6]=pv;M.b[i*28+19]=al}};
  const PANT=77,SKIN=102,HAIR=133,SH=255;
  for(const s of[-1,1]){const g=s*.5;
    blob(0,0,s*.095,f?[[.036,.08],[.05,.3],[.045,.46],[.07,.8],[.075,.9]]:[[.055,.07],[.06,.3],[.062,.48],[.085,.8],[.08,.92]],1,1,f?SKIN:PANT,g,.9);
    const i0=M.n;box(.05,0,s*.095,1,0,.048,.13,.085,[38,34,32]);for(let i=i0;i<M.n;i++){M.f[i*7+5]=g;M.f[i*7+6]=.9}
    const sh=f?.185:.215;blob(0,0,s*sh,[[.035,1.13],[.047,1.2],[.055,1.36],[.05,1.44],[0,1.47]],1,1,SH,-g*.8,1.42);blob(.015,0,s*(sh+.012),[[0,.78],[.032,.82],[.028,.9],[.034,1.13]],1,1,SKIN,-g*.8,1.42)}
  if(f){blob(0,0,0,[[.215,.5],[.17,.8],[.135,1.02],[.145,1.18],[.15,1.32],[.12,1.42],[.045,1.48]],.85,1.18,SH);blob(-.025,0,0,[[.05,1.36],[.1,1.42],[.118,1.6],[.112,1.68],[.07,1.745],[0,1.765]],.95,1,HAIR)}
  else{blob(0,0,0,[[.12,.86],[.14,.94],[.14,1],[0,1]],.85,1.2,PANT);blob(0,0,0,[[.14,.92],[.133,1.05],[.155,1.25],[.155,1.38],[.11,1.46],[.05,1.49]],.8,1.3,SH);blob(-.018,0,0,[[.09,1.58],[.112,1.63],[.105,1.7],[.065,1.75],[0,1.765]],1,.95,HAIR)}
  blob(0,0,0,[[.045,1.44],[.045,1.52]],1,1,SKIN);blob(.02,0,0,[[0,1.5],[.05,1.515],[.088,1.57],[.098,1.63],[.08,1.7],[.04,1.735],[0,1.745]],1,.86,SKIN);
  blob(.118,1.6,0,[[0,0],[.014,.012],[0,.045]],1,1,SKIN,0,0,4)}
const PM={}; // araba, tren, lamba, yaya kalıpları
function models(){const old=M,mk=f=>{M=new Mesh();f();return M},T=[255,255,255],K=hex('#1d2326'),gl=hex('#2c3b43'),L=[255,236,190],Rd=[220,40,30];
  PM.car=mk(()=>{box(0,.32,0,1,0,.88,2.1,.58,T,255);box(-.15,.9,0,1,0,.74,1.12,.46,gl);box(-.2,1.36,0,1,0,.7,.88,.07,T,255);for(const x of[-1.3,1.3])box(x,0,0,1,0,.9,.33,.64,K);for(const z of[-.6,.6]){box(2.09,.58,z,1,0,.18,.05,.16,L,128);box(-2.09,.6,z,1,0,.18,.05,.14,Rd,64)}});
  for(const t of TY)PM[t]=mk(()=>carModel(SPEC[t]));
  PM.man=mk(()=>person(false));PM.woman=mk(()=>person(true));
  PM.bench=mk(()=>{const w=hex('#8a5a34'),m=hex('#3b4245');for(const z of[-.65,.65]){box(0,0,z,1,0,.04,.24,.42,m);box(-.24,.4,z,1,0,.04,.04,.5,m)}for(const x of[-.16,0,.16])box(x,.42,0,0,1,.065,.85,.05,w);for(const y of[.6,.76])box(-.26,y,0,0,1,.025,.85,.11,w)});
  PM.lamp=mk(()=>{box(0,0,0,1,0,.07,.07,6.6,hex('#465054'));box(.8,6.5,0,1,0,.05,.85,.1,hex('#465054'));box(1.6,6.36,0,1,0,.14,.35,.14,L,128)});
  PM.folk=mk(()=>{box(0,0,0,1,0,.15,.12,.8,hex('#38424a'));box(0,.8,0,1,0,.23,.14,.62,T,255);box(0,1.46,0,1,0,.1,.11,.26,hex('#c99a78'))});
  const tren=bas=>{const B=hex('#eef0f0'),GR=hex('#c3c9cc'),KR=hex('#c8242b'),MV=hex('#1f4f9e'),CM=hex('#1b242a'),AL=hex('#4a5054'),
    PR=[[1.2,.5,AL],[1.41,.72,AL],[1.43,.92,MV],[1.43,1.08,B],[1.43,1.16,KR],[1.43,1.32,B],[1.43,1.78,CM],[1.43,2.62,B],[1.42,2.86,B],[1.34,3.14,GR],[1.15,3.36,GR],[.8,3.53,GR],[.4,3.6,GR],[0,3.62,GR]],
    kes=[...PR.map(p=>[p[0],p[1]]),...PR.slice(0,-1).reverse().map(p=>[-p[0],p[1]])],renk=[...PR.slice(0,-1).map(p=>p[2]),...PR.slice(0,-1).reverse().map(p=>p[2])],X=[-9.7,-3,3,bas?6.9:9.7];
    if(bas)for(let i=1;i<=12;i++)X.push(6.9+2.8*Math.sin(i/12*PI/2));const n=kes.length,
    pt=(i,j)=>{const x=X[i],[z,y]=kes[j];if(!bas||x<=6.9)return[x,y,z];const t=(x-6.9)/2.8,u=t*t;return[x,y<1.7?y+(y<.6?u*.1:0):1.7+(y-1.7)*(1-.58*Math.pow(t,1.7)),z*(1-.3*Math.pow(t,4)-.06*u)]},
    nrm=(i,j)=>{const a=pt(max(0,i-1),j),b=pt(min(X.length-1,i+1),j),c=pt(i,max(0,j-1)),d=pt(i,min(n-1,j+1)),p=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],q=[d[0]-c[0],d[1]-c[1],d[2]-c[2]],r=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],l=hypot(...r)||1,P=pt(i,j),s=r[1]*(P[1]-1.9)+r[2]*P[2]+(i>3?r[0]*2:0)<0?-1:1;return r.map(v=>v/l*s)},
    V=(i,j,c)=>{const p=pt(i,j),q=nrm(i,j);M.v(p[0],p[1],p[2],q[0],q[1],q[2],c,0)};
    for(let i=0;i<X.length-1;i++)for(let j=0;j<n-1;j++){let c=renk[j];if(bas&&i>=3){const y=(kes[j][1]+kes[j+1][1])/2;c=y>2.62&&i>=5&&i<14?CM:y>1.78&&y<2.62?(i<5?CM:B):y>2.62?B:c}for(const[a,b]of[[i,j],[i+1,j],[i+1,j+1],[i,j],[i+1,j+1],[i,j+1]])V(a,b,c)}
    for(const e of bas?[0,X.length-1]:[0,X.length-1]){const g=e?1:-1,bm=bas&&e,o=[X[e],1.4,0];for(let j=0;j<n;j++){const a=pt(e,j),b=pt(e,(j+1)%n),y=(a[1]+b[1])/2;for(const p of[o,a,b])M.v(p[0],p[1],p[2],g,0,0,bm?B:AL,0)}}
    const yan=(x0,x1,y0,y1,c,o=1.438,al=0)=>{for(const g of[-1,1]){const q=[[x0,y0],[x1,y0],[x1,y1],[x0,y0],[x1,y1],[x0,y1]];for(const[x,y]of q)M.v(x,y,g*o,0,0,g,c,al)}};
    for(const x of bas?[-7.2,4.9]:[-6.4,6.4]){yan(x-.72,x+.72,.7,2.78,KR);yan(x-.015,x+.015,.7,2.78,hex('#5d1014'),1.441);for(const g of[-1,1])yan(x+g*.36-.2,x+g*.36+.2,1.72,2.5,CM,1.443)}
    for(let x=bas?-5.9:-5.1;x<(bas?4:5.2);x+=1.7){yan(x,x+1.5,1.84,2.56,hex('#3a4d58'),1.441,64);yan(x,x+1.5,2.3,2.325,hex('#8b979d'),1.444)}
    for(const x of[-6.6,6.2]){box(x,.02,0,1,0,1.02,1.75,.55,hex('#24282a'));for(const q of[-1.1,1.1])for(const g of[-1,1]){const r=.43;for(let k=0;k<16;k++){const a=k/16*2*PI,b=(k+1)/16*2*PI;for(const[u,v]of[[0,0],[cos(a)*r,sin(a)*r],[cos(b)*r,sin(b)*r]])M.v(x+q+u,.45+v,g*1.06,0,0,g,hex('#4b4f50'),0)}}}
    box(0,.25,0,1,0,1.15,3.6,.4,hex('#33383a'));for(const x of[-5,0])box(x,3.55,0,1,0,.72,1.5,.2,hex('#9aa2a6'));
    if(bas){const x=9.72,disk=(y,z,r,c,al,d)=>{for(let k=0;k<18;k++){const a=k/18*2*PI,b=(k+1)/18*2*PI;for(const[u,v]of[[0,0],[cos(a)*r,sin(a)*r],[cos(b)*r,sin(b)*r]])M.v(x+d,y+v,z+u,1,0,0,c,al)}};
      const on=(z0,z1,y0,y1,c,d)=>{for(const[z,y]of[[z0,y0],[z1,y0],[z1,y1],[z0,y0],[z1,y1],[z0,y1]])M.v(x+d,y,z,1,0,0,c,0)};on(-.9,.9,.92,1.02,MV,.025);on(-.9,.9,1.06,1.16,KR,.025);
      for(const g of[-1,1]){disk(1.42,g*.62,.17,hex('#2a2f32'),0,.03);disk(1.42,g*.62,.135,[255,244,214],128,.04);disk(1.42,g*.33,.08,[190,24,24],64,.04)}box(x+.1,.42,0,1,0,.95,.12,.34,hex('#c8242b'));box(x+.28,.62,0,1,0,.12,.14,.2,hex('#24282a'))}};
  PM.wag=mk(()=>tren(0));PM.lok=mk(()=>tren(1));M=old}
let NMD=null,nmT,relOn=Q.rel,LT,TI,tKey='',statH=null,statM=null,stat=null,dyn={},sets={},pKey='',vaoSg,nSg=0,sgT,simT=0,play=!calm,speed=1,last=0,slow=0,cap=2;
// ağ parçaları: ekranda ya da gölge alanında olmayan bölümler çizilmez
let chM,chR,chG,lps=new Float32Array(32),txl=[0,0],tick=0;
function chunks(m){const n=Math.ceil(m.n/900),o=new Float32Array(n*4);for(let c=0;c<n;c++){let a=1e9,b=1e9,d=1e9,A=-1e9,Bb=-1e9,D=-1e9;for(let i=c*900,e=min(m.n,i+900);i<e;i++){const x=m.f[i*7],y=m.f[i*7+1],z=m.f[i*7+2];a=min(a,x);A=max(A,x);b=min(b,y);Bb=max(Bb,y);d=min(d,z);D=max(D,z)}o.set([(a+A)/2,(b+Bb)/2,(d+D)/2,hypot(A-a,Bb-b,D-d)/2],c*4)}return{o,n,v:m.n}}
function drawChunks(ch,m,light,far=0){const F2=far*far;const P=[];for(const[r,s]of light?[[0,1],[0,-1],[1,1],[1,-1]]:[[0,1],[0,-1],[1,1],[1,-1],[2,1]]){const p=[0,1,2,3].map(i=>m[i*4+3]+s*m[i*4+r]),l=hypot(p[0],p[1],p[2]);P.push(p.map(v=>v/l))}
  const{o,n,v}=ch;let s=-1;for(let c=0;c<=n;c++){let ok=c<n;if(ok){const x=o[c*4],y=o[c*4+1],z=o[c*4+2],r=o[c*4+3];if(far&&r<400&&(x-eye[0])**2+(z-eye[2])**2>F2)ok=false;else for(const p of P)if(p[0]*x+p[1]*y+p[2]*z+p[3]<-r){ok=false;break}}
    if(ok){if(s<0)s=c}else if(s>=0){gl.drawArrays(gl.TRIANGLES,s*900,min(v,c*900)-s*900);s=-1}}}
let P,vaoR,vaoG,vaoM,vaoT,vaoL,vaoS,nT,nL,nS=0,bufS,smT,smF;const SM=HAFIF?1024:2048;
/* ---------- ayrıntılı arabalar ve insanlar (models.bin, gen.py ile üretilir) ---------- */
const HK=['m1','m2','m3','w1','w2','w3'],CK=['sedan','hatch','suv','combi','van','pickup','klasik','taksi','polis'],OLD=t=>({combi:'suv',klasik:'sedan',polis:'suv',taksi:'taxi'})[t]||t;let HD=null,hs2={};
const HD_IN=`precision highp float;layout(location=0)in vec4 a;layout(location=1)in vec4 n;layout(location=2)in vec4 l;layout(location=4)in vec4 i;layout(location=5)in vec4 k;layout(location=6)in float s;uniform float time,lk;
float eg(float s){return s<10.?0.:floor(s/10.)/100.-.4;}float ol(float s){return s<10.?s:s-floor(s/10.)*10.;}
vec2 rt(vec2 p,float a){float c=cos(a),d=sin(a);return vec2(p.x*c-p.y*d,p.x*d+p.y*c);}vec3 nn,R;float MT;
`,CARV=HD_IN+`uniform vec3 wh;vec3 place(){R=a.xyz*1e-4;MT=a.w;vec3 p=R;nn=n.xyz;float e=eg(s),c=cos(i.w),d=sin(i.w);if(l.x>0.&&k.w<-.5){vec2 o=vec2(l.x*255.<1.5?wh.x:wh.y,wh.z);float g=-time*8./wh.z;p.xy=rt(p.xy-o,g)+o;nn.xy=rt(nn.xy,g);}
 return vec3(i.x+p.x*c-p.z*d,i.y+p.y+p.x*e+.85*lk,i.z+p.x*d+p.z*c);}
`,MANV=HD_IN+`out float H;vec3 place(){R=a.xyz*1e-4;MT=a.w;H=fract(sin(dot(i.xz,vec2(12.9,78.2)))*437.5);vec3 p=R;nn=n.xyz;float e=eg(s),sc=ol(s),c=cos(i.w),d=sin(i.w),t=time*1.25/k.w+fract(i.x*.37+i.z*.71)*2.,f=fract(t*.5),sg=f<.5?-1.:1.,ph=time*5.5+i.x*3.1;
 float L=l.x*255.,w1=l.y,w2=l.z;if(L>.5){float sd=(L<1.5||L>2.5&&L<3.5)?1.:-1.,q=ph+(sd>0.?0.:3.14159);if(L<2.5){float h=.4*sin(q)*w1,kn=-(.1+.8*max(0.,cos(q+.3)))*w2;vec2 o=vec2(.012,.5);p.xy=rt(p.xy-o,kn)+o;nn.xy=rt(nn.xy,kn);o=vec2(0.,.93);p.xy=rt(p.xy-o,h)+o;nn.xy=rt(nn.xy,h);}
  else{float h=-.34*sin(q)*w1,el=(.28-.16*sin(q))*w2*step(.01,w1);vec2 o=vec2(-.03,1.14);p.xy=rt(p.xy-o,el)+o;nn.xy=rt(nn.xy,el);o=vec2(-.012,1.395);p.xy=rt(p.xy-o,h)+o;nn.xy=rt(nn.xy,h);}}
 p.y+=abs(cos(ph))*.022-.012;p.xz*=.95+.12*fract(H*7.7);p*=sc;p.xz*=sg;nn.xz*=sg;float o=(abs(f*2.-1.)-.5)*k.w;p.x+=o;return vec3(i.x+p.x*c-p.z*d,i.y+p.y+o*e+.85*lk,i.z+p.x*d+p.z*c);}
`,HMAIN=`uniform mat4 vp;uniform vec3 eye;out vec3 N,X,Q,QN,K;out float AO,W;flat out float M;void main(){vec3 p=place();gl_Position=vp*vec4(p,1);X=p-eye;Q=R;QN=n.xyz;K=k.rgb;AO=n.w;W=k.w;M=MT;float c=cos(i.w),d=sin(i.w);N=vec3(nn.x*c-nn.z*d,nn.y,nn.x*d+nn.z*c);}`,
HFR=`in vec3 N,X,Q,QN,K;in float AO,W;flat in float M;out vec4 o;uniform vec3 top;`+LIB+`
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 env(vec3 d){vec3 s=mix(hor,top,sqrt(clamp(d.y,0.,1.)))*1.15;float a=atan(d.z,d.x)*4.,b=.1+.13*n3(vec3(floor(a*1.7),3.,1.));vec3 g=mix(gnd*.55,hor*.42,.35);return mix(mix(g,hor*.5+gnd*.4,smoothstep(-.06,.0,d.y)),s,smoothstep(b-.03,b+.03,d.y));}
float sm1(float a,float b,float x){return smoothstep(a,b,x);}
`;
const CTAIL=` float nl=max(dot(n,sun),0.),s=nl>0.?shade(X+eye,normalize(N),nl):1.,ao=AO*AO;vec3 l=mix(gnd,sky,n.y*.5+.5)*ao+sunC*nl*s;vec3 col=c*c*l*dif*(1.-F0);
 float nv=max(dot(n,v),0.);vec3 F=F0+(1.-F0)*pow(1.-nv,5.)*.85,r=reflect(-v,n);col+=mix(mix(gnd,sky,.5)*.35,env(r),gloss)*F*gloss*mix(.35,1.,ao);vec3 h=normalize(sun+v);col+=sunC*F*pow(max(dot(n,h),0.),mix(20.,900.,gloss))*mix(.3,14.,gloss)*s*step(.001,nl);
 col+=ec;col=mix(col,hor,1.-exp(-length(X)*fogK));o=vec4(tone(col),1);}`,HCF=HFR+`uniform highp sampler2DArray cC,cM;uniform vec4 dm[4];uniform float layer;uniform vec3 wh;
void main(){vec3 n=normalize(N),v=-normalize(X),q=normalize(QN);vec3 c=K,F0=vec3(.045);float gloss=1.,em=0.,dif=1.;vec3 ec=vec3(0);
 if(M<.5){vec2 u;vec3 a=abs(q);bool side=a.z>max(a.x*.9,a.y*.95);vec3 dx=dFdx(Q),dy=dFdy(Q);vec2 gx,gy,K2=170./vec2(1024.,1280.);if(side){u=vec2(Q.x+3.01,2.6-Q.y);gx=vec2(dx.x,-dx.y);gy=vec2(dy.x,-dy.y);if(layer>7.5&&Q.z<0.&&abs(Q.x)<.8&&Q.y<.875&&Q.y>.52){u.x=3.01-Q.x;gx.x=-gx.x;gy.x=-gy.x;}}else if(a.y>a.x*.8){u=vec2(Q.x+3.01,3.65+Q.z);gx=dx.xz;gy=dy.xz;}else{u=vec2(Q.z*sign(q.x)*-1.+1.08+(q.x>0.?0.:2.2),7.3-Q.y);gx=vec2(dx.z,-dx.y);gy=vec2(dy.z,-dy.y);}
  vec3 uv=vec3(u*K2,layer);vec3 t=textureGrad(cC,uv,gx*K2,gy*K2).rgb,m=textureGrad(cM,uv,gx*K2,gy*K2).rgb;if(q.y<-.5||Q.y<.2)m=vec3(1,0,0),t=vec3(.05);
  float fp=1.-smoothstep(.0008,.003,length(fwidth(Q)));vec3 pc=c*(.96+.05*fp*n3(Q*600.));c=mix(pc,t,m.r);F0=mix(vec3(.045),vec3(.02),m.r);gloss=mix(1.,.28,m.r);if(m.g>.05){gloss=mix(gloss,1.,m.g);F0=mix(F0,vec3(.09),m.g);c*=mix(1.,.75,m.g*step(m.b,.1));}
  bool red=t.r>t.g*2.;em=m.b*night*(W<-.5?1.:0.);ec=(red?vec3(1.2,.05,.03):vec3(2.6,2.3,1.8))*em;
  float cr=(1.-smoothstep(.0,.0045,abs(Q.y-(wh.z*.0+.62))))*0.;c*=1.-cr;
  {float hz=0.;for(int i=0;i<4;i++)if(dm[i].w>0.)hz=max(hz,smoothstep(.95,.2,distance(Q*vec3(1.,.6,1.),vec3(dm[i].x,.45,dm[i].z)))*min(1.,dm[i].w*5.));if(hz>0.){float ci=smoothstep(.5,.72,n3(Q*vec3(5.,34.,5.)))*hz;c=mix(c,vec3(.3,.29,.28),ci*.8);gloss=mix(gloss,.3,hz*.6);}}
  if(kar>0.&&abs(W)<.01){float kp=smoothstep(.5,.88,q.y)*smoothstep(.55,.8,Q.y)*(.86+.14*n3(Q*9.));c=mix(c,vec3(.88,.9,.93),kp);gloss=mix(gloss,.12,kp);F0=mix(F0,vec3(.03),kp);}
 }else{vec2 w=Q.xy-vec2(abs(Q.x-wh.x)<abs(Q.x-wh.y)?wh.x:wh.y,wh.z);float r=length(w)/wh.z,an=atan(w.y,w.x);
  if(M<1.5){c=vec3(.075)*(1.+.35*step(.5,fract(an*22.))*step(.96,r));gloss=.12;F0=vec3(.03);}
  else if(M<2.5){c=vec3(.62,.64,.66);F0=vec3(.45);gloss=.8;}
  else{float sp=abs(fract(an/1.2566+.25)-.5)*1.2566*r,arm=1.-smoothstep(.07+.05*r,.085+.05*r,sp*1.35),groove=1.-smoothstep(.012,.02,sp);float k2=max(arm*(1.-groove*.6*step(.24,r)),1.-smoothstep(.17,.19,r));k2=max(k2,smoothstep(.6,.63,r));float br=step(r,.5)*step(.2,r);vec3 back=mix(vec3(.03),vec3(.3,.29,.28)*(.8+.2*sin(r*160.)),br);c=mix(back,vec3(.66,.68,.7),k2);F0=mix(vec3(.03),vec3(.5),k2);gloss=mix(.25,.85,k2);n=normalize(n+.25*k2*vec3(w.x,w.y,0.)*0.);dif=mix(.6,1.,k2);}}
`+CTAIL,HMF=HFR+`in float H;uniform float sex;
void main(){vec3 n=normalize(N),v=-normalize(X),q=Q;float g=fract(H*17.3),j=fract(H*53.1),y2=fract(H*91.7);vec3 c;float spec=.03,gl=18.,wrap=0.,st=1.;float px=length(fwidth(Q));vec3 b=vec3(0);
 if(M<.5){vec3 sk=mix(vec3(.9,.7,.585),vec3(.66,.47,.36),g*g);c=sk;wrap=.3;spec=.045;gl=26.;c*=.95+.08*n3(q*60.);
  if(q.y>1.55){float ln=q.x<-.012?mix(1.6,1.632,smoothstep(-.05,-.012,q.x)):q.x<.02?mix(1.632,1.64,smoothstep(-.012,.02,q.x)):q.x<.05?mix(1.64,1.685,smoothstep(.02,.05,q.x)):mix(1.685,1.712,smoothstep(.05,.085,q.x));c=mix(c,vec3(.13,.095,.075),smoothstep(ln-.02,ln+.004,q.y)*(.55+.45*n3(q*vec3(500.,200.,900.)))*(sex>.5?.6:.85));}
  if(q.y>1.5){float z=abs(q.z),fr=smoothstep(.045,.065,q.x);c=mix(c,c*vec3(1.05,.86,.82),.55*fr*exp(-(pow((q.y-1.612)/.02,2.)+pow((z-.042)/.02,2.))));
   vec2 e=vec2(z-.031,q.y-1.6515);float lid=.0072*(1.-pow(abs(e.x)/.0175,2.)),aa=max(px*.7,.0006),op=(1.-smoothstep(lid-aa,lid+aa,abs(e.y-.0006)))*fr*step(abs(e.x),.0175);
   vec3 ir=y2<.7?vec3(.2,.11,.06):y2<.87?vec3(.28,.3,.17):vec3(.24,.36,.46);float re=length(e*vec2(1.,1.));vec3 ey=mix(vec3(.9,.88,.85),ir,1.-smoothstep(.0061,.0066,re));ey=mix(ey,vec3(.02),1.-smoothstep(.0026,.0031,re));ey+=.9*(1.-smoothstep(.001,.0016,length(e-vec2(.002,.0025))));ey*=.72+.28*smoothstep(.0,.006,lid-e.y);c=mix(c,ey,op);spec=mix(spec,.35,op);gl=mix(gl,200.,op);
   float la=(1.-smoothstep(.0009,.0026,abs(e.y-lid)))*step(-.001,e.y)*step(abs(e.x),.0185)*fr;c=mix(c,vec3(.07,.045,.035),la*(sex>.5?.95:.7));
   float bw=q.y-(1.6735+.004*(1.-pow((z-.034)/.024,2.)));float br=(1.-smoothstep(.0018,sex>.5?.0036:.0052,abs(bw)))*smoothstep(.0085,.014,z)*(1.-smoothstep(.05,.058,z))*fr;c=mix(c,vec3(.1,.07,.05),br*.8*(.75+.25*n3(q*vec3(300.,120.,700.))));
   vec2 lp=vec2(z/.0245,(q.y-1.5815)/.0098);float li=(1.-smoothstep(.75,1.05,length(lp)))*smoothstep(.07,.082,q.x);c=mix(c,sex>.5?mix(vec3(.72,.33,.31),vec3(.62,.18,.2),step(.6,j)):c*vec3(.93,.72,.68),li*.8);c=mix(c,vec3(.25,.1,.09),(1.-smoothstep(.0005,.0014,abs(q.y-1.5815-.0012*cos(z*160.))))*step(z,.022)*smoothstep(.07,.082,q.x)*.85);spec+=li*.08;
   if(sex<.5){float bd=smoothstep(1.632,1.6,q.y)*smoothstep(1.51,1.54,q.y)*smoothstep(-.01,.025,q.x)*(1.-li);float am=j<.35?.2:j<.7?.38:.8;c=mix(c,vec3(.12,.09,.075),bd*am*(.72+.28*n3(q*700.)));}}
 }else if(M<1.5||M>4.5){c=K;if(M>4.5)c=mix(K.bgr,vec3(.75,.7,.62),.35);float pt=fract(H*29.3);if(M<1.5&&pt<.2)c=mix(c,vec3(.93),.75*step(.5,fract(q.y*22.)));else if(M<1.5&&pt<.34)c*=mix(.72,1.08,step(.5,fract(q.y*14.)))*mix(.8,1.05,step(.5,fract((q.z+q.x*.3)*14.)));else if(M<1.5&&sex>.5&&pt<.6){vec3 f=q*26.;c=mix(c,vec3(.93,.86,.8),step(.66,n3(f))*.7);}else if(M>4.5)c=mix(c,vec3(.85,.35,.3),step(.68,n3(q*30.))*.55);
  if(M<1.5&&sex<.5&&pt>=.34&&q.x>.03&&q.y<1.46){float bl=1.-smoothstep(.0008,.0022,abs(abs(q.z)-.014));c*=1.-.3*bl;float bt=1.-smoothstep(.0045,.0062,length(vec2(q.z,(fract(q.y/.085)-.5)*.085)));c=mix(c,vec3(.85,.84,.8),bt);}
  float wv=1.-smoothstep(.0012,.004,px);c*=1.-wv*.1*(sin(q.y*2600.)*sin((q.z+q.x)*2600.)*.5+.5);b=(vec3(n3(q*9.+3.),n3(q*9.+7.),n3(q*9.+11.))-.5)*.35+(vec3(n3(q*34.),n3(q*34.+5.),n3(q*34.+9.))-.5)*.14;st=.96;spec=.015;wrap=.12;
 }else if(M<2.5){bool jean=g<.5;c=jean?mix(vec3(.2,.27,.4),vec3(.3,.38,.52),j):g<.7?vec3(.13,.13,.15):g<.87?vec3(.58,.5,.38):vec3(.36,.37,.36);if(jean){c*=.86+.3*n3(q*vec3(18.,6.,18.));c=mix(c,c*1.5,.35*smoothstep(.03,.075,q.x)*smoothstep(.45,.6,q.y)*smoothstep(.95,.8,q.y));float wv=1.-smoothstep(.0012,.004,px);c*=1.-wv*.16*step(.5,fract((q.y+q.z+q.x)*420.));}
  c*=1.-.3*(1.-smoothstep(.0008,.0025,abs(q.x+.01)))*step(.07,abs(q.z));b=(vec3(n3(q*10.),n3(q*10.+7.),n3(q*10.+11.))-.5)*.4+(vec3(n3(q*40.),n3(q*40.+5.),n3(q*40.+9.))-.5)*.12;wrap=.08;spec=.015;
 }else if(M<3.5){bool sn=j<.55;c=sn?mix(vec3(.9),K,step(.8,y2)):vec3(.16,.1,.07);if(q.y<.022)c=sn?vec3(.86,.85,.82):vec3(.05);else if(sn&&q.x>.0&&q.x<.1&&abs(q.z)<.13)c*=.8+.2*step(.5,fract(q.x*60.));spec=.05;gl=30.;
 }else{vec3 hc=y2<.45?vec3(.1,.075,.06):y2<.72?vec3(.2,.13,.085):y2<.86?vec3(.36,.23,.13):sex>.5?vec3(.55,.4,.24):vec3(.55,.54,.52);float s1=n3(vec3(q.x*70.,q.y*7.,q.z*150.)),s2=n3(vec3(q.x*200.,q.y*14.,q.z*420.));c=hc*(.6+.5*s1+.35*s2);b=vec3(s1-.5,0.,s2-.5)*.7;spec=.09;gl=14.;}
 n=normalize(n+b*(1.-smoothstep(.004,.02,px)));float d=dot(n,sun),nl=max(d,0.),s=d>-wrap?shade(X+eye,normalize(N),max(d,.02)):1.,ao=AO*AO;vec3 di=vec3(max((d+wrap)/(1.+wrap),0.));if(M<.5)di=mix(vec3(nl),vec3(max((d+.42)/1.42,0.),max((d+.16)/1.16,0.),max((d+.08)/1.08,0.)),.85);
 vec3 l=mix(gnd,sky,n.y*.5+.5)*mix(.35,1.,ao)+sunC*di*s,col=c*c*st*l;float nv=max(dot(n,v),0.);col+=mix(gnd,sky,.6)*pow(1.-nv,4.)*(M<.5?.1:.07)*ao;col+=sunC*s*nl*spec*pow(max(dot(n,normalize(sun+v)),0.),gl)*(gl*.12+1.);
 col=mix(col,hor,1.-exp(-length(X)*fogK));o=vec4(tone(col),1);}`;
function hdPrograms(){
  P.hc=prog(CARV+HMAIN,HCF);
  P.hm=prog(MANV+HMAIN,HMF);
  P.qc=prog(CARV+`uniform mat4 lp;void main(){gl_Position=lp*vec4(place(),1);}`,`void main(){}`);P.qm=prog(MANV+`uniform mat4 lp;void main(){gl_Position=lp*vec4(place(),1);}`,`void main(){}`);gamePrograms();gameSh();
}
// model verisi farklar hâlinde saklanır; açılışta geri toplanır
function coz(m,u){const g=new Set();for(const k in m){const[o,n,i,c]=m[k];if(g.has(o))continue;g.add(o);const a=u.slice(o,o+n*16),v=new Int32Array(12);for(let e=0;e<n;e++){const t=o+e*16;for(let q=0;q<4;q++){const w=v[q]=v[q]+(a[q*2*n+e]|a[(q*2+1)*n+e]<<8)&65535;u[t+q*2]=w&255;u[t+q*2+1]=w>>8}for(let q=0;q<8;q++)u[t+8+q]=v[4+q]=v[4+q]+a[(8+q)*n+e]&255}const b=u.slice(i,i+c*2);let x=0;for(let e=0;e<c;e++){const z=b[e]|b[c+e]<<8;x=x+(z>>>1^-(z&1))&65535;u[i+e*2]=x&255;u[i+e*2+1]=x>>8}}}
const MODELS=()=>window.__models??=(async()=>{const g=async(u,k)=>{const r=await fetch('models/'+u+'?v=38c76b255e');if(!r.ok)throw Error(u);return r[k]()};const[j,b,...im]=await Promise.all([g(HAFIF?'models-l.json':'models.json','json'),g(HAFIF?'geo-l.json':'geo.json','json').then(async o=>{const s=atob(o.z),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const b=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();if(b.byteLength!==o.n)throw Error('model eksik');return b}),...CK.flatMap(k=>['_c','_m'].map(e=>pic('models/'+k+e+'.png?v=38c76b255e').then(b=>{if(!HAFIF)return b;const c=document.createElement('canvas');c.width=512;c.height=640;const x=c.getContext('2d',{colorSpace:'srgb'});x.imageSmoothingQuality='high';x.drawImage(b,0,0,512,640);b.close?.();return c})))]);coz(j.m,new Uint8Array(b));return{j,b,im}})();
async function loadModels(){let m;try{m=await MODELS()}catch(e){console.warn('Ayrıntılı modeller yüklenemedi, sade olanlar kullanılıyor',e);return}if(dead||gl.isContextLost())return;hdSetup(m)}
function hdSetup(m){hdPrograms();const u8=new Uint8Array(m.b);hs2={};
  for(const k in m.j.m){const[o,n,i,c]=m.j.m[k],v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,u8.subarray(o,o+n*16),gl.STATIC_DRAW);[[4,gl.SHORT,false,0],[4,gl.BYTE,true,8],[4,gl.UNSIGNED_BYTE,true,12]].forEach(([n,t,z,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,t,z,16,o)});
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,u8.subarray(i,i+c*2),gl.STATIC_DRAW);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const[i,n,o]of[[4,4,0],[5,4,16],[6,1,32]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,36,o);gl.vertexAttribDivisor(i,1)}const t=k.slice(0,-1);hs2[k]={v,b,n:0,c,t,car:CK.indexOf(t),wh:m.j.wx[t]?[m.j.wx[t][0],m.j.wx[t][1],m.j.r[t]]:null}}
  gl.bindVertexArray(null);const af=gl.getExtension('EXT_texture_filter_anisotropic');for(const k of[0,1]){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE5+k);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);const tw=HAFIF?512:1024,th=HAFIF?640:1280;gl.texStorage3D(gl.TEXTURE_2D_ARRAY,8,gl.RGBA8,tw,th,CK.length);CK.forEach((c,i)=>gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,tw,th,1,gl.RGBA,gl.UNSIGNED_BYTE,m.im[i*2+k]));gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(af)gl.texParameterf(gl.TEXTURE_2D_ARRAY,af.TEXTURE_MAX_ANISOTROPY_EXT,8)}gl.activeTexture(gl.TEXTURE0);HD=m;pKey='';ask()}
function drawHD(lk,lp){if(!HD||cam.d>330)return;for(const[pn,car]of[[lp?'qc':'hc',1],[lp?'qm':'hm',0]]){const{p,u}=P[pn];gl.useProgram(p);gl.uniform1f(u.time,simT);gl.uniform1f(u.lk,lk);if(lp)gl.uniformMatrix4fv(u.lp,false,lp);else{gl.uniformMatrix4fv(u.vp,false,view.vp);gl.uniformMatrix4fv(u['lps[0]'],false,lps);gl.uniform2fv(u.txl,txl);gl.uniform1i(u.sm,0);gl.uniform3fv(u.eye,eye);gl.uniform3fv(u.sun,L.dir);for(const c of['sunC','sky','gnd','hor','top'])u[c]&&gl.uniform3fv(u[c],L[c]);u.night&&gl.uniform1f(u.night,L.night);gl.uniform1f(u.fogK,sisN);if(u.cC){gl.uniform1i(u.cC,5);gl.uniform1i(u.cM,6)}}
    for(const k in hs2){const h=hs2[k];if(!h.n||(h.car>=0)!==!!car)continue;if(car){u.layer&&gl.uniform1f(u.layer,h.car);u.kar&&gl.uniform1f(u.kar,AY.yer?1:0);gl.uniform3fv(u.wh,h.wh)}else u.sex&&gl.uniform1f(u.sex,h.t[0]==='w'?1:0);gl.bindVertexArray(h.v);gl.drawElementsInstanced(gl.TRIANGLES,h.c,gl.UNSIGNED_SHORT,0,h.n)}}}
const upH=(k,a)=>{const s=hs2[k];s.n=a.length/9;gl.bindBuffer(gl.ARRAY_BUFFER,s.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.DYNAMIC_DRAW)};
function setup(){HD=null;NY=null;HY=null;
  const mSrc=[VM+`uniform mat4 vp;uniform float lk;uniform vec3 eye;out vec3 N,X;out vec4 C;out vec2 U;void main(){vec3 p=a;if(c.a>.02&&c.a<.06)p.y+=w.x*lk;gl_Position=vp*vec4(p,1);N=n;C=c;U=w;X=p-eye;}`,
`in vec3 N,X;in vec4 C;in vec2 U;out vec4 o;`+LIB+`
uniform float rel;
float hh(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}
vec2 gr(vec2 p){float a=ns(p);return vec2(ns(p+vec2(.15,0))-a,ns(p+vec2(0,.15))-a)/.15;}
// taş/karo örgüsü: xy eğim, z derz, w taş rengi
vec4 blk(vec2 p,vec2 sz,float j){vec2 q=p/sz;q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q),e=min(f,1.-f)*sz,s=vec2(f.x<.5?1.:-1.,f.y<.5?1.:-1.);
 vec2 g=(1.-smoothstep(vec2(j*.4),vec2(j*2.2),e))*s;return vec4(g,1.-smoothstep(j*.4,j,min(e.x,e.y)),hh(floor(q)+7.));}
uniform sampler2D sat;uniform vec2 satS;uniform highp sampler2DArray nmN,nmC;
// l: 0 asfalt, 1 tuğla, 2 kaldırım. Türevler metre uv'den; ikinci ölçek tekrarı gizler; 6 m'de tam, 60 m'de %12
void nmap(inout vec3 c,inout vec3 n,vec2 m,vec2 dx,vec2 dy,vec3 T,vec3 B,float l,float boy,float guc){
 vec2 u=m/boy,x=dx/boy,y=dy/boy,u2=u*.263+.37,x2=x*.263,y2=y*.263;
 float g=textureGrad(nmC,vec3(u,l),x,y).g,g2=textureGrad(nmC,vec3(u2,l),x2,y2).g;c*=mix(1.,mix(l<.5?.74:.9,1.,g*sqrt(mix(1.,g2*g2*1.25,.7))*(l<.5?1.34:1.12))*(l<.5?1.02:1.),rel);
 vec2 ince=textureGrad(nmN,vec3(u,l),x,y).xy*2.-1.,kaba=textureGrad(nmN,vec3(u2,l),x2,y2).xy*2.-1.;
 vec2 p=(ince+kaba*.05)*guc*mix(.12,1.,1.-smoothstep(6.,60.,length(X)))*rel;n=normalize(n+T*p.x+B*p.y);}
void relief(inout vec3 c,inout vec3 n,vec3 P,float mat){
 float px=max(length(dFdx(P)),length(dFdy(P)));
 vec3 Px=dFdx(P),Py=dFdy(P);
 float wq=C.a*255.;if(C.a>.4&&(abs(wq-255.)<.4||abs(wq-200.)<.4||abs(wq-128.)<.4)){vec3 T=normalize(vec3(-n.z,0,n.x));nmap(c,n,vec2(dot(P,T),U.y),vec2(dot(Px,T),Px.y),vec2(dot(Py,T),Py.y),T,vec3(0,1,0),1.,2.,1.1);return;}
 if(mat>.5&&mat<2.5){bool as=mat<1.5;nmap(c,n,P.xz,Px.xz,Py.xz,vec3(1,0,0),vec3(0,0,1),as?0.:2.,as?3.1:2.4,as?.42:.9);return;}
 if(C.a>.06&&C.a<.1){ // kiremit: oluklar ve bindirmeler
  float fl=length(n.xz);vec2 d=fl>.05?n.xz/fl:vec2(0,1),t=vec2(-d.y,d.x);float u=dot(P.xz,t)/.42,v=dot(P.xz,d)/max(n.y,.3)/.62,k=rel*(1.-smoothstep(.08,.24,px));if(k<=0.)return;
  float row=fract(v),w=cos(u*6.2832);n=normalize(n+k*(vec3(t.x,0,t.y)*w*.75+vec3(d.x,0,d.y)*(row>.86?1.1:-.12)));
  c*=mix(1.,(.72+.28*sin(u*6.2832)*.5+.2)*(.84+.3*hh(vec2(floor(u+.25),floor(v))))*(row>.9?.72:1.),k);
 }else if(C.a>.1&&C.a<.14||mat>1.5&&mat<2.5||mat>4.5){
  bool gd=C.a<.06;vec3 T=vec3(-n.z,0,n.x);bool up=n.y>.6;vec2 p=up?P.xz:vec2(dot(P,T),P.y);vec2 sz=gd?(mat>4.?vec2(.42,.28):vec2(.7,.7)):vec2(1.15,.55);
  float k=rel*(1.-smoothstep(sz.y*.16,sz.y*.5,px));if(k<=0.)return;vec4 b=blk(p,sz,gd?.018:.035);vec2 g=-b.xy*(gd?.45:.8)+gr(p*(gd?9.:5.))*(gd?.05:.16);
  n=normalize(n+k*(up?vec3(g.x,0,g.y):T*g.x+vec3(0,g.y,0)));c*=mix(1.,(.84+.28*b.w)*(1.-.42*b.z),k);
 }else if(mat>.5||C.a>.4){
  bool wl=C.a>.4;vec3 T=vec3(-n.z,0,n.x);vec2 p=wl?vec2(dot(P,T),P.y):P.xz;float f1=wl?7.:mat<1.5?14.:mat<3.5?5.:2.6,am=wl?.07:mat<1.5?.1:mat<3.5?.3:.24;
  float k=rel*(1.-smoothstep(.25/f1,.8/f1,px)),k2=rel*(1.-smoothstep(1.,4.,px));vec2 g=k>0.?gr(p*f1)*am*k:vec2(0);if(!wl&&mat>2.5)g+=gr(p*.7)*.22*k2;
  n=normalize(n+(wl?T*g.x+vec3(0,g.y,0):vec3(g.x,0,g.y)));
  if(k2>0.){float l=ns(p*(wl?.5:.35))*.6+ns(p*1.7+9.)*.4;c*=mix(1.,.88+.24*l,k2*(wl?.55:mat<1.5?.7:1.));}
  if(k>0.&&!wl)c*=mix(1.,.86+.28*ns(p*f1*1.6),k);
 }}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float rc(vec2 f,vec2 lo,vec2 hi,vec2 w){vec2 e=smoothstep(lo-w,lo+w,f)*(1.-smoothstep(hi-w,hi+w,f));return e.x*e.y;}
void main(){vec3 c=C.rgb,n=normalize(N);float g=0.;if(C.a>.02&&C.a<.06&&(abs(U.y-3.)<.1||abs(U.y-4.)<.1))c=texture(sat,(X.xz+eye.xz)/satS+.5).rgb;vec3 Pw=X+eye;float ds=length(X);bool zm=C.a>.02&&C.a<.06;if(rel>0.)relief(c,n,Pw,zm?U.y:0.);else if(zm){float l=U.y>.5&&U.y<1.5?0.:2.;c*=mix(1.,texture(nmC,vec3(Pw.xz/(l<1.?3.1:2.4),l)).g*1.28,U.y<2.5||U.y>4.5?.85:.4);}
 if(zm&&ds<260.){float q=ns(Pw.xz*.11)*.6+ns(Pw.xz*.43+5.)*.4;c*=mix(1.,.8+.4*q,1.-smoothstep(120.,260.,ds));
  if(U.y>2.5&&U.y<4.5){float gk=1.-smoothstep(25.,90.,ds);c*=.84;if(gk>0.){float t1=texture(nmC,vec3(Pw.xz/1.7,0.)).g,t2=ns(Pw.xz*1.3);c*=mix(1.,(.55+.75*t1)*(.84+.32*t2),gk);}}}
 if(C.a>.06&&C.a<.1)c*=.8+.4*ns(Pw.xz*.6)+.12*(ns(Pw.xz*3.)-.5);
 if(C.a>.4&&U.y>-.5){bool big=C.a<.6,shop=C.a>.7&&C.a<.9&&U.y<4.05;vec2 p=vec2(U.x/2.6,U.y/4.05),f=fract(p),b=floor(p),w=fwidth(p)*.7;float aa=1.-smoothstep(.3,.8,max(w.x,w.y));
  float r=hs(b),col=hs(vec2(b.x,3.));vec3 Vv=normalize(X);float fre=pow(1.-abs(dot(Vv,normalize(N))),3.);vec3 gl=mix(vec3(.15,.2,.225),sqrt(hor)*.8,.12+.2*f.y+.55*fre);
  float dk=1.-smoothstep(90.,200.,ds);c*=mix(.68,1.,smoothstep(0.,1.6,U.y+.8*(ns(vec2(U.x*1.3,1.))-.5)));if(dk>0.){float bu=ns(vec2(U.x*.33,U.y*.42)+3.),ak=ns(vec2(U.x*1.9+2.*ns(vec2(U.x*.4,U.y*.3)),U.y*.22))*ns(vec2(U.x*.27+5.,U.y*.1));c*=mix(1.,(.86+.24*bu)*(1.-.26*smoothstep(.38,.75,ak)),dk);c=mix(c,c*vec3(1.05,.98,.88),dk*.5*smoothstep(.5,.9,bu));}float bn=hs(vec2(floor(U.x/41.6),2.));
  vec3 N0=normalize(N),Tn=vec3(-N0.z,0,N0.x),Vw=normalize(X);float dn=shop?.45:.26;vec2 fs=vec2(2.6,4.05);
  vec2 sh2=clamp(vec2(dot(Vw,Tn),Vw.y)/max(-dot(Vw,N0),.18)*dn,-.9,.9)/fs*rel,sl=clamp(vec2(dot(sun,Tn),sun.y)/max(dot(sun,N0),.12)*dn,-1.6,1.6)/fs*rel,f2=f+sh2;vec3 wc=c;
  if(big){float m=rc(vec2(fract(U.x/5.2),f.y),vec2(.12,.55),vec2(.88,.8),w)*aa;c=mix(c,gl,m*.8);g=m*step(.6,r)*night;c*=1.-.1*aa*step(.5,fract(U.x*1.2));}
  else if(shop){float fr=rc(f,vec2(.03,.04),vec2(.97,.72),w),m0=rc(f,vec2(.08,.1),vec2(.92,.68),w)*aa,m=m0*rc(f2,vec2(.08,.1),vec2(.92,.68),w);c=mix(c,vec3(.25,.27,.28),fr*aa);c=mix(c,vec3(.33,.32,.3)*(f2.y<.1?1.3:.75),m0-m);vec3 goods=mix(vec3(.55,.36,.25),vec3(.75,.7,.5),hs(floor(U*vec2(2.2,1.6))));c=mix(c,mix(gl,goods,.35*step(f2.y,.42))*mix(.62,1.,rc(f2+sl,vec2(.08,.1),vec2(.92,.68),w)),m);g=m*night*(lw>.8?step(.7,r):.9);}
  else{c*=1.-.14*aa*(1.-smoothstep(.03,.03+w.y*2.,f.y))*step(1.,p.y);
   bool door=b.y<.5&&hs(vec2(b.x,9.))<.2;vec2 lo=door?vec2(.26,.0):col<.4?vec2(.22,.3):vec2(.3,.3),hi=door?vec2(.74,.7):col<.4?vec2(.78,.76):vec2(.7,.8);
   float fr=rc(f,lo-vec2(.028,.016),hi+vec2(.028,.016),w)*aa,m0=rc(f,lo,hi,w)*aa,m=m0*rc(f2,lo,hi,w);c=mix(c,vec3(.8,.78,.73),fr);c=mix(c,wc*(f2.y<lo.y?1.08:f2.y>hi.y?.5:.68),m0-m);float sd=mix(.6,1.,rc(f2+sl,lo,hi,w));
   if(door){vec2 dq=fract((f2-lo)/(hi-lo)*vec2(2.,3.));float pn=rc(dq,vec2(.14),vec2(.86),w*3.);c=mix(c,vec3(.36,.2,.12)*mix(.72,1.08,pn)*sd,m);}
   else{float ml=1.-aa*(1.-smoothstep(.012,.012+w.x*1.5,abs(f2.x-.5)));vec3 cur=mix(gl,vec3(.86,.82,.74),step(.72,r)*.6*step(.5,f.y/.8));c=mix(c,mix(bn<.5?vec3(.82):vec3(.34,.24,.17),cur,ml)*sd,m);
    float sh=col>.72?1.:0.;c=mix(c,(bn<.3?vec3(.25,.35,.34):bn<.6?vec3(.36,.25,.17):bn<.8?vec3(.3,.34,.26):vec3(.62,.6,.55))*(1.-.35*rel*aa*step(.55,fract(f.y*34.))*(1.-smoothstep(.01,.03,w.y))),sh*aa*(rc(f,vec2(lo.x-.2,lo.y),vec2(lo.x-.05,hi.y),w)+rc(f,vec2(hi.x+.05,lo.y),vec2(hi.x+.2,hi.y),w)));
    g=m*step(lw,hs(b+17.))*night;
    if(hs(b+31.)<.2&&aa>.1){vec2 ka=(f-vec2(.84,.3))*fs;if(col>.72)ka.x+=.35;float kl=(1.-step(.42,abs(ka.x)))*(1.-step(.3,abs(ka.y)));vec3 kc=vec3(.74,.74,.71)*(.86+.14*step(.0,ka.y));float rr=length(ka-vec2(-.1,0));kc=mix(kc,vec3(.2,.21,.22)*(1.+.5*step(.5,fract(rr*22.))),1.-step(.23,rr));c=mix(c,kc,kl*aa);c*=1.-.35*aa*(1.-step(.42,abs(ka.x-.05)))*step(ka.y,-.3)*step(-.42,ka.y);}}}
 }
 c=lit(c,n,length(X));c+=g*vec3(1.5,.85,.32);o=vec4(tone(c),1);}`];
  P={m:prog(...mSrc),
  t:prog(VT+`uniform mat4 vp;uniform vec3 eye;out vec3 N,X,C;void main(){vec3 p=o+a*s.xyx;gl_Position=vp*vec4(p,1);N=normalize(n/s.xyx);X=p-eye;float r=fract(sin(dot(o.xz,vec2(12.9,78.2)))*437.5);vec3 k=s.z<.5?vec3(.43,.48,.33):s.z<1.5?mix(vec3(.33,.43,.2),vec3(.43,.48,.23),fract(r*5.)):vec3(.25,.35,.21);C=k*(.85+.3*r)*(.62+.42*a.y);if(s.z>2.5&&a.y>.5)C=r<.3?vec3(.85,.25,.3):r<.55?vec3(.95,.75,.25):r<.8?vec3(.9,.55,.75):vec3(.96,.94,.9);if(a.y<.36&&length(a.xz)<.3)C=vec3(.42,.33,.25);}`,
`in vec3 N,X,C;out vec4 o;`+LIB+`void main(){vec3 w=(X+eye)*1.7;float q=kn(w.xz+w.y*1.3)*.6+kn(w.zx*2.3-w.y*2.9)*.4;vec3 n=normalize(normalize(N)+(vec3(kn(w.xy*1.9),q,kn(w.zy*1.9))-.5)*.9);o=vec4(tone(lit(C*(.5+1.*q),n,length(X))),1);}`),
  d:prog(VM+`uniform mat4 lp;uniform float lk;void main(){vec3 p=a;if(c.a>.02&&c.a<.06)p.y+=w.x*lk;gl_Position=lp*vec4(p,1);}`,`void main(){}`),
  dr:prog(VM+`uniform mat4 lp;out vec2 U;void main(){U=w;gl_Position=lp*vec4(a,1);}`,`in vec2 U;void main(){if(U.y>.09&&U.y<.96&&fract(U.x*8.)>.24)discard;}`),
  e:prog(VT+`uniform mat4 lp;void main(){gl_Position=lp*vec4(o+a*s.xyx,1);}`,`void main(){}`),
  r:null,p:prog(VP+`uniform mat4 vp;uniform vec3 eye;out vec3 N,X;out vec4 C;void main(){vec3 p=place();gl_Position=vp*vec4(p,1);X=p-eye;N=vec3(nn.x*cos(i.w)-nn.z*sin(i.w),nn.y,nn.x*sin(i.w)+nn.z*cos(i.w));vec3 bc=c.a>.9?k.rgb:c.rgb;if(k.w>0.){float h=fract(sin(dot(i.xz,vec2(12.9,78.2)))*437.5),g=fract(h*17.3);if(c.a>.25&&c.a<.35)bc=h<.3?vec3(.16,.2,.3):h<.55?vec3(.13,.13,.14):h<.8?vec3(.52,.45,.34):vec3(.4,.43,.45);else if(c.a>.35&&c.a<.45)bc=mix(vec3(.93,.73,.6),vec3(.62,.42,.3),g);else if(c.a>.45&&c.a<.6)bc=g<.55?vec3(.1,.08,.07):g<.8?vec3(.28,.17,.1):vec3(.62,.6,.57);}C=vec4(bc,c.a<.9&&c.a>.1&&k.w<0.?c.a:0.);}`,
`in vec3 N,X;in vec4 C;out vec4 o;`+LIB+`void main(){vec3 c=lit(C.rgb,normalize(N),length(X));if(C.a>.1)c+=C.rgb*C.rgb*2.6*night;o=vec4(tone(c),1);}`),
  q:prog(VP+`uniform mat4 lp;void main(){gl_Position=lp*vec4(place(),1);}`,`void main(){}`),
  g:prog(`layout(location=4)in vec4 i;layout(location=5)in vec4 k;layout(location=6)in float s;float eg(float s){return s<10.?0.:floor(s/10.)/100.-.4;}float ol(float s){return s<10.?s:s-floor(s/10.)*10.;}
uniform mat4 vp;uniform float lk;out vec2 u;out float f;void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec2 d=vec2(cos(i.w),sin(i.w));f=k.r<.31&&k.w<0.?1.:.7;bool lamp=f>.9;vec2 q=lamp?u*9.+vec2(1.6,0):vec2(u.x*6.+7.,u.y*2.4);gl_Position=vp*vec4(i.x+q.x*d.x-q.y*d.y,i.y+1.12*lk+q.x*eg(s),i.z+q.x*d.y+q.y*d.x,1);}`,
`in vec2 u;in float f;out vec4 o;uniform float night;void main(){float a=max(0.,1.-length(u));o=vec4(vec3(1.,.72,.36)*a*a*f*.6*night,1);}`),
  k:prog(`layout(location=4)in vec4 i;layout(location=5)in vec4 k;layout(location=6)in float s;float eg(float s){return s<10.?0.:floor(s/10.)/100.-.4;}float ol(float s){return s<10.?s:s-floor(s/10.)*10.;}
uniform mat4 vp;uniform vec2 sz;uniform float lk,time;out vec2 u;void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec2 q=u*sz,d=vec2(cos(i.w),sin(i.w));if(k.w>0.){float f=fract((time*1.25/k.w+fract(i.x*.37+i.z*.71)*2.)*.5);q.x+=(abs(f*2.-1.)-.5)*k.w;}gl_Position=vp*vec4(i.x+q.x*d.x-q.y*d.y,i.y+1.12*lk+q.x*eg(s),i.z+q.x*d.y+q.y*d.x,1);}`,
`in vec2 u;out vec4 o;uniform float guc;void main(){vec2 v=u*u;float a=(1.-smoothstep(.35,1.,length(v)))*guc;o=vec4(vec3(1.-a),1);}`),
  s:prog(`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec2 t;uniform mat4 vp;uniform vec3 eye;out vec3 N,X;out vec2 u;void main(){gl_Position=vp*vec4(a,1);N=n;u=t;X=a-eye;}`,
`in vec3 N,X;in vec2 u;out vec4 o;uniform sampler2D tx;`+LIB+`void main(){vec3 t=texture(tx,u).rgb;vec3 c=lit(t,normalize(N),length(X));o=vec4(tone(c+t*t*.9*night),1);}`),
  l:prog(`layout(location=0)in vec3 a;uniform mat4 vp;void main(){gl_Position=vp*vec4(a,1);}`,`uniform vec4 col;out vec4 o;void main(){o=col;}`),
  b:prog(`out vec2 u;void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(u*2.-1.,1,1);}`,`in vec2 u;out vec4 o;uniform vec3 top,hor,sun,sunC,sky,vx,vy,vz,kf;uniform float time,bl;float hq(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}float nq(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hq(i),hq(i+vec2(1,0)),f.x),mix(hq(i+vec2(0,1)),hq(i+1.),f.x),f.y);}
float fb(vec2 p){p+=40.;float s=0.,a=.5;for(int i=0;i<${HAFIF?3:5};i++){s+=a*nq(p);p=p*2.03+17.;a*=.5;}return s*${HAFIF?'1.14':'1.03'};}
void main(){vec3 d=normalize(vx*(u.x*2.-1.)*kf.x+vy*(u.y*2.-1.-kf.z)*kf.y-vz);vec3 c=mix(hor,top,pow(clamp(d.y*1.5,0.,1.),.62));float sd=max(dot(d,sun),0.);
 c+=sunC*(pow(sd,8.)*.06+pow(sd,90.)*.22+smoothstep(.9994,.9998,sd)*3.);
 if(d.y>.015){vec2 p=d.xz/(d.y+.13);float t1=time*.004,a=fb(p*.75+t1),e=fb(p*.75+t1-sun.xz*.16),k=smoothstep(.5-.16*bl,.78-.1*bl,a)*smoothstep(.015,.16,d.y);float li=clamp(.62+(a-e)*2.6,.25,1.15);vec3 cl=mix(hor*.95+sky*.12,sunC*.62+sky*.55+.02,li)*(1.-.35*bl);c=mix(c,cl,k*.88);
  float ci=fb(vec2(p.x*.5+p.y*.2,p.y*2.2)*.9+7.);c=mix(c,cl,smoothstep(.52,.95,ci)*.28*(1.-bl)*smoothstep(.1,.4,d.y));}
 c=c*.66;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);o=vec4(sqrt(clamp(c,0.,1.)),1);}`)};
  const MF=mSrc;P.r=prog(MF[0],MF[1].replace('void main(){vec3 c=C.rgb','void main(){float rw=fwidth(U.x)*8.;if(U.y>.09&&U.y<.96&&rw<.5&&fract(U.x*8.)>.2+rw*.25)discard;vec3 c=mix(C.rgb,vec3(.74,.72,.68),.65*smoothstep(.4,.6,rw))'));
  const mesh=m=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,m.b.subarray(0,m.n*28),gl.STATIC_DRAW);
    [[3,gl.FLOAT,false,0],[3,gl.BYTE,true,12],[4,gl.UNSIGNED_BYTE,true,16],[2,gl.FLOAT,false,20]].forEach(([n,t,z,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,t,z,28,o)});return v};
  vaoR=mesh(RL);vaoG=mesh(G);vaoM=mesh(M);
  // ağaç: 6 kenarlı taç
  const T=[],ring=[[.08,0],[.07,.3],[.82,.42],[1,.62],[.62,.88],[0,1]];for(let k=1;k<6;k++)for(let i=0;i<6;i++){const q=(j,t)=>{const[r,h]=ring[j],b=t*PI/3+j*.4;const x=cos(b)*r,z=sin(b)*r,y=(h-.5)*2,l=hypot(x,y,z)||1;T.push(j<2?r*cos(t*PI/3):x,h,j<2?r*sin(t*PI/3):z,x/l,y/l,z/l)};q(k-1,i);q(k,i);q(k,i+1);q(k-1,i);q(k,i+1);q(k-1,i+1)}
  const T2=[],r2=[[0,.18],[1,.58],[0,1]];for(let k=1;k<3;k++)for(let i=0;i<4;i++){const q=(j,t)=>{const[r,h]=r2[j],b=t*PI/2,x=cos(b)*r,z=sin(b)*r,y=(h-.5)*2,l=hypot(x,y,z)||1;T2.push(x,h,z,x/l,y/l,z/l)};q(k-1,i);q(k,i);q(k,i+1);q(k-1,i);q(k,i+1);q(k-1,i+1)}
  LT=[T,T2].map(t=>{const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(t),gl.STATIC_DRAW);for(const i of[0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}
    gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const i of[4,5]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,(i-4)*12);gl.vertexAttribDivisor(i,1)}return{v,b,m:t.length/6,n:0,a:new Float32Array(trees.length*6)}});
  yaprakKur();TI=trees.map(([x,z,r,h,k=1])=>[x,ground(x,z),z,r,h,k]);tKey='';
  models();for(const k in PM){const v=mesh(PM[k]),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const[i,n,o]of[[4,4,0],[5,4,16],[6,1,32]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,36,o);gl.vertexAttribDivisor(i,1)}sets[k]={v,b,n:0,m:PM[k].n}}
for(const[k,m]of[['run','car'],['glow','car'],...TY.map(t=>[t+'D',t])]){const v=mesh(PM[m]),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const[i,n,o]of[[4,4,0],[5,4,16],[6,1,32]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,36,o);gl.vertexAttribDivisor(i,1)}sets[k]={v,b,n:0,m:PM[m].n}}
  // normal haritaları (3 katmanlı dizi): mipmap ve anizotropi açık
  NMD??=NormalMap.haritalar();const af=gl.getExtension('EXT_texture_filter_anisotropic');nmT=[NMD.normal,NMD.renk].map((L,k)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE2+k);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,10,gl.RGBA8,512,512,3);
    L.forEach((d,i)=>gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,512,512,1,gl.RGBA,gl.UNSIGNED_BYTE,d));gl.generateMipmap(gl.TEXTURE_2D_ARRAY);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(af)gl.texParameterf(gl.TEXTURE_2D_ARRAY,af.TEXTURE_MAX_ANISOTROPY_EXT,min(16,gl.getParameter(af.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));return t});gl.activeTexture(gl.TEXTURE0);
  {const t=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,SAT);gl.generateMipmap(gl.TEXTURE_2D);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);if(af)gl.texParameterf(gl.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,8);gl.activeTexture(gl.TEXTURE0)}
  // tabelalar: haritadaki gerçek adlar, düz yazı
  {const c=document.createElement('canvas');c.width=c.height=2048;const g=c.getContext('2d'),BG=['#a62b24','#17606b','#1f2f36','#2c6141','#24406b','#f3efe4','#8a4b1f'];g.textAlign='center';g.textBaseline='middle';const V=[];
   signs.forEach((o,i)=>{const x=(i%4)*512,y=(i>>2)*64,b=BG[floor(rnd(i+.4)*7)];g.fillStyle=b;g.fillRect(x,y,512,64);g.fillStyle=b==='#f3efe4'?'#8c231d':'#fff';g.font='600 44px Figtree,system-ui,sans-serif';g.fillText(o.n,x+256,y+34,480);
     const u0=(x+2)/2048,u1=(x+510)/2048,v0=(y+2)/2048,v1=(y+62)/2048,A=[o.x-o.dx*o.w/2,o.z-o.dz*o.w/2],B=[o.x+o.dx*o.w/2,o.z+o.dz*o.w/2],q=(p,h,u,v)=>V.push(p[0],o.y+h,p[1],o.dz,0,-o.dx,u,v);
     const l=u1,r=u0;q(A,0,l,v1);q(A,o.h,l,v0);q(B,o.h,r,v0);q(A,0,l,v1);q(B,o.h,r,v0);q(B,0,r,v1)});
   vaoSg=gl.createVertexArray();gl.bindVertexArray(vaoSg);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);[[3,0],[3,12],[2,24]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,o)});nSg=V.length/8;
   sgT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,sgT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
  pKey='';
  const line=d=>{const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);return[v,b]};
  const L=[];for(const p of wires)for(let i=1;i<p.length;i++)for(const t of[20,25,30])for(let k=0;k<8;k++)for(const j of[k,k+1]){const f=j/8;L.push(mix(p[i-1][0],p[i][0],f),t-28*f*(1-f)+mix(ground(...p[i-1]),ground(...p[i]),f),mix(p[i-1][1],p[i][1],f))}
  nL=L.length/3;[vaoL]=line(L);[vaoS,bufS]=line([]);
  smT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,smT);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.DEPTH_COMPONENT24,SM,SM,2);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE]])gl.texParameteri(gl.TEXTURE_2D_ARRAY,k,v);
  smF=[0,1].map(l=>{const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,smT,0,l);gl.drawBuffers([gl.NONE]);return f});
  chM=chunks(M);chG=chunks(G);chR=chunks(RL);for(const m of[M,G,RL])m.buf=m.b=m.f=m.s=null;
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);shKey='';
}
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[i*4+j]+=b[i*4+k]*a[k*4+j];return o};
const nrm=a=>{const l=hypot(...a)||1;return a.map(v=>v/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function look(e,z,up){const x=nrm(cross(up,z)),y=cross(z,x);return{x,y,z,m:new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])}}

/* ---------- kamera, güneş ---------- */
const cam={...RG.cam},FOV=.8;let hour=16.9,shKey='',view,eye,dirty=true,size=[1,1],L;
const limit=()=>{if(game)return;cam.x=clamp(cam.x,-W,W);cam.z=clamp(cam.z,-H,H);cam.d=clamp(cam.d,4,12000);cam.pit=clamp(cam.pit,.07,1.54)};
const KEYS=[[-.3,[.012,.02,.05],[.03,.045,.09],[.1,.13,.22],[.05,.05,.08],[0,0,0],1],[-.08,[.05,.08,.2],[.42,.25,.25],[.2,.22,.34],[.1,.09,.12],[0,0,0],1],[.05,[.16,.27,.5],[.95,.55,.32],[.36,.36,.46],[.2,.17,.16],[1.15,.5,.2],.45],[.25,[.2,.42,.66],[.72,.76,.74],[.46,.53,.62],[.28,.25,.2],[1.5,1.15,.75],0],[.7,[.15,.4,.7],[.55,.74,.82],[.5,.58,.66],[.3,.28,.23],[1.55,1.42,1.2],0]];
const HQ=()=>cam.d<330?hour:Math.round(hour/.03)*.03;
function light(){const dec=.21,lat=.662,a=(HQ()-13.2)*PI/12,se=sin(lat)*sin(dec)+cos(lat)*cos(dec)*cos(a);
  const e=-cos(dec)*sin(a),n=cos(lat)*sin(dec)-sin(lat)*cos(dec)*cos(a);let i=1;while(i<4&&se>KEYS[i][0])i++;const A=KEYS[i-1],B=KEYS[i],t=clamp((se-A[0])/(B[0]-A[0]),0,1),m=k=>A[k].map((v,j)=>mix(v,B[k][j],t));
  const moon=se<-.02;return{top:m(1),hor:m(2),sky:m(3),gnd:m(4),sunC:moon?[.1,.14,.24].map(v=>v*clamp((-.02-se)/.1,0,1)):m(5).map(v=>v*clamp((se+.02)/.09,0,1)),night:mix(A[6],B[6],t),dir:moon?nrm([-.5,.75,.4]):nrm([e,max(se,.07),-n])}}
function camera(){if(game)return gameCam();const w=cv.clientWidth,h=cv.clientHeight,asp=w/h,f=1/Math.tan(FOV/2/ (asp<.8?.8:1));
  const ty=ground(cam.x,cam.z)+1.15*clamp((22-cam.d)/16,0,1),z=[sin(cam.yaw)*cos(cam.pit),sin(cam.pit),cos(cam.yaw)*cos(cam.pit)];let D=cam.d;
  if(D<140&&!(film&&cam.pit>.3)&&!inB(cam.x,cam.z))for(let t=1.5;t<cam.d+1;t+=1){const x=cam.x+z[0]*t,q=cam.z+z[2]*t,y=ty+z[1]*t;if((gB.get(ck(x,q))||[]).some(o=>o.top>y&&o.t!=='roof'&&o.t!=='theatre'&&inPoly(o.q,x,q))){D=max(1.5,t-1.6);break}}
  eye=[cam.x+z[0]*D,ty+z[1]*D+(D<cam.d?1.6:0),cam.z+z[2]*D];
  const g=ground(eye[0],eye[2])+clamp(cam.d*.12,1.1,3);if(eye[1]<g)eye[1]=g;
  const v=look(eye,z,[0,1,0]),n=max(cam.d<25?.2:.6,(eye[1]-[0,.15,.3,.5,.7,1,1.4].reduce((m,t)=>max(m,ground(mix(eye[0],cam.x,t),mix(eye[2],cam.z,t))),-99)-75)*.4),fr=cam.d+9000,off=.12; // panel için merkez yukarıda
  const p=new Float32Array([f/asp,0,0,0,0,f,0,0,0,-off,(fr+n)/(n-fr),-1,0,0,2*fr*n/(n-fr),0]);
  view={vp:mul(p,v.m),v,f,asp,off,w,h}}
function ray(px,py){const nx=(px/view.w*2-1)*view.asp/view.f,ny=(1-py/view.h*2-view.off)/view.f,{x,y,z}=view.v;return nrm([0,1,2].map(i=>x[i]*nx+y[i]*ny-z[i]))}
function hitGround(r){let t=0,p=0;const h=t=>eye[1]+r[1]*t-ground(eye[0]+r[0]*t,eye[2]+r[2]*t),lim=cam.d*4+3000;
  while(t<lim){const d=h(t);if(d<=0){for(let i=0;i<14;i++){const m=(p+t)/2;h(m)>0?p=m:t=m}return[eye[0]+r[0]*t,eye[2]+r[2]*t,t]}if(r[1]>0&&eye[1]+r[1]*t>530)return null;p=t;t+=max(.4,d*.7)}return null}

function kademe(n){sev=n;Q=SEV[n];cap=Q.cap;relOn=Q.rel;tKey=pKey=shKey='';if(KAL==='oto')yazK('ec-sev',n)}
let rahat=0;
function hizla(raw){if(!game||game.mode==='baslik'&&simT<4||raw>1500||document.hidden){olc=olcN=0;return}olc+=raw;olcN++;if(olc<1500||olcN<4)return;const o=olc/olcN;olc=olcN=0;
  if(o>34&&sev>SMIN){tavan=max(SMIN,sev-1);rahat=0;kademe(max(SMIN,sev-(o>70?2:1)))}else if(o<21&&sev<tavan){if(++rahat>=4){rahat=0;kademe(sev+1)}}else rahat=0}
function draw(){
  if(dead)return;  dirty=false;const now=performance.now(),dt=min(game?.12:.05,(now-last)/1000||0),raw=now-last;last=now;
  if(film)runFilm(min(.1,raw/1000||0));
  if(play){simT+=dt;if(game){if(!game.panel&&game.mode==='oyna')hour=(hour+min(1,raw/1000)/60)%24;gameStep(dt)}else{hour=(hour+dt*speed*(hour>21.5||hour<5?.4:.2))%24;clock()}for(const v of mov)drive(v,dt);if(rail)runTrain(dt);
    hizla(raw)}
  const dpr=min(devicePixelRatio||1,cap),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  limit();nyHaz();hayatHaz();camera();{const f=Q.sis||.16/(cam.d+900);sisN=sisN<0?f:sisN+(f-sisN)*.06}L=light();nyLight(L);yagIsik(L);const lk=clamp(cam.d/1500,.22,1),near=cam.d<2300,rich=cam.d<900;fill(near);sortTrees()
  // gölge
  const casc=(l,rad,x,z,cast)=>{ // merkez, gölge pikseline yuvarlanır: kamera kayınca kenarlar titremez
    const s=look([0,0,0],L.dir,[0,1,0]),y=ground(x,z),t=2*rad/SM,q=v=>Math.round(dot(v,[x,y,z])/t)*t,D=(rad+(l?700:600))*1.6;s.m[12]=-q(s.x);s.m[13]=-q(s.y);s.m[14]=-dot(s.z,[x,y,z]);
    const lp=mul(new Float32Array([1/rad,0,0,0,0,1/rad,0,0,0,0,-1/D,0,0,0,0,1]),s.m);lps.set(lp,l*16);txl[l]=t;
    gl.bindFramebuffer(gl.FRAMEBUFFER,smF[l]);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);
    gl.useProgram(P.d.p);gl.uniformMatrix4fv(P.d.u.lp,false,lp);gl.uniform1f(P.d.u.lk,lk);gl.bindVertexArray(vaoM);drawChunks(chM,lp,1);nyMesh();pzMesh();gl.bindVertexArray(vaoG);drawChunks(chG,lp,1);
    if(!l&&!HAFIF&&cam.d<250){gl.useProgram(P.dr.p);gl.uniformMatrix4fv(P.dr.u.lp,false,lp);gl.bindVertexArray(vaoR);drawChunks(chR,lp,1)}
    gl.useProgram(P.e.p);gl.uniformMatrix4fv(P.e.u.lp,false,lp);forest();gl.useProgram(P.ys.p);gl.uniformMatrix4fv(P.ys.u.lp,false,lp);yaprakCiz('ys');if(cast)props('q',lk,cast,lp);if(!l){drawHD(lk,lp);drawGame(lp)}gl.disable(gl.POLYGON_OFFSET_FILL)};
  const rad=2**(Math.ceil(Math.log2(clamp(cam.d*1.15,150,3300))*2)/2),st=rad*.12,cx=Math.round(cam.x/st)*st,cz=Math.round(cam.z/st)*st,key=[rad,cx,cz,Math.round(hour/(cam.d<330?.08:.03)),lk].join();
  if(key!==shKey){shKey=key;casc(1,rad,cx,cz,rich?['car','lamp','bench',...PTY]:null)}
  if(cam.d<330){if(tick++%Q.yar===0||!txl[0]){const r=2**(Math.ceil(Math.log2(clamp(cam.d*.85,12,420))*2)/2),t=clamp(1-cam.pit/.6,0,1),f=r*.8;
    casc(0,r,mix(cam.x,eye[0]-sin(cam.yaw)*f,t),mix(cam.z,eye[2]-cos(cam.yaw)*f,t),['car','lamp','bench','run','wag','lok',...PTY,'man','woman','folk'])}}else txl[0]=0;
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);

  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,smT);
  for(const k of['m','r','t','y','p','s']){if(k==='r'&&cam.d>420)continue;const{p,u}=P[k];gl.useProgram(p);u.rel&&gl.uniform1f(u.rel,relOn&&cam.d<700?clamp((700-cam.d)/250,0,1):0);if(u.sat){gl.uniform1i(u.sat,4);gl.uniform2f(u.satS,2*W,2*H)}if(u.nmN){gl.uniform1i(u.nmN,2);gl.uniform1i(u.nmC,3)}u.lk&&gl.uniform1f(u.lk,lk);u.lw&&gl.uniform1f(u.lw,hour<5.5?.93:hour>23?.8:hour>22?.66:.45);u.kar&&gl.uniform1f(u.kar,AY.yer&&k!=='p'?1-.7*YG.i:0);u.isl&&(gl.uniform1f(u.isl,k==='p'?0:YG.i),gl.uniform1f(u.zmn,simT%100));u.HA&&(gl.uniform4f(u.HA,HL[0],HL[1],HL[2],HL[3]),gl.uniform4f(u.HB,HL[4],HL[5],HL[6],0));gl.uniformMatrix4fv(u.vp,false,view.vp);gl.uniformMatrix4fv(u['lps[0]'],false,lps);gl.uniform2fv(u.txl,txl);gl.uniform1i(u.sm,0);gl.uniform3fv(u.eye,eye);gl.uniform3fv(u.sun,L.dir);for(const c of['sunC','sky','gnd','hor'])gl.uniform3fv(u[c],L[c]);u.night&&gl.uniform1f(u.night,L.night);gl.uniform1f(u.fogK,sisN);
    if(k==='m'){gl.bindVertexArray(vaoM);drawChunks(chM,view.vp,0,Q.bina);gl.bindVertexArray(vaoG);drawChunks(chG,view.vp,0,Q.yer);pzMesh(u);nyMesh(u)}else if(k==='r'){gl.bindVertexArray(vaoR);drawChunks(chR,view.vp,0,HAFIF?130:420)}else if(k==='p')props('p',lk,near?['car','lamp','folk','run','wag','lok','bench',...TY.map(t=>t+'D'),'man','woman']:['wag','lok']);else if(k==='s'){if(!near)continue;gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,sgT);gl.uniform1i(u.tx,1);gl.activeTexture(gl.TEXTURE0);gl.bindVertexArray(vaoSg);gl.drawArrays(gl.TRIANGLES,0,nSg)}else if(k==='y')yaprakCiz('y');else{forest()}}
  drawHD(lk);drawGame();
  gl.depthMask(false);gl.useProgram(P.b.p);gl.uniform3fv(P.b.u.top,L.top);gl.uniform3fv(P.b.u.hor,L.hor);{const u=P.b.u,q=view.v;gl.uniform3fv(u.vx,q.x);gl.uniform3fv(u.vy,q.y);gl.uniform3fv(u.vz,q.z);gl.uniform3f(u.kf,view.asp/view.f,1/view.f,view.off);gl.uniform3fv(u.sun,L.dir);gl.uniform3fv(u.sunC,L.sunC);gl.uniform3fv(u.sky,L.sky);gl.uniform1f(u.time,simT);gl.uniform1f(u.bl,max(AY.kar?1:0,YG.s))}gl.bindVertexArray(vaoL);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.depthMask(true);
  if(rich){const u=P.k.u;gl.useProgram(P.k.p);gl.uniformMatrix4fv(u.vp,false,view.vp);gl.uniform1f(u.lk,lk);gl.uniform1f(u.time,simT);gl.enable(gl.BLEND);gl.blendFunc(gl.ZERO,gl.SRC_COLOR);gl.depthMask(false); // temas gölgesi
    for(const[a,b,g,l]of[[2.8,1.55,.62,['car','run',...PTY]],[.42,.36,.38,['man','woman']],[.45,1,.35,['bench']]]){gl.uniform2f(u.sz,a,b);gl.uniform1f(u.guc,g);for(const k of l)if(sets[k].n){gl.bindVertexArray(sets[k].v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,sets[k].n)}}
    if(HD&&cam.d<330)for(const k in hs2){const h=hs2[k];if(!h.n)continue;gl.uniform2f(u.sz,...(h.car>=0?[2.7,1.4]:[.42,.36]));gl.uniform1f(u.guc,h.car>=0?.66:.42);gl.bindVertexArray(h.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,h.n)}
    gl.depthMask(true);gl.disable(gl.BLEND)}
  if(near&&L.night>.05){gl.useProgram(P.g.p);gl.uniformMatrix4fv(P.g.u.vp,false,view.vp);gl.uniform1f(P.g.u.lk,lk);gl.uniform1f(P.g.u.night,L.night);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);for(const k of['lamp','glow']){gl.bindVertexArray(sets[k].v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,sets[k].n)}gl.depthMask(true)}
  gl.useProgram(P.l.p);gl.uniformMatrix4fv(P.l.u.vp,false,view.vp);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform4f(P.l.u.col,.15,.18,.2,.55);gl.bindVertexArray(vaoL);gl.drawArrays(gl.LINES,0,nL);
  gl.disable(gl.BLEND);isikCiz();dumanCiz();nyDraw();yagCiz();gl.useProgram(P.l.p);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  if(nS){gl.uniform4f(P.l.u.col,0,.62,.72,.8);gl.bindVertexArray(vaoS);gl.drawArrays(gl.TRIANGLES,0,nS)}
  gl.disable(gl.BLEND);if(!game){document.body.classList.toggle('night',L.hor[1]<.4);tags()}if(play)ask()}
/* ---------- yapraklı ağaçlar: doku tarayıcıda çizilir, indirme yok ---------- */
function yaprakDoku(){const S=HAFIF?256:512,c=document.createElement('canvas');c.width=S*2;c.height=S;const g=c.getContext('2d',{willReadFrequently:true});let sd=5;const r=()=>(sd=sd*16807%2147483647)/2147483647;
  const yap=(x,y,a,l,w,v)=>{g.save();g.translate(x,y);g.rotate(a);const k=v*255|0;g.fillStyle=`rgb(${k},${k},${k})`;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.45,-w,l,0);g.quadraticCurveTo(l*.45,w,0,0);g.fill();g.strokeStyle=`rgba(${min(255,k+40)},${min(255,k+40)},${min(255,k+40)},.5)`;g.lineWidth=S/420;g.beginPath();g.moveTo(0,0);g.lineTo(l*.85,0);g.stroke();g.restore()};
  for(const t of[0,1]){g.save();g.translate(t*S,0);g.beginPath();g.rect(2,2,S-4,S-4);g.clip();const n=t?30:20;
    for(let i=0;i<n;i++){const a=i/n*6.283+r()*.9,R=S*(.16+r()*.29),x1=S/2+cos(a)*R,y1=S/2+sin(a)*R;g.strokeStyle='rgb(95,95,95)';g.lineWidth=S/220;g.beginPath();g.moveTo(S/2,S/2);g.lineTo(x1,y1);g.stroke();
      const m=t?15:9;for(let j=0;j<m;j++){const f=.25+.75*j/(m-1),x=S/2+cos(a)*R*f,y=S/2+sin(a)*R*f,s=j%2?1:-1,l=S*(t?.062:.085)*(.75+r()*.5);yap(x,y,a+s*(.5+r()*.7),l,l*(t?.17:.42),(.42+.5*f*(.6+r()*.5)))}}g.restore()}
  const im=g.getImageData(0,0,S*2,S),d=im.data;for(let i=0;i<d.length;i+=4)if(d[i+3]<8)d[i]=d[i+1]=d[i+2]=110;return im}
function yaprakKur(){const im=yaprakDoku(),t=gl.createTexture();gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,im.width,im.height,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(im.data.buffer));gl.generateMipmap(gl.TEXTURE_2D);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAX_LOD,5]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.activeTexture(gl.TEXTURE0);
  // kalıp: a yatayda taç yarıçapı, dikeyde boy oranı. uv.x<0 gövde
  let sd=9;const r=()=>(sd=sd*16807%2147483647)/2147483647,T=[],N=HAFIF?30:54,KY=.34;
  const dal=(p,q,a,b)=>{for(let i=0;i<5;i++){const f=(o,R,t)=>{const u=t/5*2*PI;return[o[0]+cos(u)*R,o[1],o[2]+sin(u)*R,cos(u),.1,sin(u),-1,o[1]]};for(const v of[f(p,a,i),f(q,b,i),f(q,b,i+1),f(p,a,i),f(q,b,i+1),f(p,a,i+1)])T.push(...v)}};
  dal([0,0,0],[.02,.36,.01],.085,.06);dal([.02,.36,.01],[0,.66,.02],.06,.025);for(let i=0;i<4;i++){const u=i*1.57+.4;dal([.01,.33+i*.03,0],[cos(u)*.55,.52+i*.05,sin(u)*.55],.04,.012)}
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,u=i*2.39996,R=.52+.34*Math.sqrt(r()),h=Math.sqrt(1-y*y),d=[cos(u)*h,y,sin(u)*h],alt=y<-.2?.82:1;const o=[d[0]*R*alt,.64+d[1]*R*KY,d[2]*R*alt],s=.44+r()*.16;
    // kart dışa bakar, rastgele yatırılır
    let n=nrm([d[0]+(r()-.5)*1.1,d[1]+(r()-.5)*1.1+.15,d[2]+(r()-.5)*1.1]),a=nrm(cross(abs(n[1])>.9?[1,0,0]:[0,1,0],n)),b=cross(n,a);const w=r()*6.28,ca=cos(w),sa=sin(w),A=a.map((v,k)=>v*ca+b[k]*sa),B2=a.map((v,k)=>-v*sa+b[k]*ca);
    const V=(x,z)=>{const p=[0,1,2].map(k=>(A[k]*x+B2[k]*z)*s);const q=[o[0]+p[0],o[1]+p[1]*KY,o[2]+p[2]],m=nrm([q[0],(q[1]-.56)/KY,q[2]]);T.push(...q,...m,x*.5+.5,z*.5+.5)};V(-1,-1);V(1,-1);V(1,1);V(-1,-1);V(1,1);V(-1,1)}
  const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(T),gl.STATIC_DRAW);for(const[i,n,o]of[[0,3,0],[1,3,12],[2,2,24]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,o)}
  gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const i of[4,5]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,(i-4)*12);gl.vertexAttribDivisor(i,1)}
  const YV=`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec2 t;layout(location=4)in vec3 o;layout(location=5)in vec3 s;uniform float time;out vec3 T;
vec3 yer(){vec3 p=a;if(s.z>2.5)p.y=max(0.,(p.y-.3)/.72);float h=fract(sin(dot(o.xz,vec2(12.9,78.2)))*437.5),c=cos(h*6.28),d=sin(h*6.28);p.xz=vec2(p.x*c-p.z*d,p.x*d+p.z*c);T=vec3(t.x<0.?t.x:(t.x+(s.z>.5&&s.z<1.5||s.z>2.5?0.:1.))*.5,t.y,h);
 p*=s.xyx;if(s.z>.5&&s.z<1.5)p.xz*=.92+.2*h;float w=a.y*a.y*s.y*.006;p.x+=sin(time*1.3+o.x+a.y*3.)*w;p.z+=cos(time*1.1+o.z+a.x*2.)*w;return o+p;}
`;
  P.y=prog(YV+`uniform mat4 vp;uniform vec3 eye;out vec3 N,X,C;out float I;void main(){vec3 p=yer();gl_Position=vp*vec4(p,1);X=p-eye;float h=T.z,c=cos(h*6.28),d=sin(h*6.28);N=normalize(vec3(n.x*c-n.z*d,n.y,n.x*d+n.z*c)/s.xyx*s.x);float r=h;
 vec3 k=s.z<.5?vec3(.47,.52,.36):s.z<1.5?mix(vec3(.32,.41,.2),vec3(.42,.46,.24),fract(r*5.)):s.z<2.5?vec3(.27,.38,.23):vec3(.34,.46,.24);C=t.x<0.?vec3(.4,.34,.28):k*(.86+.28*r);I=t.x<0.?-1.:clamp(length((a-vec3(0,.64,0))/vec3(1,.34,1)),0.,1.2);if(s.z>2.5&&t.x>0.&&fract(a.x*17.+a.z*31.+r)<.3&&r<.8)C=r<.3?vec3(.72,.24,.27):r<.55?vec3(.82,.66,.3):vec3(.78,.5,.64);}`,
`in vec3 N,X,C,T;in float I;out vec4 o;uniform sampler2D yp;`+LIB+`void main(){vec3 c=C,n=normalize(N);float gz=0.;if(T.x>=0.){vec4 t=texture(yp,T.xy);vec2 q=T.xy*vec2(textureSize(yp,0));float ld=max(0.,log2(max(length(dFdx(q)),length(dFdy(q)))));if(t.a*(1.+ld*.28)<.5)discard;c*=(.5+.95*t.r)*mix(.5,1.08,smoothstep(.35,1.05,I));c=mix(c,c*vec3(1.16,1.1,.7),t.r*.35);gz=max(0.,dot(normalize(X),sun));}
 float d=length(X);vec3 l=lit(c,n,d);if(T.x>=0.)l+=c*c*sunC*vec3(.9,1.,.4)*pow(gz,3.)*.35*exp(-d*fogK);o=vec4(tone(l),1);}`);
  P.ys=prog(YV+`uniform mat4 lp;void main(){gl_Position=lp*vec4(yer(),1);}`,`in vec3 T;uniform sampler2D yp;void main(){if(T.x>=0.&&texture(yp,T.xy,-1.).a<.42)discard;}`);
  LY={v,b,m:T.length/8,n:0,a:new Float32Array(trees.length*6)}}
let LY=null;
function yaprakCiz(k){if(!LY||!LY.n)return;gl.uniform1i(P[k].u.yp,5);gl.uniform1f(P[k].u.time,simT);gl.bindVertexArray(LY.v);gl.drawArraysInstanced(gl.TRIANGLES,0,LY.m,LY.n)}
function forest(){for(const l of LT)if(l.n){gl.bindVertexArray(l.v);gl.drawArraysInstanced(gl.TRIANGLES,0,l.m,l.n)}}
function sortTrees(){ // yakındaki ağaç ayrıntılı, uzaktaki sade; çalı ve çiçek yalnız yakında
  const yk=HAFIF?48:sev<4?75:110,r=cam.d>2300?0:clamp(cam.d*.8,160,480),st=max(40,r*.2),k=[Math.round(cam.x/(st*.4)),Math.round(cam.z/(st*.4)),Math.round(r/60),r?0:1,yk].join();if(k===tKey)return;tKey=k;shKey='';for(const l of[...LT,LY])l.n=0;
  for(const q of TI){if(abs(q[0]-cam.x)>Q.agac||abs(q[2]-cam.z)>Q.agac)continue;const n=abs(q[0]-cam.x)<r&&abs(q[2]-cam.z)<r;if(!n&&q[4]<1.4)continue;const yd=(q[0]-cam.x)**2+(q[2]-cam.z)**2,l=cam.d<300&&yd<(q[4]<1.4?yk*.55:yk)**2?LY:LT[n?0:1];l.a.set(q,l.n++*6)}
  for(const l of[...LT,LY]){gl.bindBuffer(gl.ARRAY_BUFFER,l.b);gl.bufferData(gl.ARRAY_BUFFER,l.a.subarray(0,l.n*6),gl.DYNAMIC_DRAW)}}
function props(k,lk,list,lp){const{p,u}=P[k];gl.useProgram(p);gl.uniform1f(u.time,simT);gl.uniform1f(u.lk,lk);if(k==='q')gl.uniformMatrix4fv(u.lp,false,lp);for(const s of list)if(sets[s].n){gl.bindVertexArray(sets[s].v);gl.drawArraysInstanced(gl.TRIANGLES,0,sets[s].m,sets[s].n)}}
function up2(k,a){const s=sets[k];s.n=a.length/9;gl.bindBuffer(gl.ARRAY_BUFFER,s.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.DYNAMIC_DRAW)}
function fill(near){ // yalnız bakılan çevredeki sokak eşyası çizilir
  if(near){const R=clamp(cam.d*1.2+200,380,1300),st=R*.15,x=Math.round(cam.x/st),z=Math.round(cam.z/st),k=[x,z,Math.round(R/60),cam.d<330,cam.d<330?Math.round(eye[0]/(game?game.me.veh?9:4:min(15,3+cam.d/12)))+':'+Math.round(eye[2]/(game?game.me.veh?9:4:min(15,3+cam.d/12)))+':'+!!HD:0].join();if(k!==pKey){pKey=k;const f=(a,r)=>{const o=[];for(const q of a)if(abs(q[0]-cam.x)<r&&abs(q[2]-cam.z)<r)o.push(...q);return o};const hq=Q.hq,det=cam.d<330,ND=min(150,60+cam.d*.35),fx=(eye[0]-cam.x)*.45+cam.x,fz=(eye[2]-cam.z)*.45+cam.z,nr=q=>det&&hypot(q[0]-fx,q[2]-fz)<ND,de=q=>hypot(q[0]-eye[0],q[1]-eye[1],q[2]-eye[2]);
      // üç kademe: çok yakın (H), yakın (M), uzak sade model
      const by=Object.fromEntries(TY.map(t=>[t,[]])),far=[],cH={},cM={},near2=[];for(const q of cars)if(abs(q[0]-cam.x)<R&&abs(q[2]-cam.z)<R)nr(q)?near2.push([de(q),q]):far.push(...q);near2.sort((a,b)=>a[0]-b[0]);
      near2.forEach(([d,q],i)=>{const t=typeOf(rnd(q[0]*.7+q[2]*1.3));if(HD&&d<30*hq&&i<9*hq)(cH[t]??=[]).push(...q);else if(HD&&d<105*hq&&i<46*hq)(cM[t]??=[]).push(...q);else by[OLD(t)].push(...q)});up2('car',far);stat=by;statH=cH;statM=cM;for(const t of TY)up2(t+'D',by[t]);if(HD)for(const t of CK){upH(t+'H',cH[t]||[]);upH(t+'M',cM[t]||[])}
      const mw=[[],[],[]],pH={},pM={},np=[];for(const q of folk)if(abs(q[0]-cam.x)<min(R,650)&&abs(q[2]-cam.z)<min(R,650))nr(q)?np.push([de(q),q]):mw[2].push(...q);np.sort((a,b)=>a[0]-b[0]);
      np.forEach(([d,q],i)=>{const r=rnd(q[0]*1.1+q[2]),h=HK[r<.5?3+floor(r*6):floor((r-.5)*6)];if(HD&&d<26*hq&&i<16*hq)(pH[h]??=[]).push(...q);else if(HD&&d<85*hq&&i<75*hq)(pM[h]??=[]).push(...q);else mw[r<.5?1:0].push(...q)});up2('man',mw[0]);up2('woman',mw[1]);up2('folk',mw[2]);if(HD)for(const h of HK){upH(h+'H',pH[h]||[]);upH(h+'M',pM[h]||[])}
      up2('bench',f(bench,min(R,400)));up2('lamp',f(lamps,R));if(!game)shKey=''}
    const a=[],gw=[],dy={},dH={},dM={};for(const v of mov){if(v.ty==='scoot'&&HD&&game)continue;const q=[v.x,ground(v.x,v.z),v.z,v.yaw,...v.c,-1,enc(v.x,v.z,v.yaw,v.s)],t=v.ty==='taxi'?'taksi':v.ty==='scoot'?'hatch':v.ty,d=hypot(v.x-eye[0],q[1]-eye[1],v.z-eye[2]);gw.push(...q);
      if(HD&&cam.d<330&&d<32)(dH[t]??=[]).push(...q);else if(HD&&cam.d<330&&d<120)(dM[t]??=[]).push(...q);else if(cam.d<330&&hypot(v.x-cam.x,v.z-cam.z)<160)(dy[OLD(t)]??=[]).push(...q);else a.push(...q)}
    up2('run',a);up2('glow',gw);for(const t of TY)if(dy[t]||dyn[t]){up2(t+'D',[...(stat?.[t]||[]),...(dy[t]||[])]);dyn[t]=!!dy[t]}
    if(HD)for(const[S,D,E]of[['H',dH,statH],['M',dM,statM]])for(const t of CK)if(D[t]||dyn[t+S]){upH(t+S,[...(E?.[t]||[]),...(D[t]||[])]);dyn[t+S]=!!D[t]}}
  if(rail){const a=[],b=[];for(let i=0;i<4;i++){const s=rail.s-30+i*19.6,q=railAt(s-7),r=railAt(s+7),x=(q[0]+r[0])/2,z=(q[1]+r[1])/2,uc=i%3===0;(uc?b:a).push(x,ground(x,z),z,Math.atan2(r[1]-q[1],r[0]-q[0])+(i?0:PI),1,1,1,-1,1)}up2('lok',b);up2('wag',a)}}
const ask=()=>{if(!dead&&!dirty){dirty=true;requestAnimationFrame(draw)}};

/* ---------- etiketler ---------- */
const PL=RG.pl.map(o=>({...o}));
const lab=PL.map(o=>{const b=document.createElement('button');b.textContent=o.n;b.onclick=()=>visit(o);$('labels').append(b);const c=document.createElement('button');c.textContent=o.n;c.onclick=()=>visit(o);$('places').append(c);o.sz=null;return b});
for(const o of [...PL].reverse())if(o.big){const c=[...$('places').children].find(b=>b.textContent===o.n);c.className='big';$('places').prepend(c)}
{const c=document.createElement('button');c.id='film';c.className='f';c.textContent='Filmi oynat';c.onclick=startFilm;$('places').prepend(c)}
{const c=document.createElement('button');c.textContent='Tüm harita';c.onclick=()=>{select(null);fly({x:0,z:0,...(cv.clientWidth<cv.clientHeight?{d:9000,yaw:1.35,pit:.8}:{d:clamp(8600/(cv.clientWidth/cv.clientHeight),6200,9000),yaw:-.12,pit:.72})})};$('places').append(c)}
function tags(){const used=[];PL.forEach((o,i)=>{const p=[o.x,ground(o.x,o.z)+o.y,o.z],m=view.vp,q=[0,1,3].map(r=>m[r]*p[0]+m[4+r]*p[1]+m[8+r]*p[2]+m[12+r]),b=lab[i];o.sz??=[b.offsetWidth,b.offsetHeight];
  const x=(q[0]/q[2]*.5+.5)*view.w-o.sz[0]/2,y=(.5-q[1]/q[2]*.5)*view.h-o.sz[1]-16;
  const ok=!o.hide&&cam.d>70&&q[2]>0&&(o.big?cam.d>=2600:cam.d<2600)&&x>-20&&x<view.w-o.sz[0]+20&&y>56&&y<view.h-170&&!used.some(u=>abs(u[0]-x)<(u[2]+o.sz[0])/2+4+abs(u[2]-o.sz[0])/2&&abs(u[1]-y)<32);
  b.style.visibility=ok?'':'hidden';if(ok){used.push([x,y,o.sz[0]]);b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}})}

function streetSpot(){ // en çok tabela, araba ve yaya gören düz sokak parçası
  let m=-1;const seen=new Set();for(const c of gR.values())for(const s of c){if(seen.has(s))continue;seen.add(s);const[a,b,o]=s,L=hypot(b[0]-a[0],b[1]-a[1]);if(L<38||o.an||a[0]<-600||o.t==='trunk'||o.t==='service')continue;
    const dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;for(const g of[1,-1]){const e=g>0?a:b,ux=dx*g,uz=dz*g,see=(x,z)=>{const f=(x-e[0])*ux+(z-e[1])*uz,k=abs(-(x-e[0])*uz+(z-e[1])*ux);return f>4&&f<90&&k<14?1-f/120:0};
      const sum=(a,f,c)=>min(c,a.reduce((t,q)=>t+see(...f(q)),0)),P=q=>[q[0],q[2]];
      const v=3*sum(signs,q=>[q.x,q.z],3)+sum(cars,P,8)+sum(folk,P,5)+1.5*sum(lamps,P,3);
      if(v>m){m=v;const d=30;Object.assign(PL[0],{x:e[0]+ux*(d+2),z:e[1]+uz*(d+2),d,w:Math.atan2(-ux,-uz),p:.16})}}}}

/* ---------- uçuş ve seçim ---------- */
let anim=0;
function fly(t){cancelAnimationFrame(anim);const s={...cam};let dy=t.yaw===undefined?0:t.yaw-s.yaw;dy-=2*PI*Math.round(dy/2/PI);
  if(calm){Object.assign(cam,t,{yaw:s.yaw+dy});return ask()}
  const t0=performance.now(),far=hypot((t.x??s.x)-s.x,(t.z??s.z)-s.z);const step=now=>{let u=min(1,(now-t0)/(900+min(3200,far*.6)));const e=u<.5?4*u**3:1-((2-2*u)**3)/2;
    for(const k of['x','z','pit'])if(t[k]!==undefined)cam[k]=mix(s[k],t[k],e);if(t.d)cam.d=Math.exp(mix(Math.log(s.d),Math.log(t.d),e))+far*.25*sin(PI*e)*(far>500);cam.yaw=s.yaw+dy*e;ask();if(u<1)anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)}
function card(h,p){$('info').hidden=!h;if(h){$('info').querySelector('h2').textContent=h;$('info').querySelector('p').textContent=p}}
function select(o){nS=0;if(o){const p=o.poly,d=[],y=o.y0-1,t=o.top+.3,g=.25,q=p.map((b,i)=>{const l=hypot(b[0]-o.cx,b[1]-o.cz)||1;return[b[0]+(b[0]-o.cx)/l*g,b[1]+(b[1]-o.cz)/l*g]}),tt=o.t==='mosque'?o.y0+o.vh+.6:t;
    q.forEach((a,i)=>{const b=q[(i+1)%q.length];d.push(a[0],y,a[1],a[0],tt,a[1],b[0],tt,b[1],a[0],y,a[1],b[0],tt,b[1],b[0],y,b[1])});for(const T of ears(q))for(const i of T)d.push(q[i][0],tt,q[i][1]);
    gl.bindBuffer(gl.ARRAY_BUFFER,bufS);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW);nS=d.length/3;
    if(o.t==='mon'){card(o.n,o.info);return ask()}
    const f=v=>v.toLocaleString('tr-TR',{maximumFractionDigits:1}),a=[];if(o.m)a.push('Uydu görüntüsünden tespit edildi');if(o.c)a.push(o.c);if(o.l)a.push(o.l+' kat');a.push(o.e===2?'yaklaşık '+f(o.h)+' m (komşu binalardan tahmin)':o.e?'yükseklik verisi yok, '+f(o.h)+' m varsayıldı':f(o.h)+' m yüksek');a.push(f(Math.round(o.ar))+' m² taban');
    const inn=(o.i||[]).filter(k=>k[0]!==o.n),title=o.n||(inn[0]&&inn[0][0])||'Adsız bina',rest=inn.filter(k=>k[0]!==title).map(k=>k[0]+(k[1]?' ('+k[1].toLocaleLowerCase('tr')+')':''));
    if(!o.c&&!o.n&&inn[0]?.[1])a.unshift(inn[0][1]);card(title,a.join(', ')+'.'+(rest.length?' İçinde: '+rest.join(', ')+'.':''))}else card();ask()}
function visit(o){select(null);fly({x:o.x,z:o.z,d:o.d,yaw:o.w,pit:o.p??.48})}
function pick(px,py){const r=ray(px,py),e=eye;let best=null,bt=hitGround(r)?.[2]??1e9;
  for(const o of B){let t0=0,t1=bt;const lo=[o.box[0],o.y0,o.box[1]],hi=[o.box[2],o.t==='mosque'?o.y0+o.vh+4:o.top,o.box[3]];for(let k=0;k<3;k++){const a=(lo[k]-e[k])/r[k],b=(hi[k]-e[k])/r[k];t0=max(t0,min(a,b));t1=min(t1,max(a,b))}if(t0>t1)continue;
    for(let i=0;i<=24;i++){const t=mix(t0,t1,i/24),x=e[0]+r[0]*t,z=e[2]+r[2]*t;let s=false;const p=o.poly;for(let j=0,k=p.length-1;j<p.length;k=j++)if((p[j][1]>z)!==(p[k][1]>z)&&x<(p[k][0]-p[j][0])*(z-p[j][1])/(p[k][1]-p[j][1])+p[j][0])s=!s;if(s){if(t<bt)bt=t,best=o;break}}}
  select(best)}

/* ---------- film: şehrin üstünden çarşıya ---------- */
let film=null;
function startFilm(){select(null);cancelAnimationFrame(anim);const K=RG.film(PL[0]).map(o=>({...o}));
  for(let i=1;i<K.length;i++)K[i].yaw-=2*PI*Math.round((K[i].yaw-K[i-1].yaw)/2/PI);
  film={K,t:0,sp:speed};hour=15.6;speed=.5;document.body.classList.add('film');setPlay(true)}
function endFilm(){if(!film)return;speed=film.sp;film=null;document.body.classList.remove('film');ask()}
function runFilm(dt){film.t+=dt/5;const K=film.K,n=K.length-1;if(film.t>=n){Object.assign(cam,K[n]);return endFilm()}
  const i=floor(film.t),u=film.t-i,P=j=>K[clamp(j,0,n)],h=(k,f=v=>v)=>{const a=f(P(i-1)[k]),b=f(P(i)[k]),c=f(P(i+1)[k]),d=f(P(i+2)[k]),lim=(l,r)=>l*r<=0?0:2*l*r/(l+r),m0=lim(b-a,c-b),m1=lim(c-b,d-c);
    return(2*u**3-3*u*u+1)*b+(u**3-2*u*u+u)*m0+(3*u*u-2*u**3)*c+(u**3-u*u)*m1};
  for(const k of['x','z','yaw','pit'])cam[k]=h(k);cam.d=Math.exp(h('d',Math.log))}

/* ---------- girişler ---------- */
addEventListener('keydown',e=>{if(!dead&&film&&(e.key==='Escape'||e.key===' ')){e.preventDefault();endFilm()}});
const pt=new Map();let moved=0,two=null,down=0;
const grab=(x0,y0,x1,y1)=>{const a=hitGround(ray(x0,y0)),b=hitGround(ray(x1,y1));if(!a||!b||max(a[2],b[2])>cam.d*4){const k=cam.d/view.h*1.1,c=cos(cam.yaw),s=sin(cam.yaw),dx=(x0-x1)*k,dy=(y0-y1)*k*1.5;cam.x+=dx*c+dy*s;cam.z+=-dx*s+dy*c}else{cam.x+=a[0]-b[0];cam.z+=a[1]-b[1]}};
const spin=(dx,dy)=>{cam.yaw-=dx*.006;cam.pit+=dy*.005};
const zoom=(k,px,py)=>{const a=px===undefined?null:hitGround(ray(px,py)),o=cam.d;cam.d=clamp(cam.d*k,4,12000);if(a&&a[2]<o*4){const f=1-cam.d/o;cam.x+=(a[0]-cam.x)*f;cam.z+=(a[1]-cam.z)*f}ask()};
const duo=()=>{const[a,b]=[...pt.values()];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,l:hypot(a.x-b.x,a.y-b.y),t:Math.atan2(b.y-a.y,b.x-a.x)}};
cv.addEventListener('pointerdown',e=>{if(game)return;if(film){endFilm();return}cancelAnimationFrame(anim);cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pt.size===1){moved=0;down=e.timeStamp}else moved=99;two=pt.size===2?duo():null;document.activeElement?.blur?.();$('res').hidden=true});
cv.addEventListener('pointermove',e=>{const p=pt.get(e.pointerId);if(!p||!view)return;const x=e.clientX,y=e.clientY;moved+=hypot(x-p.x,y-p.y);
  if(pt.size===1){if(moved>(e.pointerType==='touch'?10:4)){if(e.buttons&2||e.shiftKey||e.ctrlKey)spin(x-p.x,y-p.y);else grab(p.x,p.y,x,y)}p.x=x;p.y=y}
  else{p.x=x;p.y=y;if(pt.size===2){const n=duo();if(two){zoom(clamp(two.l/n.l,.8,1.25));let r=n.t-two.t;r-=2*PI*Math.round(r/2/PI);cam.yaw+=r;spin((n.x-two.x)*.5,(n.y-two.y)*.9)}two=n}}
  limit();ask()});
const up=e=>{if(!pt.delete(e.pointerId))return;two=null;if(e.type==='pointerup'&&moved<12&&e.button===0&&e.timeStamp-down<700&&view)pick(e.clientX,e.clientY)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();if(game)return;endFilm();cancelAnimationFrame(anim);zoom(Math.exp(clamp(e.deltaY*(e.deltaMode?18:1),-120,120)*.0022),e.clientX,e.clientY)},{passive:false});
cv.addEventListener('keydown',e=>{if(game)return;const s=cam.d*.08,c=cos(cam.yaw),n=sin(cam.yaw),mv=(a,b)=>{cam.x+=a*c+b*n;cam.z+=b*c-a*n};const K={ArrowLeft:()=>mv(-s,0),ArrowRight:()=>mv(s,0),ArrowUp:()=>mv(0,-s),ArrowDown:()=>mv(0,s),q:()=>cam.yaw-=.12,e:()=>cam.yaw+=.12,'+':()=>zoom(.85),'-':()=>zoom(1.18),Escape:()=>select(null)}[e.key];if(K){e.preventDefault();K();ask()}});
$('in').onclick=()=>fly({d:max(4,cam.d*.6)});$('out').onclick=()=>fly({d:min(12000,cam.d*1.65)});$('rot').onclick=()=>fly({yaw:cam.yaw+PI/4});$('tilt').onclick=()=>fly({pit:cam.pit>1.2?.5:1.53});$('relief').onclick=()=>{relOn=!relOn;$('relief').setAttribute('aria-pressed',relOn);ask()};$('close').onclick=()=>select(null);
function clock(){if(!play||document.activeElement!==$('hour'))$('hour').value=hour;const m=floor(hour*12)*5;$('clock').textContent=String(floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
$('hour').oninput=()=>{hour=+$('hour').value%24;setPlay(false);clock();ask()};
function setPlay(v){play=v;last=performance.now();$('play').setAttribute('aria-label',v?'Zamanı durdur':'Zamanı akıt');$('play').firstElementChild.innerHTML=v?'<path d="M8 5v14M16 5v14"/>':'<path d="M7 4l13 8-13 8z" fill="currentColor"/>';ask()}
$('play').onclick=()=>setPlay(!play);$('speed').onclick=()=>{speed={1:3,3:8,8:.25,.25:1}[speed];$('speed').textContent=speed===.25?'¼×':speed+'×';if(!play)setPlay(true)};
if(matchMedia('(pointer:fine)').matches)$('hint').textContent='Sürükle kaydırır, sağ tuşla sürükle döndürür, tekerlek yakınlaşır.';
const norm=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
$('q').oninput=()=>{const q=norm($('q').value.trim()),r=$('res');r.replaceChildren();r.hidden=!q;if(!q)return;
  const f=names.map(o=>{const n=norm(o.n),i=n.indexOf(q);return[o,i<0?(norm(o.c).includes(q)?50:-1):i?n[i-1]===' '?5:20:0]}).filter(a=>a[1]>=0).sort((a,b)=>a[1]-b[1]).slice(0,30);
  for(const[o]of f){const l=document.createElement('li'),b=document.createElement('button'),s=document.createElement('small');b.textContent=o.n;s.textContent=o.c;b.append(s);b.onclick=()=>{r.hidden=true;$('q').blur();let t=o.b;if(!t)t=B.find(k=>(k.i||[]).some(i=>i[0]===o.n)&&hypot(k.cx-o.x,k.cz-o.z)<80);if(t)select(t);else{select(null);card(o.n,o.c||'Haritada işaretli nokta')}fly({x:o.x,z:o.z,d:200,pit:.6})};l.append(b);r.append(l)}
  if(!f.length){const p=document.createElement('p');p.textContent='Bu haritada bulunamadı.';r.append(p)}};
$('q').onkeydown=e=>{if(e.key==='Enter')$('res').querySelector('button')?.click();if(e.key==='Escape'){$('q').value='';$('res').hidden=true}};
$('q').onfocus=()=>{if($('q').value)$('res').hidden=false};
addEventListener('resize',layout);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();dirty=true});cv.addEventListener('webglcontextrestored',()=>{store();location.reload()});
document.fonts?.ready.then(()=>{PL.forEach(o=>o.sz=null);if(view)ask()});

const LOGO=`<svg class="logo" viewBox="12 8 904 348" role="img" aria-label="Ephesus City" xmlns="http://www.w3.org/2000/svg"><path transform="translate(0 9)" d="M304.0 210H624.0L734.0 334H194.0Z" fill="#2c4148" stroke="#14282d" stroke-width="22" stroke-linejoin="round"/><path d="M304.0 210H624.0L734.0 334H194.0Z" fill="#2c4148" stroke="#14282d" stroke-width="22" stroke-linejoin="round"/><g transform="translate(0 9)"><g stroke="#14282d" fill="#14282d" stroke-linejoin="round" stroke-width="22"><rect x="40" y="30" width="98" height="32" rx="2"/><rect x="76" y="94" width="48" height="29" rx="2"/><rect x="40" y="160" width="98" height="32" rx="2"/><rect x="159" y="30" width="56" height="32" rx="2"/><rect x="158" y="176" width="54" height="16" rx="2"/><rect x="281" y="30" width="52" height="30" rx="2"/><rect x="280" y="176" width="54" height="16" rx="2"/><rect x="345" y="30" width="52" height="30" rx="2"/><rect x="344" y="176" width="54" height="16" rx="2"/><rect x="317" y="96" width="42" height="30" rx="2"/><rect x="419" y="30" width="98" height="32" rx="2"/><rect x="455" y="94" width="48" height="29" rx="2"/><rect x="419" y="160" width="98" height="32" rx="2"/><rect x="659" y="30" width="43" height="20" rx="2"/><rect x="724" y="30" width="43" height="20" rx="2"/><path d="M43 60h46l-6 14v74l5 12h-44l5-12v-74z"/><path d="M162 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M284 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M348 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M422 60h46l-6 14v74l5 12h-44l5-12v-74z"/></g><path d="M195 46H209a35 35 0 0 1 0 70H195" fill="none" stroke="#14282d" stroke-width="54"/><path d="M644 46H585a31 31 0 0 0 0 62h6a34 34 0 0 1 0 68H529" fill="none" stroke="#14282d" stroke-width="54"/><path d="M680 40V143a33 33 0 0 0 66 0V40" fill="none" stroke="#14282d" stroke-width="54"/><path d="M891 46H832a31 31 0 0 0 0 62h6a34 34 0 0 1 0 68H776" fill="none" stroke="#14282d" stroke-width="54"/></g><g stroke="#14282d" fill="#14282d" stroke-linejoin="round" stroke-width="22"><rect x="40" y="30" width="98" height="32" rx="2"/><rect x="76" y="94" width="48" height="29" rx="2"/><rect x="40" y="160" width="98" height="32" rx="2"/><rect x="159" y="30" width="56" height="32" rx="2"/><rect x="158" y="176" width="54" height="16" rx="2"/><rect x="281" y="30" width="52" height="30" rx="2"/><rect x="280" y="176" width="54" height="16" rx="2"/><rect x="345" y="30" width="52" height="30" rx="2"/><rect x="344" y="176" width="54" height="16" rx="2"/><rect x="317" y="96" width="42" height="30" rx="2"/><rect x="419" y="30" width="98" height="32" rx="2"/><rect x="455" y="94" width="48" height="29" rx="2"/><rect x="419" y="160" width="98" height="32" rx="2"/><rect x="659" y="30" width="43" height="20" rx="2"/><rect x="724" y="30" width="43" height="20" rx="2"/><path d="M43 60h46l-6 14v74l5 12h-44l5-12v-74z"/><path d="M162 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M284 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M348 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M422 60h46l-6 14v74l5 12h-44l5-12v-74z"/></g><path d="M195 46H209a35 35 0 0 1 0 70H195" fill="none" stroke="#14282d" stroke-width="54"/><path d="M644 46H585a31 31 0 0 0 0 62h6a34 34 0 0 1 0 68H529" fill="none" stroke="#14282d" stroke-width="54"/><path d="M680 40V143a33 33 0 0 0 66 0V40" fill="none" stroke="#14282d" stroke-width="54"/><path d="M891 46H832a31 31 0 0 0 0 62h6a34 34 0 0 1 0 68H776" fill="none" stroke="#14282d" stroke-width="54"/><path d="M304.0 210H624.0L734.0 334H194.0Z" fill="#2c4148"/><path d="M314.0 220L210.0 326M614.0 220L718.0 326" stroke="#f7efdc" stroke-width="5" fill="none"/><g transform="translate(0 6)"><g fill="#c4552f"><rect x="40" y="30" width="98" height="32" rx="2"/><rect x="76" y="94" width="48" height="29" rx="2"/><rect x="40" y="160" width="98" height="32" rx="2"/><rect x="159" y="30" width="56" height="32" rx="2"/><rect x="158" y="176" width="54" height="16" rx="2"/><rect x="281" y="30" width="52" height="30" rx="2"/><rect x="280" y="176" width="54" height="16" rx="2"/><rect x="345" y="30" width="52" height="30" rx="2"/><rect x="344" y="176" width="54" height="16" rx="2"/><rect x="317" y="96" width="42" height="30" rx="2"/><rect x="419" y="30" width="98" height="32" rx="2"/><rect x="455" y="94" width="48" height="29" rx="2"/><rect x="419" y="160" width="98" height="32" rx="2"/><rect x="659" y="30" width="43" height="20" rx="2"/><rect x="724" y="30" width="43" height="20" rx="2"/><path d="M43 60h46l-6 14v74l5 12h-44l5-12v-74z"/><path d="M162 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M284 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M348 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M422 60h46l-6 14v74l5 12h-44l5-12v-74z"/></g><path d="M195 46H209a35 35 0 0 1 0 70H195" fill="none" stroke="#c4552f" stroke-width="32"/><path d="M633 46H585a31 31 0 0 0 0 62h6a34 34 0 0 1 0 68H540" fill="none" stroke="#c4552f" stroke-width="32"/><path d="M680 40V143a33 33 0 0 0 66 0V40" fill="none" stroke="#c4552f" stroke-width="32"/><path d="M880 46H832a31 31 0 0 0 0 62h6a34 34 0 0 1 0 68H787" fill="none" stroke="#c4552f" stroke-width="32"/></g><g fill="#f7efdc"><rect x="40" y="30" width="98" height="32" rx="2"/><rect x="76" y="94" width="48" height="29" rx="2"/><rect x="40" y="160" width="98" height="32" rx="2"/><rect x="159" y="30" width="56" height="32" rx="2"/><rect x="158" y="176" width="54" height="16" rx="2"/><rect x="281" y="30" width="52" height="30" rx="2"/><rect x="280" y="176" width="54" height="16" rx="2"/><rect x="345" y="30" width="52" height="30" rx="2"/><rect x="344" y="176" width="54" height="16" rx="2"/><rect x="317" y="96" width="42" height="30" rx="2"/><rect x="419" y="30" width="98" height="32" rx="2"/><rect x="455" y="94" width="48" height="29" rx="2"/><rect x="419" y="160" width="98" height="32" rx="2"/><rect x="659" y="30" width="43" height="20" rx="2"/><rect x="724" y="30" width="43" height="20" rx="2"/><path d="M43 60h46l-6 14v74l5 12h-44l5-12v-74z"/><path d="M162 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M284 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M348 60h46l-6 14v90l5 12h-44l5-12v-90z"/><path d="M422 60h46l-6 14v74l5 12h-44l5-12v-74z"/></g><path d="M195 46H209a35 35 0 0 1 0 70H195" fill="none" stroke="#f7efdc" stroke-width="32"/><path d="M633 46H585a31 31 0 0 0 0 62h6a34 34 0 0 1 0 68H540" fill="none" stroke="#f7efdc" stroke-width="32"/><path d="M680 40V143a33 33 0 0 0 66 0V40" fill="none" stroke="#f7efdc" stroke-width="32"/><path d="M880 46H832a31 31 0 0 0 0 62h6a34 34 0 0 1 0 68H787" fill="none" stroke="#f7efdc" stroke-width="32"/><g stroke="#cbb98f" stroke-width="3.2" stroke-linecap="round" fill="none"><path d="M57 80v66"/><path d="M66 80v66"/><path d="M75 80v66"/><path d="M45 53h88"/><path d="M176 80v82"/><path d="M185 80v82"/><path d="M194 80v82"/><path d="M164 53h48"/><path d="M298 80v82"/><path d="M307 80v82"/><path d="M316 80v82"/><path d="M286 53h42"/><path d="M362 80v82"/><path d="M371 80v82"/><path d="M380 80v82"/><path d="M350 53h42"/><path d="M436 80v66"/><path d="M445 80v66"/><path d="M454 80v66"/><path d="M424 53h88"/><path d="M584 53h45"/><path d="M674 62v72"/><path d="M681 62v72"/><path d="M688 62v72"/><path d="M738 62v72"/><path d="M745 62v72"/><path d="M752 62v72"/><path d="M831 53h45"/></g><clipPath id="lgk"><path d="M0 248H1000V322H0z"/></clipPath><path d="M394.0 257h-32a24 24 0 0 0-24 24v8a24 24 0 0 0 24 24h32 M425.0 248v74 M450.0 257h66 M483.0 257v65 M528.0 234l38 48 38-48 M566.0 278v44" clip-path="url(#lgk)" fill="none" stroke="#f6bd1c" stroke-width="19" stroke-linejoin="round"/></svg>`;
/* ================= KIŞ: kar yağışı, yerdeki kar, kardan adamlar ================= */
// aralık, ocak ve şubatta kendiliğinden açılır; oyuncu ayarlardan değiştirebilir
const KIS=[11,0,1].includes(new Date().getMonth()),KISK='ec-kar-'+(KIS?'kis':'yaz');
const AY=Object.assign({kar:KIS?(HAFIF?1:2):0,yer:KIS,yag:1},(()=>{try{return JSON.parse(localStorage.getItem(KISK))}catch(e){return null}})()||{}),ayarla=o=>{Object.assign(AY,o);try{localStorage.setItem(KISK,JSON.stringify(AY))}catch(e){}shKey='';ask()};
let NY=null,NYC=false;const NYP=[];
function nyBuild(){const eskiM=M;M=new Mesh();let sd=11;const rr=()=>(sd=sd*16807%2147483647)/2147483647,BY=hex('#f1f5fa'),KO=hex('#1c2024'),HV=hex('#e8792b'),AT=[['#b3231d','#e9dcc0'],['#1f5f8a','#f0c23c'],['#2d6b45','#e8e2d2'],['#7a3a78','#f1d9c4']];
  const top_=(x,y,z,r)=>{const V=(i,j)=>{const a=i/12*PI,b=j/20*2*PI,n=[sin(a)*cos(b),-cos(a),sin(a)*sin(b)];M.v(x+n[0]*r,y+n[1]*r,z+n[2]*r,...n,BY)};for(let i=0;i<12;i++)for(let j=0;j<20;j++)for(const[p,q]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])V(i+p,j+q)};
  const adam=(x,z,a,s,k)=>{const y=ground(x,z)-.06,c=cos(a),d=sin(a),[A1,A2]=AT[k%4].map(hex),p=(f,u)=>[x+c*f-d*u,z+d*f+c*u];top_(x,y+.46*s,z,.52*s);top_(x,y+1.12*s,z,.38*s);top_(x,y+1.62*s,z,.265*s);
    const[nx,nz]=p(.36*s,0);box(nx,y+1.59*s,nz,c,d,.03*s,.15*s,.056*s,HV);for(const e of[-1,1]){const q=p(.235*s,e*.09*s);box(q[0],y+1.68*s,q[1],c,d,.024*s,.03*s,.048*s,KO)}for(const h of[.98,1.13,1.28]){const q=p((h<1.2?.37:.33)*s,0);box(q[0],y+h*s,q[1],c,d,.027*s,.025*s,.054*s,KO)}
    lathe(x,y+1.37*s,z,[[.27*s,0],[.31*s,.05*s],[.27*s,.12*s]],A1,16);const t=p(.33*s,.14*s);box(t[0],y+.98*s,t[1],c,d,.06*s,.03*s,.42*s,A1);box(t[0],y+.98*s,t[1],c,d,.063*s,.034*s,.07*s,A2);
    if(k%3===0)lathe(x,y+1.8*s,z,[[.3*s,0],[.3*s,.035*s],[.19*s,.04*s],[.18*s,.34*s],[.01,.345*s]],KO,16);else{lathe(x,y+1.72*s,z,[[.262*s,0],[.27*s,.08*s],[.22*s,.17*s],[.1*s,.25*s],[.01,.27*s]],A1,16);lathe(x,y+1.97*s,z,[[.01,-.07*s],[.07*s,0],[.01,.07*s]],A2,8)}
    for(const e of[-1,1]){const q=p(.02*s,e*.56*s);box(q[0],y+1.2*s,q[1],c,d,.26*s,.018*s,.036*s,hex('#5a4130'));const w=p(.02*s,e*.78*s);box(w[0],y+1.14*s,w[1],c,d,.014*s,.014*s,.2*s,hex('#5a4130'))}NYP.push([x,z,a,s])};
  // yol kenarlarında, başlangıç çevresinden uzaklaştıkça seyrelen yerler
  const st=RG.start;for(let i=0;i<900&&NYP.length<34;i++){const t=rr()*6.283,R=12+rr()*(NYP.length<4?45:NYP.length<12?220:900),x=st.x+cos(t)*R,z=st.z+sin(t)*R,e=nearRoad(x,z);if(!e||e[0]<1.3||e[0]>6||inB(x,z)||pushOut(x,z,.9)[2]||NYP.some(o=>hypot(o[0]-x,o[1]-z)<26))continue;adam(x,z,Math.atan2(e[2]-z,e[1]-x)+(rr()-.5)*.7,.82+rr()*.3,NYP.length)}
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,M.b.subarray(0,M.n*28),gl.STATIC_DRAW);[[3,gl.FLOAT,false,0],[3,gl.BYTE,true,12],[4,gl.UNSIGNED_BYTE,true,16],[2,gl.FLOAT,false,20]].forEach(([n,t,z,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,t,z,28,o)});NY={vao,n:M.n};M=eskiM;
  P.sn=prog(`uniform mat4 vp;uniform vec3 eye;uniform float t,px;out float A;float h(float n){return fract(sin(n*12.9898)*43758.5453);}void main(){float i=float(gl_VertexID);vec3 r=vec3(h(i+.13),h(i*1.7+3.1),h(i*2.3+7.7)),B=vec3(34,20,34);vec3 p=r*B;p.y-=t*(1.15+r.x*.75);p.x+=sin(t*.7+r.y*6.28)*.7+t*.45;p.z+=cos(t*.6+r.x*6.28)*.6;p=mod(p-eye,B)-B*.5;gl_Position=vp*vec4(p+eye,1);float w=gl_Position.w;gl_PointSize=clamp((.03+r.z*.035)*px/w,1.3,13.);A=smoothstep(.3,1.4,w)*(1.-smoothstep(11.,17.,length(p)));}`,`in float A;uniform float gu;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;o=vec4(vec3(gu),A*.9*(1.-d*d));}`);
  if(!NYC){NYC=true;for(const[x,z]of NYP)addX(x,z,1,0,0,.5)}}
const nyHaz=()=>{if((AY.yer||AY.kar)&&!NY&&game)nyBuild()};
const nyMesh=u=>{if(NY&&AY.yer){u&&u.kar&&gl.uniform1f(u.kar,0);gl.bindVertexArray(NY.vao);gl.drawArrays(gl.TRIANGLES,0,NY.n)}};
function nyLight(L){if(!AY.kar)return;const k=(1-L.night)*(AY.kar===2?.7:.4),g=v=>v.map((c,i)=>mix(c,[.63,.68,.74][i],k));L.top=g(L.top);L.hor=g(L.hor);L.sunC=L.sunC.map(v=>v*(1-k*.45));if(AY.yer&&L.night>.5)L.sky=L.sky.map(v=>v*1.35)}
function nyDraw(){if(!NY||!AY.kar||YG.s>.25)return;const p=P.sn,u=p.u;gl.enable(gl.BLEND);gl.depthMask(false);gl.useProgram(p.p);gl.uniformMatrix4fv(u.vp,false,view.vp);gl.uniform1f(u.px,cv.height*view.f*.5);gl.uniform1f(u.t,simT%3600);gl.uniform3fv(u.eye,eye);gl.uniform1f(u.gu,mix(1,.62,L.night));gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(vaoL);gl.drawArrays(gl.POINTS,0,(AY.kar===2?5200:1700)*(HAFIF?.6:1)|0);gl.depthMask(true);gl.disable(gl.BLEND)}

/* ================= ŞEHİR HAYATI: trafik ışığı, dolmuş, yağmur, benzin, hasar, pazar, leylek, ses ================= */
const PLO=[],ISK=[],ISL=[],ISE=new Map(),DUR=[],DRE=new Map(),BNZ=[],KMR=[],PZ={c:[-139.5,113],st:[],w:[]};let TMR=null;
const isHal=(l,t=simT)=>{const u=((t+l.j.o-l.g*17)%34+34)%34;return u<13?2:u<15.5?1:u>32.5?3:0},isSaat=(l,t=simT)=>((t+l.j.o-l.g*17)%34+34)%34;
function hayatKur(D){ // harita kurulurken: direkler, çizgiler, duraklar, tamirhane, kemerler
  const IN=new Map();for(const n of RN.values())for(const[m,o]of n.to){const a=IN.get(m);a?a.push([n,o]):IN.set(m,[[n,o]])}
  const RK={trunk:3,secondary:3,tertiary:3,unclassified:1,residential:1,living_street:1},K=hex('#1b1f21'),DR=hex('#3d4547'),st=RG.start,uz=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),cand=[];
  for(const n of RN.values()){const L=(IN.get(n)||[]).filter(([m])=>uz(m.p,n.p)>1),all=[...L];for(const[m,o]of n.to)if(!all.some(e=>e[0]===m))all.push([m,o]);if(all.length<3||all.length>4||L.length<2||all.some(e=>e[1].an))continue;const r=all.map(e=>RK[e[1].t]||0).sort((a,b)=>b-a);if(r[2]<1||r[0]+r[1]+r[2]<7)continue;cand.push([uz(n.p,[st.x,st.z])-all.length*60,n,L])}
  cand.sort((a,b)=>a[0]-b[0]);
  for(const[,n,L]of cand){if(ISK.length>=18||ISK.some(j=>uz(j.n.p,n.p)<95))continue;const j={n,o:ISK.length*7.3,x:n.p[0],z:n.p[1],l:[]},M0=max(...L.map(e=>e[1].w));let ref=null;
    for(const[m0,o]of L.sort((a,b)=>(RK[b[1].t]||0)-(RK[a[1].t]||0))){const S=max(7.5,M0/2+5.6);let m=m0,t=n,acc=uz(m.p,t.p),i=0;
      while(acc<S&&i++<6){const q=(IN.get(m)||[]).filter(e=>e[0]!==t);if(q.length!==1)break;t=m;m=q[0][0];acc+=uz(m.p,t.p)}
      const l=uz(m.p,t.p)||1,tt=max(.4,l-(S-(acc-l))),dx=(t.p[0]-m.p[0])/l,dz=(t.p[1]-m.p[1])/l,A=Math.atan2(dz,dx);if(ref===null)ref=A;const g=abs(sin(A-ref))>.707?1:0;
      const e={j,g,t:tt,x:m.p[0]+dx*tt,z:m.p[1]+dz*tt,dx,dz,w:o.w,y1:o.y||o.t==='trunk',kisa:acc<S-2};if(!ISE.has(m))ISE.set(m,new Map());ISE.get(m).set(t,e);j.l.push(e);ISL.push(e)}
    ISK.push(j);
    for(const e of j.l){const{x,z,dx,dz,w}=e,P=(f,s)=>[x+dx*f-dz*s,z+dz*f+dx*s];let s=w/2+.75;for(let i=0;i<4;i++){const q=P(0,s),r=nearRoad(...q);if(r&&r[0]<.3||inB(...q))s+=i<2?.5:-.45;else break}
      const q=P(0,s),y=ground(...q)+.15;e.px=q[0];e.pz=q[1];e.py=y;e.b=[];
      box(q[0],y-.3,q[1],dx,dz,.065,.065,3.6,DR);box(q[0],y-.1,q[1],dx,dz,.13,.13,.35,DR);
      const kafa=(f,sd,h)=>{const p=P(f,sd);box(p[0],y+h,p[1],dx,dz,.2,.11,1.14,K);box(p[0]+dx*.1,y+h-.07,p[1]+dz*.1,dx,dz,.3,.012,1.28,K);const c=P(f-.118,sd);e.b.push([c[0],y+h+.93,c[1]]);
        for(let i=0;i<3;i++){const v=P(f-.2,sd);box(v[0],y+h+1.05-i*.35,v[1],dx,dz,.13,.1,.02,K)}};
      kafa(0,s,2.5);if(w>=6){const u=e.y1?0:w/4,c=P(0,(s+u)/2);box(q[0],y+3.2,q[1],dx,dz,.055,.055,2.75,DR);box(c[0],y+5.85,c[1],-dz,dx,.05,abs(s-u)/2+.1,.1,DR);kafa(0,u,4.85)}
      // dur çizgisi ve yaya geçidi
      if(!e.kisa){GM=0;const k0=e.y1?-w/2+.3:.25;ribbon([P(.9,k0),P(.9,w/2-.3)],.4,WHITE,5.6,false);for(let u=-w/2+.5;u<w/2-.2;u+=1)ribbon([P(1.9,u),P(4.5,u)],.5,WHITE,5.6,false)}}}
  // duraklar
  const ed=[];for(const[n,e]of mov.E)if((e[1].t==='tertiary'||e[1].t==='secondary')&&!e[1].an){const L=uz(n.p,e[0].p);if(L>26)ed.push([uz(n.p,[st.x,st.z]),n,e[0],e[1],L])}ed.sort((a,b)=>a[0]-b[0]);
  for(const[,n,m,o,L]of ed){if(DUR.length>=16)break;const dx=(m.p[0]-n.p[0])/L,dz=(m.p[1]-n.p[1])/L,t=L*.55,cx=n.p[0]+dx*t,cz=n.p[1]+dz*t,P=(f,s)=>[cx+dx*f-dz*s,cz+dz*f+dx*s],s=o.w/2+1.7,y0=Math.atan2(dz,dx);
    if(DUR.some(d=>uz([d.x,d.z],[cx,cz])<(cos(d.yaw-y0)>0?170:30))||ISK.some(j=>uz([j.x,j.z],[cx,cz])<38)||[[-2,0],[2,0],[-2,1.2],[2,1.2],[0,.5]].some(([a,b])=>{const q=P(a,s+b),r=nearRoad(...q);return inB(...q)||r&&r[0]<.5})||trees.some(q=>abs(q[0]-cx)<9&&abs(q[1]-cz)<9&&q[3]>2&&uz(P(0,s+.4),q)<2.3))continue;
    const q=P(0,s+.55),y=ground(...q)+.12,d={a:n,b:m,x:cx,z:cz,yaw:y0,t,dx,dz,w:o.w,kx:P(0,s-.6)[0],kz:P(0,s-.6)[1],bos:-99,i:DUR.length};DUR.push(d);if(!DRE.has(n))DRE.set(n,new Map());DRE.get(n).set(m,d);
    const c=hex('#2f5d73');for(const f of[-1.5,1.5])for(const b of[1.15,0]){const p=P(f,s+b);box(p[0],y,p[1],dx,dz,.04,.04,2.35,DR)}{const p=P(0,s+.55);box(p[0],y+2.35,p[1],dx,dz,.85,1.75,.09,c);const a=P(0,s+1);box(a[0],y+.42,a[1],dx,dz,.2,1.3,.06,hex('#8a5a34'));const k=P(0,s+1.19);box(k[0],y+.35,k[1],dx,dz,.02,1.5,1.7,hex('#9fb9bf'))}
    const t0=P(2.1,s-.45);box(t0[0],y,t0[1],dx,dz,.035,.035,2.9,DR);for(const g of[1,-1])signs.push({n:'DURAK',x:t0[0]-dx*.05*g,z:t0[1]-dz*.05*g,y:y+2.35,dx:dz*g,dz:-dx*g,w:.95,h:.42})}
  // benzinlikler: haritadaki gerçek yerler
  for(const o of B)if(o.t==='roof'&&o.i?.some(q=>/Akaryak/.test(q[1]))){BNZ.push({x:o.cx,z:o.cz,n:o.i[0][0]});const p=o.poly;let k=0,b=0;p.forEach((a,i)=>{const c=p[(i+1)%p.length],l=uz(a,c);if(l>b)b=l,k=i});const a=p[k],c=p[(k+1)%p.length],dx=(c[0]-a[0])/b,dz=(c[1]-a[1])/b;
    for(const f of[-.22,.22]){const x=o.cx+dx*b*f,z=o.cz+dz*b*f,y=ground(x,z)+.1;box(x,y,z,dx,dz,.7,2.1,.16,hex('#c9c6bd'));for(const e of[-.9,.9]){const X=x+dx*e,Z=z+dz*e;box(X,y+.16,Z,dx,dz,.28,.42,1.55,WHITE);box(X,y+1.71,Z,dx,dz,.3,.45,.28,hex('#b3231d'));for(const g of[-1,1]){box(X-dz*.285*g,y+1.1,Z+dx*.285*g,dx,dz,.01,.3,.4,hex('#27343a'));box(X-dz*.32*g+dx*.33,y+.75,Z+dz*.33+dx*.32*g,dx,dz,.05,.04,.5,K)}}}}
  // tamirhane: yol kenarında boş bir yer
  {const S=[];for(const[n,e]of mov.E){if(!['tertiary','residential','unclassified'].includes(e[1].t)||e[1].an)continue;const L=uz(n.p,e[0].p);if(L<9)continue;const dx=(e[0].p[0]-n.p[0])/L,dz=(e[0].p[1]-n.p[1])/L;for(let t=4;t<L-3;t+=6){const d=uz([n.p[0]+dx*t,n.p[1]+dz*t],[st.x,st.z]);if(d>90&&d<700)S.push([d,n.p[0]+dx*t,n.p[1]+dz*t,dx,dz,e[1].w])}}S.sort((a,b)=>a[0]-b[0]);
   const bad=D.filter(o=>o.k==='a'&&['water','platform','pitch','park','track'].includes(o.t)).map(o=>pts(o.p)),RA=D.filter(o=>o.k==='rail').map(o=>pts(o.p));
   for(const[,x,z,dx,dz,w]of S){const P=(f,s)=>[x+dx*f-dz*s,z+dz*f+dx*s],s0=w/2+4.4;let ok=1,lo=1e9,hi=-1e9;for(let f=-5.2;f<5.3&&ok;f+=1.3)for(let s=w/2+1;s<s0+7.6;s+=1.2){const q=P(f,s),r=nearRoad(...q),g=ground(...q);lo=min(lo,g);hi=max(hi,g);if(inB(...q)||r&&r[0]<.6||hi-lo>1.1||bad.some(p=>inPoly(p,...q))){ok=0;break}}if(!ok)continue;
     const o=P(0,s0+3.4);if(RA.some(p=>p.some((q,i)=>i&&segD([p[i-1],q],...o)[0]<12))||trees.some(q=>q[3]>2&&uz(q,o)<5.6)||cars.some(q=>uz([q[0],q[2]],o)<6)||lamps.some(q=>uz([q[0],q[2]],o)<5))continue;
     const y=lo,W1=hex('#c9c4b6'),b=(f,s,df,ds,h,H,c,al=0)=>{const q=P(f,s);box(q[0],y+h,q[1],dx,dz,ds,df,H,c,al)};const a=s0,d=s0+6.6;b(0,(a+d)/2-1.3,4.8,4.9,-.3,hi-lo+.42,hex('#8f8d86'));const Y=hi-lo+.1;b(0,d,4.6,.12,Y,3.8,W1);for(const g of[-1,1])b(g*4.6,(a+d)/2,.12,3.3,Y,3.8,W1);b(0,(a+d)/2,5,3.9,Y+3.8,.18,hex('#7d8387'));b(0,a-.35,4.72,.1,Y+2.95,.85,hex('#a62b24'));
     b(-3.2,d-.5,1,.3,Y,.95,hex('#a62b24'));b(-.9,d-.45,1.1,.3,Y,.85,hex('#6b4a30'));b(2.9,d-.16,1.2,.03,Y+1.4,1,hex('#3a4d58'));for(const f of[-1.1,1.1]){b(f+1.2,(a+d)/2,.11,.11,Y,2.6,hex('#27568c'));b(f+1.2,(a+d)/2,.1,1.3,Y+.5,.09,hex('#27568c'))}
     for(const[f,s,n]of[[-4,a-.4,4],[-3.35,a-.75,3],[4.1,a-.5,3]])for(let i=0;i<n;i++){const q=P(f,s);lathe(q[0],y+Y+i*.2,q[1],[[.17,0],[.31,.01],[.34,.1],[.31,.19],[.17,.2]],hex('#202224'),12)}
     const q=P(0,a-.47);signs.push({n:'OTO TAMİR',x:q[0],z:q[1],y:y+Y+3.02,dx,dz,w:5.6,h:.7});const t=P(0,w/4);for(let i=trees.length;i--;)if(uz(trees[i],q)<9||uz(trees[i],t)<7)trees.splice(i,1);for(let i=cars.length;i--;)if(uz([cars[i][0],cars[i][2]],q)<7.5)cars.splice(i,1);TMR={x:t[0],z:t[1],n:'Oto tamir',ix:o[0],iz:o[1]};break}}
  // su kemeri ayakları (Selçuk Garı önü) ve leylek yuvaları
  {let x=36,z=-262,n=0;const dx=-.985,dz=-.17;for(let t=0;t<170&&n<9;t+=2){const X=x+dx*t,Z=z+dz*t,r=nearRoad(X,Z);if(KMR.length&&uz([KMR[n-1].x,KMR[n-1].z],[X,Z])<8.4)continue;let ok=!(r&&r[0]<2.2);for(const[a,b]of[[0,0],[-2,-2],[2,-2],[2,2],[-2,2]])if(inB(X+a,Z+b))ok=0;if(!ok)continue;
      const y=ground(X,Z),h=9.2+rnd(n+.3)*3.4,T=y+h;box(X,y-.8,Z,dx,dz,1.35,1.35,h*.62+.8,STONE,ST);box(X,y+h*.62,Z,dx,dz,1.2,1.15,h*.38,BRK,ST);box(X,T,Z,dx,dz,1.28,1.25,.3,MR2,ST);
      for(let i=trees.length;i--;)if(uz(trees[i],[X,Z])<6.2)trees.splice(i,1);
      for(let i=0;i<46;i++){const a=i*2.4,q=.35+.5*rnd(i+n);box(X+cos(a)*q,T+.3+rnd(i*3.1+n)*.42,Z+sin(a)*q,cos(a+1.3),sin(a+1.3),.028,.42+rnd(i+.7)*.3,.05,hex(['#5b4630','#7a6244','#493a2a'][i%3]))}
      const k=KMR[n-1];if(k&&uz([k.x,k.z],[X,Z])<10&&n%3!==0){const l=uz([k.x,k.z],[X,Z]),ty=min(k.T,T)-2.3;arch((k.x+X)/2,ty-l/2+1.3,(k.z+Z)/2,(X-k.x)/l,(Z-k.z)/l,l/2-1.3,.8,.95,BRK)}
      KMR.push({x:X,z:Z,T:T+.6,y:n*1.7});n++}}
  for(const[q,n]of[...BNZ.map(b=>[b,'Benzinlik']),...(TMR?[[TMR,'Oto tamir']]:[]),[{x:PZ.c[0],z:PZ.c[1]},'Cumartesi pazarı']])PLO.push({n,x:q.x,z:q.z});
  mov.filter(v=>v.dol).forEach((v,i)=>{if(!DUR.length)return;const d=DUR[v.ds=i*3%DUR.length];v.a=d.a;v.b=d.b;v.o=d.a.to.find(e=>e[0]===d.b)[1];v.t=i<DUR.length?0:5;v.yaw=null;v.dh=v.ds;drive(v,.001)});
  while(signs.length>128){const i=signs.findIndex(o=>o.n!=='DURAK'&&o.n!=='OTO TAMİR'&&hypot(o.x-st.x,o.z-st.z)>900);signs.splice(i<0?0:i,1)}
}
/* ---------- trafik: kırmızıda durma, öndeki araca uyma, durakta yolcu ---------- */
function hizSinir(v,dt){if(v.x===undefined||v.yaw===null)return 99;let S=99;const fr=g=>sqrt(11*max(0,g)),ob=v.ty==='van'||v.dol?2.9:v.ty==='scoot'?.9:2.2;
  const e=ISE.get(v.a)?.get(v.b);if(e){const k=e.t-v.t-ob+.3;if(k>-1.2){const h=isHal(e);if(h!==2&&!(h===1&&k<v.v*v.v/13))S=min(S,fr(k))}}
  if(v.dol){const d=DRE.get(v.a)?.get(v.b);if(!d)v.dk=null;else if(v.dk!==d&&!d.benim){const k=d.t-v.t;if(k>-1){S=min(S,fr(k-.1));if(k<1.2&&v.v<2){v.db=(v.db??(d.dol=v,7.5))-dt;S=0;if(v.db<=0){v.dk=d;v.db=undefined;d.dol=null;d.bos=simT;d.inen=simT}}}}}
  if(v.gec>simT)return S;const S0=S,c=cos(v.yaw),s=sin(v.yaw);for(const o of mov){if(o===v)continue;const a=o.x-v.x,b=o.z-v.z;if(a>24||a<-24||b>24||b<-24)continue;const f=a*c+b*s;if(f<.4||f>24||abs(-a*s+b*c)>1.55||cos(o.yaw-v.yaw)<.45)continue;const g=f-ob-(o.ty==='van'||o.dol?3:o.ty==='scoot'?1:2.3)-1.1;S=min(S,g<0?0:sqrt(o.v*o.v*.8+11*g))}
  if(S<.3&&S0>.3){v.bk=(v.bk||0)+dt;if(v.bk>30){v.bk=0;v.gec=simT+4}}else v.bk=0;
  return S}
function isikCiz(){if(!game||!ISL.length)return;const V=[];for(const e of ISL){const d=hypot(e.px-eye[0],e.pz-eye[2]);if(d>240||(eye[0]-e.px)*e.dx+(eye[2]-e.pz)*e.dz>1)continue;const h=isHal(e);for(const b of e.b)for(const i of h===3?[0,1]:[h===0?0:h===1?1:2])V.push(b[0]-e.dx*.012,b[1]-i*.34,b[2]-e.dz*.012,e.dx,e.dz,i,e.py)}if(!V.length)return;
  const{p,u}=P.isk,n=V.length/7;gl.useProgram(p);gl.bindVertexArray(HY.iv);gl.bindBuffer(gl.ARRAY_BUFFER,HY.ib);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.DYNAMIC_DRAW);gl.uniformMatrix4fv(u.vp,false,view.vp);gl.uniform3fv(u.sa,view.v.x);gl.uniform3fv(u.yu,view.v.y);gl.uniform1f(u.md,0);gl.drawArraysInstanced(gl.TRIANGLES,0,6,n);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.uniform1f(u.gu,.16+.5*L.night+.2*YG.s);gl.uniform1f(u.md,1);gl.drawArraysInstanced(gl.TRIANGLES,0,6,n);if(YG.i>.15){gl.disable(gl.DEPTH_TEST);gl.uniform1f(u.gu,YG.i*(.05+.4*L.night));gl.uniform1f(u.md,2);gl.drawArraysInstanced(gl.TRIANGLES,0,6,n);gl.enable(gl.DEPTH_TEST)}gl.depthMask(true);gl.disable(gl.BLEND)}
// dolmuş duraktan durağa gider
function dolYol(v){if(!DUR.length)return null;const gec=e=>v.b.to.find(k=>k[0]===e);if(v.yol?.length){const e=gec(v.yol[0]);if(e){v.yol.shift();return e}}
  for(let k=0;k<4;k++){v.dh=((v.dh??v.ds??0)+1)%DUR.length;const d=DUR[v.dh],F=new Map([[v.b,null]]),q=[v.b];for(let i=0;i<q.length&&!F.has(d.a);i++)for(const[m]of q[i].to)if(!F.has(m)&&!(i===0&&m===v.a)){F.set(m,q[i]);q.push(m)}if(!F.has(d.a))continue;const p=[d.b];for(let n=d.a;n&&n!==v.b;n=F.get(n))p.unshift(n);v.yol=p;const e=gec(p[0]);if(e){p.shift();return e}}v.yol=null;return null}
const durakIm=(g,x,y,h,k)=>{g.save();g.translate(x,y);g.rotate(h);g.scale(k,k);g.fillStyle='#1d63b8';g.strokeStyle='#fff';g.lineWidth=1.6;g.beginPath();g.roundRect(-8,-8,16,16,3);g.fill();g.stroke();g.fillStyle='#fff';g.font='700 12px Figtree,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('D',0,.8);g.restore()},dolIm=(g,x,y,a,k)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);g.fillStyle='#ffd23a';g.strokeStyle='#14282d';g.lineWidth=2;g.beginPath();g.roundRect(-10,-5.5,20,11,3);g.fill();g.stroke();g.fillStyle='#14282d';g.fillRect(4,-3.5,3,7);g.restore()};
/* ---------- yağmur ---------- */
const YG={s:0,i:0,z:0};
function yagAdim(dt){YG.z+=dt;const h=AY.yag===2||AY.yag===1&&YG.z%560>200&&YG.z%560<380?1:0;if(h&&!YG.on&&game?.mode==='oyna')say('Yağmur başladı, yollar kaygan.');YG.on=h;YG.s+=clamp(h-YG.s,-dt/7,dt/7);YG.i=clamp(YG.i+(YG.s>.3?dt/14:-dt/45),0,1)}
function yagIsik(L){const k=YG.s*(1-L.night)*.8,g=(v,c)=>v.map((a,i)=>mix(a,c[i],k));if(YG.s<=0)return;L.top=g(L.top,[.33,.37,.41]);L.hor=g(L.hor,[.47,.51,.54]);L.sunC=L.sunC.map(v=>v*(1-YG.s*.86));L.sky=L.sky.map(v=>v*(1-.12*k))}
function yagCiz(){if(!HY||YG.s<.03||!game)return;const{p,u}=P.yg,v=game.me.veh;gl.useProgram(p);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniformMatrix4fv(u.vp,false,view.vp);gl.uniform3fv(u.eye,eye);gl.uniform1f(u.t,simT%1000);gl.uniform1f(u.gu,YG.s);gl.uniform1f(u.ic,game.fp&&v&&!CARS[v.k].bike?2.2:.5);const r=v?[cos(v.yaw)*v.v,sin(v.yaw)*v.v]:[0,0];gl.uniform2f(u.rz,1.2-r[0]*.0,.6);gl.uniform3fv(u.re,L.hor.map(c=>mix(.35,sqrt(c)*1.15,1-L.night*.6)));gl.bindVertexArray(vaoL);gl.drawArrays(gl.LINES,0,2*((HAFIF?1500:3600)*YG.s|0));gl.depthMask(true);gl.disable(gl.BLEND)}
/* ---------- kalıplar ---------- */
let HY=null;
const kalip=f=>{const e=M;M=new Mesh();f();const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,M.b.subarray(0,M.n*28),gl.STATIC_DRAW);[[3,gl.FLOAT,false,0],[3,gl.BYTE,true,12],[4,gl.UNSIGNED_BYTE,true,16],[2,gl.FLOAT,false,20]].forEach(([n,t,z,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,t,z,28,o)});const r={v,n:M.n};M=e;return r};
const kure=(x,y,z,a,b,c,col,al=0,n=10)=>{const q=(i,j)=>{const t=i/n*PI,u=j/n*2*PI,N=[sin(t)*cos(u),cos(t),sin(t)*sin(u)],m=nrm([N[0]/a,N[1]/b,N[2]/c]);M.v(x+N[0]*a,y+N[1]*b,z+N[2]*c,...m,col,al)};for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(const[p,r]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])q(i+p,j+r)};
const flat0=(x,z,y=0)=>ground(x,z)+LKG+y;
function hayatGL(){HY={};const BY=hex('#eeede8'),KR=hex('#1d1e20'),GA=hex('#c43a24');
  HY.kutu=kalip(()=>box(0,-.5,0,1,0,.5,.5,1,[255,255,255],255));
  HY.sem=kalip(()=>{const R=.56,n=8;for(let i=0;i<n;i++){const P=(t,r,y)=>[cos(t*PI/4)*r,y,sin(t*PI/4)*r];const[a,b]=[i,i+1];M.tri(P(a,R*.62,.15),[0,.24,0],P(b,R*.62,.15),[255,255,255],255);M.quad(P(a,R,-.02),P(a,R*.62,.15),P(b,R*.62,.15),P(b,R,-.02),[255,255,255],255)}box(0,-.95,0,1,0,.011,.011,1.24,KR);box(0,-1,0,1,0,.02,.02,.12,hex('#6b4a30'))});
  const govde=()=>{kure(0,0,0,.34,.17,.15,BY);kure(-.3,-.02,0,.2,.07,.1,KR)},boyun=(f)=>{const p=f?[[.28,.05],[.5,.12],[.72,.13]]:[[.26,.07],[.36,.3],[.4,.52]];for(let i=1;i<3;i++){const[a,b]=[p[i-1],p[i]];for(let k=0;k<5;k++)kure(mix(a[0],b[0],k/4),mix(a[1],b[1],k/4),0,.05,.06,.045,BY,0,6)}const h=p[2];kure(h[0]+.03,h[1]+.03,0,.075,.055,.05,BY,0,8);for(let k=0;k<6;k++)kure(h[0]+.1+k*.05,h[1]+.02-k*.008,0,.035,.024-k*.003,.02-k*.002,GA,0,5)};
  HY.dur=kalip(()=>{govde();boyun(0);for(const s of[-.05,.05]){box(0,-.72,s,1,0,.012,.012,.6,GA);box(.05,-.73,s,1,0,.02,.08,.015,GA)}});
  HY.uc=kalip(()=>{govde();boyun(1);for(const s of[-.04,.04])box(-.62,-.06,s,1,0,.012,.26,.02,GA)});
  HY.kan=kalip(()=>{const q=(a,b,c,d,col)=>M.quad(a,b,c,d,col);q([.2,0,.1],[.26,0,.55],[-.02,0,.55],[-.16,0,.1],BY);q([.26,0,.55],[.16,0,1.05],[-.02,0,1],[-.02,0,.55],BY);q([-.02,0,.55],[-.02,0,1],[-.24,0,.95],[-.26,0,.5],KR);q([.16,0,1.05],[-.02,0,1.22],[-.24,0,1.1],[-.12,0,.96],KR);q([-.16,0,.1],[-.02,0,.55],[-.26,0,.5],[-.26,0,.12],KR)});
  // yazı şeritleri
  {const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle='#14283c';g.fillRect(0,0,512,128);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffd23a';g.font='700 52px Figtree,system-ui,sans-serif';g.fillText('SELÇUK · EFES',256,34,490);g.fillStyle='#fff';g.fillText('DOLMUŞ',256,98,490);HY.yt=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,HY.yt);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.activeTexture(gl.TEXTURE0)}
  P.kt=prog(VM+`uniform mat4 vp,Mw;uniform vec3 eye,ren;out vec3 N,X,C;out vec2 T;flat out float yz;uniform float yazi;void main(){vec3 p=(Mw*vec4(a,1)).xyz;gl_Position=vp*vec4(p,1);N=mat3(Mw)*n;X=p-eye;C=c.a>.5?ren:c.rgb;T=vec2(.5-a.z*sign(n.x),.5-a.y);yz=abs(n.x)>.5?yazi:0.;}`,`in vec3 N,X,C;in vec2 T;flat in float yz;out vec4 o;uniform sampler2D tx;`+LIB+`void main(){vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;vec3 c=C;if(yz>.5)c=texture(tx,T).rgb;vec3 l=lit(c,n,length(X));if(yz>.5)l+=c*c*night*.8;o=vec4(tone(l),1);}`);
  P.qkt=prog(VM+`uniform mat4 lp,Mw;void main(){gl_Position=lp*Mw*vec4(a,1);}`,`void main(){}`);
  P.isk=prog(`layout(location=0)in vec3 b;layout(location=1)in vec2 d;layout(location=2)in vec2 k;uniform mat4 vp;uniform vec3 sa,yu;uniform float md;out vec2 U;out vec3 R;void main(){vec2 q=vec2(gl_VertexID==1||gl_VertexID==2||gl_VertexID==4?1.:-1.,gl_VertexID==2||gl_VertexID==4||gl_VertexID==5?1.:-1.);U=q;R=k.x<.5?vec3(1.,.06,.03):k.x<1.5?vec3(1.,.55,.03):vec3(.05,1.,.35);vec3 p=b;if(md<.5)p+=vec3(-d.y,0.,d.x)*q.x*.13+vec3(0.,q.y*.13,0.);else if(md<1.5)p+=(sa*q.x+yu*q.y)*.75;else{p.y=2.*(k.y-.15)-b.y;p+=sa*q.x*.35+yu*q.y*1.9;}gl_Position=vp*vec4(p,1);}`,`in vec2 U;in vec3 R;uniform float md,gu;out vec4 o;void main(){float r=length(U);if(r>1.)discard;if(md<.5)o=vec4(mix(R*1.1+.25*(1.-r),R*.55,smoothstep(.72,1.,r)),1);else o=vec4(R*gu*pow(1.-r,2.2),1);}`);
  P.yg=prog(`uniform mat4 vp;uniform vec3 eye;uniform float t,ic;uniform vec2 rz;out float A;float h(float n){return fract(sin(n*12.9898)*43758.5453);}void main(){int k=gl_VertexID/2;float i=float(k),e=float(gl_VertexID&1);vec3 r=vec3(h(i+.13),h(i*1.7+3.1),h(i*2.3+7.7)),B=vec3(26,15,26);float hz=9.5+r.x*3.;vec3 p=r*B;p.y-=t*hz;p.xz+=rz*t;p=mod(p-eye,B)-B*.5;p+=vec3(rz.x/hz,-1.,rz.y/hz)*e*(.32+.3*r.z);gl_Position=vp*vec4(p+eye,1);float w=gl_Position.w;A=smoothstep(ic,ic+1.2,w)*(1.-smoothstep(7.,13.,length(p)))*(.25+.75*e);}`,`in float A;uniform vec3 re;uniform float gu;out vec4 o;void main(){o=vec4(re,A*.42*gu);}`);
  P.dm=prog(`uniform mat4 vp;uniform vec3 o;uniform float t,px;out float A;void main(){float i=float(gl_VertexID),u=fract(t*.45+i/16.);vec3 p=o+vec3(sin(i*2.4+t)*.45*u+u*1.1,u*1.7,cos(i*3.1+t*.8)*.45*u+u*.4);gl_Position=vp*vec4(p,1);gl_PointSize=clamp((.35+u*1.1)*px/gl_Position.w,2.,180.);A=(1.-u)*smoothstep(0.,.15,u);}`,`in float A;uniform float k;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;o=vec4(vec3(k),A*.15*(1.-d*d));}`);
  HY.iv=gl.createVertexArray();HY.ib=gl.createBuffer();gl.bindVertexArray(HY.iv);gl.bindBuffer(gl.ARRAY_BUFFER,HY.ib);for(const[i,n,o]of[[0,3,0],[1,2,12],[2,2,20]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,28,o);gl.vertexAttribDivisor(i,1)}
  pazarKur()}
const hayatHaz=()=>{if(!HY&&game)hayatGL()};
/* ---------- cumartesi pazarı ---------- */
const GUN=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'],pazarAcik=()=>!!game&&game.gun===6&&hour>=7&&hour<19.5;
function pazarKur(){const TN=['#b3352c','#e9e4d8','#27568c','#d99a2b','#2d6b45'].map(hex),UR=['#c8281e','#e07b1c','#4d8a2c','#e0b71f','#6b2f58','#8a5a2c','#b9c34a','#d9482b'].map(hex),A=[[-117,142.1],[-172,129.2],[-161.9,86.3],[-106.9,99.2]],ux=(A[1][0]-A[0][0])/56.5,uz=(A[1][1]-A[0][1])/56.5,vx=(A[3][0]-A[0][0])/44.1,vz=(A[3][1]-A[0][1])/44.1;let sd=5;const r=()=>(sd=sd*16807%2147483647)/2147483647,ilk=!PZ.st.length;
  HY.pz=kalip(()=>{let n=0;for(const v of[6,11.2,20,25.2,34,39.2])for(let u=6;u<52;u+=5.4){n++;const on=[6,20,34].includes(v)?1:-1,x=A[0][0]+ux*u+vx*v,z=A[0][1]+uz*u+vz*v,y=ground(x,z)+.25;if(inB(x,z))continue;const P=(a,b,h)=>[x+ux*a+vx*b*on,y+h,z+uz*a+vz*b*on],kt=(a,b,da,db,h,H,c)=>{const q=P(a,b,h);box(q[0],q[1],q[2],ux,uz,db,da,H,c)},c1=TN[n%5],c2=TN[1];
      for(const a of[-2.45,2.45])for(const b of[-1.2,1.5])kt(a,b,.03,.03,-.3,b>0?2.9:2.55,hex('#8f9698'));
      for(let i=0;i<6;i++){const a0=-2.65+i*.883,a1=a0+.883,c=n%3?(i%2?c2:c1):c1;M.quad(P(a0,-1.6,2.62),P(a1,-1.6,2.62),P(a1,-2.05,2.25),P(a0,-2.05,2.25),c);M.quad(P(a0,-1.6,2.62),P(a0,1.7,2.25),P(a1,1.7,2.25),P(a1,-1.6,2.62),c)}
      kt(0,-.75,2.35,.62,0,.72,n%2?hex('#3f6f4d'):hex('#6b5a46'));for(let i=0;i<5;i++)for(let k=0;k<2;k++){const a=-1.9+i*.95,b=-1.08+k*.6,h=.72+k*.14,c=UR[(n*3+i+k*2)%8];kt(a,b,.44,.27,h,.2,hex('#a88457'));const m=HAFIF?2:5;for(let j=0;j<m;j++){const q=P(a+(j%2?-.2:.2)*(j<4?1:0),b+(j>1?-.1:.1)*(j<4&&!HAFIF?1:0),h+(j<4?.2:.27));kure(q[0],q[1],q[2],.2,.12,.14,c.map(w=>clamp(w*(.85+r()*.3),0,255)),0,4)}}
      if(ilk){PZ.st.push([x,z]);PZ.w.push([...[P(0,.75,0)[0],P(0,.75,0)[2]],Math.atan2(-vz*on,-vx*on),n],[...[P((r()-.5)*3,-2.3-r()*.8,0)[0],0],Math.atan2(vz*on,vx*on),n+50]);const w=PZ.w[PZ.w.length-1],q=P((r()-.5)*3.4,-2.25-r()*.7,0);w[0]=q[0];w[1]=q[2];const o=gX;addX(x-vx*on*.75,z-vz*on*.75,ux,uz,2.35,0,.65);for(const k of o.values())for(const e of k)if(e.pz===undefined&&e.hw===.65&&e.l===2.35)e.pz=1}}})}
const pzMesh=u=>{if(HY?.pz&&pazarAcik()&&hypot(cam.x-PZ.c[0],cam.z-PZ.c[1])<(u?230:95)){gl.bindVertexArray(HY.pz.v);gl.drawArrays(gl.TRIANGLES,0,HY.pz.n)}};
/* ---------- araç hâli: depo ve hasar ---------- */
const yak=v=>v.yk??1,hsr=v=>v.hs||0,motor=v=>yak(v)>0&&hsr(v)<1,VE={};
function yakitAdim(v,dt,gas){const C=CARS[v.k];if(C.is)return;if(gas&&yak(v)>0){v.yk=max(0,yak(v)-(abs(v.v)/13000+.00022)*dt*(C.bike?.6:1));if(v.yk===0){say('Benzin bitti. Yol yardımı çağırabilirsin.',4)}else if(v.yk<.15&&!v.yu){v.yu=1;say('Benzin azaldı. Göstergeye dokun, en yakın benzinliğe git.',4)}}if(yak(v)>.2)v.yu=0}
function hasar(v,im,hx,hz){if(im<3||v.ht>simT)return;v.ht=simT+.5;const C=CARS[v.k],o=hsr(v);v.hs=min(C.is?.45:1,o+(im-2.2)*.017);if(!C.bike){const l=hypot(hx,hz)||1,c=cos(v.yaw),s=sin(v.yaw),fx=-(hx*c+hz*s)/l,fz=-(-hx*s+hz*c)/l,k=min(C.L*1.52/max(.01,abs(fx)),.9/max(.01,abs(fz)));v.dn=[...(v.dn||[]),[+(fx*k).toFixed(2),0,+(fz*k).toFixed(2),+min(.2,.03+im*.01).toFixed(3)]].slice(-4)}
  if(v.hs>=1)say('Araç bozuldu. Yol yardımı çağır.',4);else if(o<.5&&v.hs>=.5)say('Araç ağır hasarlı, yavaşladı. Tamirciye götür.',4)}
const dent=(u,o)=>{const a=new Float32Array(16);(o||[]).forEach((d,i)=>a.set(d,i*4));u['dn[0]']&&gl.uniform4fv(u['dn[0]'],a);u['dm[0]']&&gl.uniform4fv(u['dm[0]'],a)};
const yakin=(x,z)=>{const m=game.me;let b=null,d=1e9;for(const q of BNZ){const e=hypot(q.x-m.x,q.z-m.z);if(e<d)d=e,b=q}return[b,d]};
function yerIsi(){const m=game.me,v=m.veh;if(!v||CARS[v.k].is||abs(v.v)>1)return null;if(!motor(v))return['Yol yardımı',yardim];if(hsr(v)>.02&&TMR&&(hypot(TMR.x-m.x,TMR.z-m.z)<11||hypot(TMR.ix-m.x,TMR.iz-m.z)<9))return['Tamir ettir',()=>onar(v)];if(yak(v)<.97&&yakin()[1]<22)return['Benzin al',()=>doldur(v)];return null}
const yuv=a=>Math.ceil(a/5)*5,fiyB=v=>yuv((1-yak(v))*(CARS[v.k].bike?180:360)),fiyH=v=>yuv(hsr(v)*(CARS[v.k].bike?450:900));
function doldur(v){const f=fiyB(v),k=min(1,game.money/f);if(k<=0)return say('Paran yok. Önce bir iş bitir.');v.yk=yak(v)+(1-yak(v))*k;pay(-min(f,game.money),k<1?'Paran yettiği kadar benzin aldın.':'Depo doldu.')}
function onar(v){const f=fiyH(v),k=min(1,game.money/f);if(k<=0)return say('Paran yok. Önce bir iş bitir.');v.hs=hsr(v)*(1-k);if(v.hs<.02){v.hs=0;v.dn=null}pay(-min(f,game.money),k<1?'Paran yettiği kadar tamir edildi.':'Araç tamir edildi.')}
function yardim(){const v=game.me.veh;if(!v)return;v.yk=max(yak(v),.25);v.hs=min(hsr(v),.7);pay(-min(150,game.money),'Yol yardımı geldi, araç çalışıyor.')}
function aracPanel(el,row){const v=game.me.veh;if(!v)return panel();const[b,d]=yakin(),git=q=>()=>{if(game.job)return say('Önce elindeki işi bitir ya da bırak.');panel();target({x:q.x,z:q.z,n:q.n})};el('h2',CARS[v.k].n);
  row('Benzin: %'+Math.round(yak(v)*100),b?'En yakın benzinlik: '+b.n+', '+Math.round(d)+' m. Depoyu doldurmak '+lira(fiyB(v)):'','Yolu göster',git(b),!b,1);
  row('Hasar: %'+Math.round(hsr(v)*100),hsr(v)>.02?'Tamir '+lira(fiyH(v)):'Araç sağlam','Tamirciye git',git(TMR),!TMR||hsr(v)<=.02,1);
  row('Yol yardımı','Yolda kalırsan gelir: biraz benzin koyar, aracı yürür hâle getirir. En çok ₺150','Çağır',()=>{panel();yardim()},motor(v))}
/* ---------- kırmızı ışık cezası ---------- */
function kirmizi(v){for(const e of ISL){const a=v.x-e.x,b=v.z-e.z;if(abs(a)>14||abs(b)>14){e.f0=undefined;continue}const f=a*e.dx+b*e.dz+CARS[v.k].L*1.4,s=-a*e.dz+b*e.dx,o=e.f0;e.f0=f;if(o===undefined||o>1||f<=1||f>3||s<(e.y1?-e.w/2:-.3)||s>e.w/2+.5||cos(v.yaw)*e.dx+sin(v.yaw)*e.dz<.7||v.v<1.5||v.si)continue;if(isHal(e)===0&&isSaat(e)>16.5){pay(-min(50,game.money),'Kırmızıda geçtin. Ceza ₺50');beep(300,.3,.1,'square')}}}
/* ---------- adım ve sahne ---------- */
function hayatAdim(dt){const G=game;yagAdim(dt);if(G.mode!=='oyna'){G.sh=undefined;return}if(G.sh!==undefined&&hour<G.sh-12)G.gun=(G.gun+1)%7;G.sh=hour;if(G.me.veh)kirmizi(G.me.veh);const a=pazarAcik();if(a&&!G.pzs&&G.seen&&simT>G.pzt){G.pzs=1;say('Bugün cumartesi: pazar kuruldu, haritada işaretli.',4)}if(!a)G.pzs=0;if(G.pzt===undefined)G.pzt=simT+14;sesAdim(dt)}
const KISI=i=>({kind:HK[i%6],skin:i*7%3,hair:i*3%5,top:i*5%8,bot:i*11%4,beard:i%3,pat:i%3,eye:(i*.37)%1});
function hayatSahne(D,wait,dt){if(!HY)return;const G=game,m=G.me,K=D.kt=[],sem=(x,y,z,yaw,i)=>K.push({k:'sem',W:rig(x,y,z,yaw,0,.06),c:h3(['#22262a','#8e2f3a','#27466f','#22262a','#2d6b5a','#d9b23a'][i%6])}),yg=YG.s>.35,uz=(x,z)=>hypot(x-m.x,z-m.z);G.yg=[];let say1=HAFIF?10:sev<5?14:22;
  const kisi=(i,x,z,yaw,sp,ph,s=1)=>{if(say1--<=0)return;wait(KISI(i),x,z,yaw,sp,ph);if(yg&&s)sem(x+cos(yaw)*.1-sin(yaw)*.16,flat0(x,z,2.02),z+sin(yaw)*.1+cos(yaw)*.16,yaw,i)};
  // karşıya geçenler
  for(const e of ISL){if(e.kisa||uz(e.x,e.z)>75)continue;const u=isSaat(e),W=e.w/2+1.5,T=2*W/1.35,c=floor((simT+e.j.o-e.g*17)/34);for(const k of[0,1]){const id=(c*3+e.x*7+k*11|0)>>>0;if((id>>1)%5===0)continue;const yon=(id+k)%2?1:-1,g=clamp((u-17.4-k*1.1)/T,0,1),s=yon*(g*2-1)*W*-1,f=2.5+k*1.1,x=e.x+e.dx*f-e.dz*s,z=e.z+e.dz*f+e.dx*s,gid=g>0&&g<1;if(u>17.4+T+6&&g>=1)continue;const yw=Math.atan2(-e.dx*yon,e.dz*yon);kisi(id%97,x,z,yw,gid?1.35:0,g*2*W*4.4/1);if(gid)G.yg.push([x,z])}}
  // durak
  for(const d of DUR){if(uz(d.x,d.z)>80)continue;const v=d.dol,g=v?clamp(1-(v.db??0)/7.5,0,1):0,bek=simT-d.bos>20;if(bek)for(const k of[0,1,2]){if((d.i+k)%4===3)continue;const q=clamp(g*2.6-k*.5,0,1);if(q>=1)continue;const sx=d.kx+d.dx*(k*.9-.9),sz=d.kz+d.dz*(k*.9-.9),tx=v?v.x-sin(v.yaw)*1.1+cos(v.yaw)*.9:sx,tz=v?v.z+cos(v.yaw)*1.1+sin(v.yaw)*.9:sz;kisi(d.i*5+k*3,mix(sx,tx,q),mix(sz,tz,q),q>0?Math.atan2(tz-sz,tx-sx):d.yaw-PI/2,q>0?1.2:0,q*9,0)}
    const i=simT-(d.inen??-99);if(i<9)kisi(d.i+40,d.kx-d.dx*(1+i*1.3),d.kz-d.dz*(1+i*1.3),d.yaw+PI,1.3,i*5.7)}
  for(const v of mov)if(v.dol&&uz(v.x,v.z)<130){const a=ground(v.x+cos(v.yaw)*1.8,v.z+sin(v.yaw)*1.8),b=ground(v.x-cos(v.yaw)*1.8,v.z-sin(v.yaw)*1.8),W=rig(v.x,(a+b)/2+LKG,v.z,v.yaw,Math.atan2(a-b,3.6));K.push({k:'kutu',W:mul(W,new Float32Array([.09,0,0,0,0,.34,0,0,0,0,1.36,0,.75,2.72,0,1])),c:[.08,.16,.24],yz:1})}
  dolTabela(K);
  // pazar kalabalığı
  if(pazarAcik()&&uz(...PZ.c)<110){const w=PZ.w.map(q=>[uz(q[0],q[1]),q]).sort((a,b)=>a[0]-b[0]).slice(0,HAFIF?9:sev<5?13:20);for(const[d,q]of w)if(d>.8)kisi(q[3],q[0],q[1],q[2]+sin(simT*.4+q[3])*.25,0,0,0)}
  // şemsiyeli yayalar
  if(yg)for(const q of G.peds){const[x,z]=pedAt(q);if(uz(x,z)<(HAFIF?24:42)){const t=simT*1.25/q[7]+((q[0]*.37+q[2]*.71)%1+1)%1*2,y=q[3]+(t*.5%1<.5?PI:0);sem(x+cos(y)*.1-sin(y)*.16,flat0(x,z,2),z+sin(y)*.1+cos(y)*.16,y,floor(abs(q[0]*3)))}}
  // leylekler
  for(const[i,k]of KMR.entries()){if(uz(k.x,k.z)>240)continue;K.push({k:'dur',W:rig(k.x,k.T+.72,k.z,k.y+sin(simT*.13+i*2)*.9,sin(simT*.5+i)*.06),c:[1,1,1]});if(i%2)K.push({k:'dur',W:rig(k.x+.45,k.T+.68,k.z+.3,k.y+2+sin(simT*.17+i)*.7,-.1+sin(simT*.7+i)*.1),c:[1,1,1]})}
  if(KMR.length&&uz(KMR[3%KMR.length].x,KMR[3%KMR.length].z)<320&&L?.night<.5)for(const i of[0,1,2]){const c=KMR[i*2%KMR.length],r=17+i*8,w=simT*(.24-.04*i)+i*2.1,x=c.x+cos(w)*r,z=c.z+sin(w)*r,y=c.T+7+i*4+sin(simT*.3+i)*1.5,W=rig(x,y,z,w+PI/2,0,-.3),f=(simT*.16+i*.37)%1<.4?sin(simT*7+i)*.55:.1;K.push({k:'uc',W,c:[1,1,1]});for(const s of[1,-1]){const a=f,ca=cos(a),sa=sin(a);K.push({k:'kan',W:mul(W,new Float32Array([1.1,0,0,0,0,1,0,0,0,sa*1.1,ca*1.1*s,0,0,.06,0,1])),c:[1,1,1]})}}
  // silecekler ve duman
  const v=m.veh;if(v&&CS2[CARS[v.k].m]&&(YG.s>.1||YG.i>.5)){const[x0,y0,x1,y1]=CS2[CARS[v.k].m],l=hypot(x1-x0,y1-y0),ux=(x1-x0)/l,uy=(y1-y0)/l,nx=uy,ny=-ux,W=rig(v.x,v.y+LKG,v.z,v.yaw,v.pt||0,v.lean),q=(simT*(YG.s>.6?1:.6))%1,a=.08+1.5*(.5-.5*cos(q*2*PI)),u=l*.86;for(const z of[-.5,.14]){const sa=sin(a),ca=cos(a),B=[ux*sa,uy*sa,ca],T=[ux*ca,uy*ca,-sa],cx=x1-ux*.03+nx*.035+B[0]*u/2,cy=y1-uy*.03+ny*.035+B[1]*u/2;K.push({k:'kutu',W:mul(W,new Float32Array([B[0]*u,B[1]*u,B[2]*u,0,nx*.02,ny*.02,0,0,T[0]*.022,T[1]*.022,T[2]*.022,0,cx,cy,z+B[2]*u/2,1])),c:[.03,.03,.03]})}}
  D.dm=v&&hsr(v)>.55?[v.x+cos(v.yaw)*CARS[v.k].L*1.1,v.y+1.05,v.z+sin(v.yaw)*CARS[v.k].L*1.1]:null}
// ön cam: üst x,y – alt x,y (gen.py ölçüleri)
const CS2={sedan:[.42,1.4,1.06,1.045],taksi:[.42,1.4,1.06,1.045],hatch:[.38,1.415,1,1.06],klasik:[.38,1.36,.88,1],suv:[.44,1.57,1.06,1.18],polis:[.44,1.57,1.06,1.18],van:[1.36,2.34,2.12,1.45],pickup:[.64,1.69,1.25,1.245]};
function hayatCiz(D,lp){if(!HY||!D.kt?.length)return;const{p,u}=lp?P.qkt:P.kt;gl.useProgram(p);if(lp)gl.uniformMatrix4fv(u.lp,false,lp);else{lightU(u);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,HY.yt);gl.uniform1i(u.tx,1);gl.activeTexture(gl.TEXTURE0)}for(const o of D.kt){const h=HY[o.k];gl.uniformMatrix4fv(u.Mw,false,o.W);if(!lp){gl.uniform3fv(u.ren,o.c);gl.uniform1f(u.yazi,o.yz?1:0)}gl.bindVertexArray(h.v);gl.drawArrays(gl.TRIANGLES,0,h.n)}}
function dumanCiz(){const o=game?.draw?.dm;if(!HY||!o||game.fp)return;const{p,u}=P.dm;gl.useProgram(p);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniformMatrix4fv(u.vp,false,view.vp);gl.uniform3fv(u.o,o);gl.uniform1f(u.t,simT%500);gl.uniform1f(u.px,cv.height*view.f*.5);gl.uniform1f(u.k,mix(hsr(game.me.veh||{})>.85?.1:.36,.06,L.night));gl.bindVertexArray(vaoL);gl.drawArrays(gl.POINTS,0,16);gl.depthMask(true);gl.disable(gl.BLEND)}
/* ---------- şehir sesleri: hepsi tarayıcıda üretilir ---------- */
let SS=null;
function sesKur(){const c=au.c,n=c.sampleRate*3,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let k=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;k=k*.86+w*.14;d[i]=w*.35+k*1.3}
  const kat=(tip,f,q)=>{const s=c.createBufferSource(),F=c.createBiquadFilter(),g=c.createGain();s.buffer=b;s.loop=true;F.type=tip;F.frequency.value=f;F.Q.value=q;g.gain.value=0;s.connect(F);F.connect(g);g.connect(c.destination);s.start(0,Math.random()*2);return{F,g}};SS={yag:kat('highpass',900,.4),yer:kat('bandpass',420,.5),kah:kat('bandpass',480,1.1),kah2:kat('bandpass',820,2),tren:kat('lowpass',130,1),sehir:kat('lowpass',260,.3),t:0,m:4,c:0}}
const kay=(f0,f1,t,v,w='sine',d=0)=>{const c=au.c,o=c.createOscillator(),g=c.createGain(),n=c.currentTime+d;o.type=w;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+t);g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+t*.18);g.gain.exponentialRampToValueAtTime(.0004,n+t);o.connect(g);g.connect(c.destination);o.start(n);o.stop(n+t+.02)};
let KFE=null;
function sesAdim(dt){if(!au)return;if(!SS)sesKur();const G=game,m=G.me,t=au.c.currentTime,K=G.mute||G.panel?0:1,ic=m.veh&&!CARS[m.veh.k].bike?.55:1,al=(s,v,h=.5)=>s.g.gain.setTargetAtTime(v*K*ic,t,h);KFE??=names.filter(n=>/Kafe|Restoran/.test(n.c));
  al(SS.yag,YG.s*.05);al(SS.yer,YG.s*.045);const gun=hour>6.5&&hour<23;let kd=1e9;for(const n of KFE)kd=min(kd,hypot(n.x-m.x,n.z-m.z));if(pazarAcik())kd=min(kd,hypot(PZ.c[0]-m.x,PZ.c[1]-m.z)-22);const kk=gun?clamp(1-kd/34,0,1)**1.5:0;
  if((SS.c-=dt)<0){SS.c=.14+Math.random()*.2;const q=Math.random();SS.kah.F.frequency.setTargetAtTime(330+q*330,t,.06);SS.kah2.F.frequency.setTargetAtTime(700+Math.random()*700,t,.05);SS.kv=.35+.65*Math.random();al(SS.kah,kk*.12*SS.kv,.05);al(SS.kah2,kk*.05*SS.kv,.05);if(K&&kk>.15&&Math.random()<.07){beep(2500+Math.random()*900,.09,.018*kk);if(Math.random()<.5)beep(3100,.07,.012*kk,'sine',.09)}}
  al(SS.sehir,gun?.03:.012,1);
  if(rail){const q=railAt(rail.s),d=hypot(q[0]-m.x,q[1]-m.z),k=clamp(1-d/240,0,1)**2;al(SS.tren,k*.5*min(1,rail.v/8),.3);if(d<650&&rail.w<=0&&rail.v>4&&!(SS.dz>simT)&&hypot(q[0]-RG.gar[0],q[1]-RG.gar[1])<330){SS.dz=simT+80;if(K){const v=.05*clamp(1.2-d/650,.15,1);for(const[a,s]of[[0,.7],[.95,1.5]])for(const f of[311,370,466])beep(f,s,v*ic,'triangle',a)}}}
  if((SS.m-=dt)<0){SS.m=7+Math.random()*13;if(K&&gun&&hour<20&&YG.s<.3){const v=.014*ic*(.5+Math.random()*.5),n=2+floor(Math.random()*4),f=1150+Math.random()*350;for(let i=0;i<n;i++)kay(f*(1.15-i*.02),f*.72,.24,v*(1-i*.12),'sawtooth',i*.3)}}
  if(KMR.length&&K&&!(SS.l>simT)){let d=1e9;for(const k of KMR)d=min(d,hypot(k.x-m.x,k.z-m.z));if(d<55){SS.l=simT+11+Math.random()*14;for(let i=0;i<26;i++)beep(620+i*9,.025,.05*(1-d/60)*ic,'square',i*.055)}}}

/* ================= DOLMUŞ ŞOFÖRLÜĞÜ ================= */
const DUCRET=25,DKOL=14,dolAd=d=>d.ad??=(()=>{for(let R=0;R<40;R+=8)for(let i=0;i<8;i++){const r=nearRoad(d.x+cos(i*.785)*R,d.z+sin(i*.785)*R);if(r?.[3].n)return r[3].n}return'Selçuk'})();
function dolRota(x,z,d){const s=segD([d.a.p,[d.x,d.z]],x,z);if(s[0]<7)return{p:[[x,z],[d.x,d.z]],L:hypot(d.x-x,d.z-z)};const r=route(x,z,...d.a.p),e=hypot(d.x-d.a.p[0],d.z-d.a.p[1]);r.p.push([d.x,d.z]);return{p:r.p,L:r.L+e}}
function dolHat(){const m=game.me,Y=(x,z,L)=>L.map(d=>[hypot(d.x-x,d.z-z),d]).sort((a,b)=>a[0]-b[0]);const ilk=Y(m.x,m.z,DUR).slice(0,4).map(q=>[dolRota(m.x,m.z,q[1]).L,q[1]]).sort((a,b)=>a[0]-b[0])[0];if(!ilk||ilk[0]>2600)return null;const H=[ilk[1]];
  while(H.length<6){const s=H[H.length-1],c=Y(s.x,s.z,DUR.filter(d=>!H.includes(d)&&!H.some(h=>hypot(h.x-d.x,h.z-d.z)<90))).slice(0,8).map(q=>[dolRota(s.x,s.z,q[1]).L,q[1]]).filter(q=>q[0]>260).sort((a,b)=>a[0]-b[0]);if(!c.length)break;H.push(c[0][1])}return H.length>2?H:null}
function dolBasla(){const G=game,H=dolHat();if(!H)return say('Yakında durak yok. Selçuk merkeze gel.',4);let v=G.own.find(o=>o.k==='dolmus');if(!v){v={k:'dolmus',v:0,steer:0,spin:0,lean:0,yk:1,hs:0,dn:null};G.own.push(v);callCar(v)}v.hs=0;v.dn=null;
  G.job={t:'dolmus',s:2,hit:0,h0:0,H,i:0,yol:0,top:0,kas:0,mem:100,faz:'git',q:[],soru:null,mb:null,a:{},b:{}};dolHedef();if(G.me.veh!==v)say('Dolmuşun yakınında. Bin, ilk durağa git.',4)}
function dolHedef(){const j=game.job,d=j.H[j.i];for(const q of DUR)q.benim=q===d;d.bos=-99;j.faz='git';target({x:d.x-d.dz*(d.w/4),z:d.z+d.dx*(d.w/4),dur:d,n:dolAd(d)});j.mbT=j.yol>0&&Math.random()<.65?simT+5+Math.random()*9:1e9}
const dolSoz=(t,m=0,s=3)=>{const j=game.job;j.mem=clamp(j.mem+m,0,100);say(t,s)};
function dolSor(){const j=game.job,q=j.q.shift();if(!q){j.soru=null;return}const f=q*DUCRET,P=[50,100,200].filter(b=>b>f),tam=Math.random()<.25;j.top+=q;if(tam||!P.length){j.kas+=f;j.soru={bekle:1.1};say('Parayı tam verdi.',1.2);beep(900,.08);return}
  const v=pickR(P),u=v-f,S=new Set([u]);for(const e of[10,-10,25,-25,5,-5,50].sort(()=>Math.random()-.5))if(S.size<3&&u+e>0&&u+e<v)S.add(u+e);j.soru={f,v,u,q,t:14,o:[...S].sort((a,b)=>a-b)};dolKart()}
function dolKart(){const j=game.job,s=j?.soru,e=$g('#pu');e.hidden=!s?.o;if(e.hidden)return;e.innerHTML='';const p=document.createElement('p');p.textContent=s.q+' kişi '+lira(s.v)+' uzattı. Ücret '+lira(s.f)+'. Üstü kaç?';const b=document.createElement('div');for(const o of s.o){const q=document.createElement('button');q.textContent=lira(o);q.onclick=()=>dolVer(o);b.append(q)}e.append(p,b)}
function dolVer(o){const j=game.job,s=j?.soru;if(!s?.o)return;j.kas+=s.v-o;if(o===s.u){dolSoz('Üstü tamam, sağ ol kaptan.',2,1.6);ding()}else if(o<s.u){dolSoz('Kaptan, eksik verdin!',-9,2);beep(200,.3,.1,'square')}else{dolSoz('Fazla verdin, yolcu cebine attı.',0,2);beep(260,.25,.1,'square')}j.soru={bekle:.9};dolKart()}
function dolAdim(dt){const G=game,j=G.job,m=G.me,v=m.veh?.k==='dolmus'?m.veh:null,d=j.H[j.i],son=j.i===j.H.length-1;if(j.hit>j.h0){j.h0=j.hit;if(j.yol)dolSoz('Yavaş kaptan, düşeceğiz!',-8,2)}
  if(j.faz==='git'){if(!v)return;const u=hypot(d.x-m.x,d.z-m.z);
    if(u<10&&abs(v.v)<.8){j.faz='dur';j.ft=0;j.mb=null;const inen=son?j.yol:min(j.yol,floor(Math.random()*3)*(j.i>1?1:j.i?.5:0)|0),bin=son?0:min(DKOL-(j.yol-inen),1+floor(Math.random()*4));j.yol+=bin-inen;j.in=inen;j.q=[];for(let n=bin;n>0;){const k=min(n,Math.random()<.3?2:1);j.q.push(k);n-=k}d.dol={x:v.x,z:v.z,yaw:v.yaw,db:bin?7.5:0};d.bos=bin?-99:simT;if(inen){d.inen=simT;say(son?'Son durak, herkes iniyor.':inen+' kişi indi.',2.5)}else if(bin)say('Yolcular biniyor.',2);beep(700,.1);beep(560,.14,.1,'sine',.12);return}
    if(!j.mb&&simT>j.mbT&&u>120&&v.v>4&&!ISK.some(k=>hypot(k.x-m.x,k.z-m.z)<32)){j.mb={t:15};j.mbT=1e9;say('Kaptan, müsait bir yerde inecek var!',4);beep(760,.12);beep(760,.12,.12,'sine',.18)}
    if(j.mb){j.mb.t-=dt;if(abs(v.v)<.7){j.mb=null;j.yol--;const c=cos(v.yaw),s=sin(v.yaw);G.after={ch:YOLCU(),x:v.x-s*2.1+c,z:v.z+c*2.1+s,t:9};dolSoz('İyi günler kaptan, hayırlı işler!',4)}else if(j.mb.t<0){j.mb=null;dolSoz('Kaptan, geçtin ya!',-10)}}
    return}
  j.ft+=dt;if(d.dol&&d.dol.db!==undefined)d.dol.db=max(0,7.5-j.ft*1.9);const s=j.soru;
  if(v&&abs(v.v)>2.2){if(s?.o){j.kas+=s.v-0;j.kas-=s.u;dolSoz('Kaptan, para üstümü vermedin!',-10)}else if(j.ft<2.5)dolSoz('Yolcular binene kadar bekle.',-4,2);for(const q of j.q){j.kas+=q*DUCRET;j.top+=q}j.q=[];j.soru=null;dolKart();return bitti()}
  if(s){if(s.o){if((s.t-=dt)<0){j.mem=max(0,j.mem-5);s.t=12;say('Hızlı ol, yol boş değil!',1.6)}}else if((s.bekle-=dt)<0)dolSor()}else if(j.q.length&&j.ft>1.4)dolSor();else if(!j.q.length&&j.ft>3)bitti();
  function bitti(){d.dol=null;d.bos=simT;if(++j.i<j.H.length){dolHedef();return}for(const q of DUR)q.benim=0;const pr=Math.round(j.kas*.6*j.mem/100/5)*5;G.ds={top:j.top,kas:j.kas,pr,mem:Math.round(j.mem)};G.job=null;target(null);jobCard();G.done++;pay(j.kas+pr,'Hat bitti!');panel('dolson')}}
function dolKaldir(){const G=game,v=G.own.find(o=>o.k==='dolmus');for(const q of DUR){if(q.benim){q.benim=0;if(q.dol&&!mov.includes(q.dol))q.dol=null}}$g('#pu').hidden=true;if(!v)return;if(G.me.veh===v){v.v=0;exitCar(1)}G.own.splice(G.own.indexOf(v),1)}
function dolBirak(j){for(const s of[j])if(s.kas>0)pay(s.kas,'Topladığın parayı aldın.');dolKaldir()}
function dolSonPanel(el,row){const s=game.ds;el('h2','Hat bitti!');el('p',s.top+' yolcu taşıdın. Yolcuların %'+s.mem+' memnun.');const e=$g('#pn'),sat=(a,b)=>{const r=el('div','',e,'sat'),d=el('div',a,r);el('b',b,r)};sat('Yolculardan toplanan',lira(s.kas));sat('Memnuniyet primi',lira(s.pr));const b=el('div','',e,'bar');el('button','Bir tur daha',b,'b a').onclick=()=>{panel();dolBasla()};el('button','Bitir',b,'b').onclick=()=>{panel();dolKaldir()}}
const dolTabela=(K)=>{for(const o of game.own)if(o.k==='dolmus'&&o.on)K.push({k:'kutu',W:mul(rig(o.x,o.y+LKG,o.z,o.yaw,o.pt||0,o.lean||0),new Float32Array([.09,0,0,0,0,.34,0,0,0,0,1.36,0,.75,2.72,0,1])),c:[.08,.16,.24],yz:1})};
/* ================= RADYO: müzik oyunun içinde üretilir, telif yok ================= */
const RADAD=['Radyo kapandı.','Radyo: Ege FM','Radyo: Şehir FM','Radyo: Gece FM'];
function radyoUret(n){const R=22050,f=m=>440*2**((m-69)/12);let sd=7;const r=()=>(sd=sd*16807%2147483647)/2147483647*2-1,bar=n===1?1.98:n===2?60/112*4:60/78*4,NB=8,N=Math.round(bar*NB*R),x=new Float32Array(N);
  const koy=(t,d,g,s)=>{const i0=Math.round(t*R),L=Math.round(d*R);for(let i=0;i<L;i++)x[(i0+i)%N]+=g*s(i/R,i)};
  const tel=(t,m,g,d=.9,y=.5)=>{const P=Math.max(2,Math.round(R/f(m))),b=new Float32Array(P);let o=0;for(let i=0;i<P;i++){o=o*(1-y)+r()*y;b[i]=o*1.6}koy(t,d,g,(q,i)=>{const k=i%P,v=b[k];b[k]=.4975*(v+b[(k+1)%P]);return v*Math.min(1,(d-q)*14)})};
  const davul=(t,g,a=52,b=70)=>koy(t,.34,g,q=>Math.sin(2*Math.PI*(a*q+b/30*(1-Math.exp(-q*30))))*Math.exp(-q*11)),tek=(t,g,k=42)=>{let h=0;koy(t,.16,g,q=>{const w=r(),v=w-h;h=w;return v*Math.exp(-q*k)})},bas=(t,m,d,g)=>koy(t,d,g,q=>{const p=2*Math.PI*f(m)*q;return Math.tanh(1.6*Math.sin(p)+.35*Math.sin(2*p))*Math.min(1,q*90)*Math.min(1,(d-q)*18)});
  const ped=(t,A,d,g)=>{for(const[k,m]of A.entries())koy(t,d,g,q=>{const p=2*Math.PI*f(m)*q;return(Math.sin(p+k)+.45*Math.sin(p*1.004)+.18*Math.sin(p*2))*Math.min(1,q*3)*Math.min(1,(d-q)*3)})};
  if(n===1){const e=bar/9,M=[[74,0,75,78,0,79,78,75,74],[79,0,78,75,0,78,75,74,72],[74,0,75,78,0,79,81,0,79],[78,75,0,74,72,0,74,0,0],[81,0,82,81,79,0,78,0,79],[78,0,79,78,75,0,74,75,78],[79,78,75,78,75,74,75,74,72],[70,0,72,74,0,75,74,0,0]],K=[50,50,50,48,55,50,48,50];
    for(let b=0;b<NB;b++){const t=b*bar;for(let i=0;i<9;i++){const m=M[b][i];if(m){tel(t+i*e,m-12,.34,1.1,.62);tel(t+i*e+.008,m,.13,.7,.8)}}for(const i of[0,2,4,6])tel(t+i*e,K[b],.2,1.2,.35);davul(t,.55);davul(t+4*e,.38);davul(t+6*e,.44);for(const i of[2,3,5,7,8])tek(t+i*e,.07+.05*(i===7));bas(t,K[b]-12,e*3.6,.11);bas(t+4*e,K[b]-12,e*1.8,.09);bas(t+6*e,K[b]-5,e*2.6,.09)}}
  else{const q=bar/4,A=n===2?[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]:[[62,65,69,72],[59,65,67,74],[60,64,67,71],[57,60,64,67]],B=n===2?[33,41,36,43]:[38,43,36,33],M=n===2?[76,0,74,72,0,72,74,0,72,0,69,0,72,74,0,0, 76,0,79,76,0,74,72,0,74,0,71,0,67,0,69,71]:[0,0,77,0,0,76,0,0,74,0,0,0,72,0,0,0, 0,0,76,0,0,74,0,71,0,0,67,0,0,0,0,0];
    for(let b=0;b<NB;b++){const t=b*bar,k=b%4,a=A[k];ped(t,a,bar*.98,n===2?.022:.03);for(let i=0;i<4;i++){if(n===2){davul(t+i*q,.6);if(i%2)tek(t+i*q,.3,24);tek(t+(i+.5)*q,.12,60);bas(t+(i+.5)*q,B[k],q*.42,.17);bas(t+(i+.75)*q,B[k]+12,q*.2,.1)}else{if(i===0||i===2)davul(t+(i+(i?.5:0))*q,.5,46,40);if(i%2)tek(t+i*q+.012,.2,20);tek(t+i*q,.05,70);tek(t+(i+.62)*q,.035,80)}}
      if(n===3){bas(t,B[k],q*1.6,.16);bas(t+2.5*q,B[k]+(k%2?7:12),q*1.1,.11)}for(let i=0;i<8;i++){const m=M[(b%4%2)*16/1/2*1+i+(b%2?0:0)+(b%4>1?8:0)]||0;if(m)tel(t+i*q/2+(n===3&&i%2?.03:0),m-(n===3?12:0),n===2?.24:.26,n===2?.5:1.3,n===2?.7:.3)}
      if(n===2)for(let i=0;i<8;i++)tel(t+i*q/2+q/4,a[i%3]+12,.07,.3,.8)}if(n===3){let h=0;for(let i=0;i<N;i++){h=h*.9+r()*.1;x[i]+=h*.02+(Math.abs(r())>.9997?r()*.09:0)}}}
  let p=0;for(const v of x)p=Math.max(p,Math.abs(v));for(let i=0;i<N;i++)x[i]=Math.tanh(x[i]/p*1.5)*.8;return x}
const RAD={n:+oku('ec-radyo')||0,b:{}};
function radyoDeg(){RAD.n=(RAD.n+1)%4;yazK('ec-radyo',RAD.n);say(RADAD[RAD.n],1.8);sound();beep(1200,.05,.06)}
function radyoAdim(){if(!au)return;const v=game.me.veh,n=game.mode==='oyna'&&!game.mute&&v&&!CARS[v.k].bike?RAD.n:0,t=au.c.currentTime;if(RAD.c!==n){if(RAD.s){const s=RAD.s;RAD.g.gain.setTargetAtTime(0,t,.08);s.stop(t+.5);RAD.s=null}RAD.c=n;if(n){const git=()=>{if(RAD.c!==n||RAD.s)return;const s=au.c.createBufferSource(),g=au.c.createGain();s.buffer=RAD.b[n];s.loop=true;g.gain.value=0;s.connect(g);g.connect(au.c.destination);s.start();RAD.s=s;RAD.g=g};if(RAD.b[n])git();else setTimeout(()=>{const x=radyoUret(n),b=au.c.createBuffer(1,x.length,22050);b.copyToChannel(x,0);RAD.b[n]=b;git()},30)}}
  if(RAD.s)RAD.g.gain.setTargetAtTime(game.panel?.05:.16,t,.15)}

/* ================= OYUN: yürü, sür, taksi ve kurye ================= */
let game=null;
let dik=false;const loc=(x,y)=>dik?[y,innerWidth-x]:[x,y];
function layout(){const a=$('app'),w=innerWidth,h=innerHeight;dik=h>w;Object.assign(a.style,dik?{position:'fixed',left:'0',top:'0',width:h+'px',height:w+'px',transformOrigin:'0 0',transform:`translateX(${w}px) rotate(90deg)`}:{position:'fixed',left:'0',top:'0',width:w+'px',height:h+'px',transform:'none'});document.body.classList.toggle('kucuk',min(w,h)<560);ask()}
const LKG=.187,wrapA=a=>a-2*PI*Math.round(a/2/PI),h3=h=>hex(h).map(v=>v/255);
const KINDS=[['m1','Erkek','Gömlek, pantolon'],['m2','Erkek','Tişört, şort'],['m3','Erkek','Uzun kollu'],['w1','Kadın','Bluz, kot'],['w2','Kadın','Elbise'],['w3','Kadın','Pardösü, başörtüsü']];
const PAL={skin:['#f0c9ab','#e2b48f','#cc9870','#a97450','#7d5236'],hair:['#1c1512','#3a2618','#6b4527','#a8783f','#8c8a86','#8e2f22'],top:['#f0efe9','#23282b','#b3352c','#27568c','#2d6b45','#e0a526','#80546e','#7fa7b8'],bot:['#33476a','#22242a','#94836a','#5c5e5a','#6b2f2a','#d8d2c4'],scarf:['#d9c7a8','#27466f','#8e2f3a','#2d6b5a','#3a3a40','#c98a9a']};
const LBL={skin:'Ten',hair:'Saç',top:'Üst',bot:'Alt',scarf:'Örtü'};
const CARS={
  taksi:{n:'Taksi',m:'taksi',c:[.96,.74,.08],v:36,a:5.6,p:0,wb:2.72,L:1.5,taxi:1},
  moto:{n:'Motosiklet',m:'moto',c:h3('#1f6f78'),v:34,a:7.5,p:0,wb:1.34,L:.55,bike:1},
  hatch:{n:'Hatchback',m:'hatch',c:h3('#27568c'),v:39,a:6,p:6000,wb:2.54,L:1.25},
  klasik:{n:'Klasik sedan',m:'klasik',c:[.93,.93,.91],v:38,a:5.4,p:4000,wb:2.43,L:1.4},
  scoot:{n:'Kurye scooter’ı',m:'scoot',c:h3('#e5216b'),v:27,a:7,p:3000,wb:1.34,L:.55,bike:1,big:1,kutu:1},
  polis:{n:'Trafik polisi aracı',m:'polis',c:[.94,.95,.96],v:50,a:8,p:12000,wb:2.65,L:1.42,off:20,siren:1},
  moto2:{n:'Hızlı motosiklet',m:'moto',c:h3('#b3231d'),v:50,a:11,p:9000,wb:1.34,L:.55,bike:1},
  suv:{n:'SUV',m:'suv',c:h3('#f0f0ec'),v:42,a:6.5,p:15000,wb:2.65,L:1.4,off:19},
  van:{n:'Minibüs',m:'van',c:h3('#e9e9e4'),v:33,a:4.6,p:18000,wb:3.7,L:2,big:1},
  dolmus:{n:'Dolmuş',m:'van',c:[.95,.95,.93],v:24,a:4.8,p:0,wb:3.7,L:2,is:1},
  pickup:{n:'Pikap',m:'pickup',c:h3('#3c4a3d'),v:38,a:5.8,p:22000,wb:3.22,L:1.8,off:17,big:1}};
const lira=v=>'₺'+Math.round(v).toLocaleString(EN?'en-US':'tr-TR');
const SAVE='selcuk-oyun-1',readSave=()=>{try{return JSON.parse(localStorage.getItem(SAVE))}catch(e){return null}},store=()=>{if(!game||game.mode!=='oyna')return;const m=game.me;try{localStorage.setItem(SAVE,JSON.stringify({ch:game.ch,money:game.money,own:game.own.map(v=>v.k).filter(k=>!CARS[k].is),ar:Object.fromEntries(game.own.map(v=>[v.k,[+yak(v).toFixed(3),+hsr(v).toFixed(3),v.dn||0]])),hour,done:game.done,x:m.x,z:m.z}))}catch(e){}};

/* ---------- çarpışma ---------- */
const gX=new Map();let gxOk=false;
const addX=(x,z,dx,dz,l,r,hw)=>{const o={x,z,dx,dz,l,r,hw},R=l+max(r,hw||0)+.1;for(let i=floor((x-R)/8);i<=floor((x+R)/8);i++)for(let j=floor((z-R)/8);j<=floor((z+R)/8);j++){const k=i*8192+j,a=gX.get(k);a?a.push(o):gX.set(k,[o])}};
function buildX(){if(gxOk)return;gxOk=true;
  for(const q of cars)addX(q[0],q[2],cos(q[3]),sin(q[3]),1.35,.86);for(const t of trees)if(t[3]>2.4)addX(t[0],t[1],1,0,0,.24);for(const q of lamps)addX(q[0],q[2],1,0,0,.12);for(const q of bench)addX(q[0],q[2],1,0,0,.42);
  for(const b of REC)b.length===3?addX(b[0],b[1],1,0,0,b[2]):addX(b[0],b[1],b[2],b[3],b[5],0,b[4]);REC.length=0}
function capPush(o,x,z,r,out){const a=x-o.x,b=z-o.z,u=a*o.dx+b*o.dz,w=-a*o.dz+b*o.dx;
  if(o.hw!==undefined){const cu=clamp(u,-o.l,o.l),cw=clamp(w,-o.hw,o.hw);let du=u-cu,dw=w-cw,d=hypot(du,dw);if(d>=r)return;if(d<1e-4){const eu=o.l-abs(u),ew=o.hw-abs(w);if(eu<ew){du=(u<0?-1:1)*(eu+r);dw=0}else{dw=(w<0?-1:1)*(ew+r);du=0}}else{const k=(r-d)/d;du*=k;dw*=k}out[0]+=du*o.dx-dw*o.dz;out[1]+=du*o.dz+dw*o.dx;out[2]=1;return}
  const cu=clamp(u,-o.l,o.l),du=u-cu,d=hypot(du,w)||1e-3,R=r+o.r;if(d>=R)return;const k=(R-d)/d,pu=du*k,pw=w*k;out[0]+=pu*o.dx-pw*o.dz;out[1]+=pu*o.dz+pw*o.dx;out[2]=1}
function pushOut(x,z,r,self){const out=[0,0,0],seen=new Set();
  for(const[a,b]of[[0,0],[-r,-r],[r,-r],[r,r],[-r,r]])for(const o of gB.get(ck(x+a,z+b))||[]){if(seen.has(o)||o.t==='roof')continue;seen.add(o);const p=o.q;let m=1e9,qx,qz;for(let i=0,j=p.length-1;i<p.length;j=i++){const s=segD([p[j],p[i]],x,z);if(s[0]<m)m=s[0],qx=s[1],qz=s[2]}
    const ins=inPoly(p,x,z);if(!ins&&m>=r)continue;const d=m||1e-3,k=ins?-(m+r)/d:(r-m)/d;out[0]+=(x-qx)*k;out[1]+=(z-qz)*k;out[2]=1}
  const road=nearRoad(x,z),onR=road&&road[0]<-.4;for(const o of gX.get(floor(x/8)*8192+floor(z/8))||[])if(!(onR&&o.hw!==undefined)&&!(o.pz&&!pazarAcik()))capPush(o,x,z,r,out);
  if(game){for(const v of game.own)if(v!==self&&v.on&&abs(v.x-x)<5&&abs(v.z-z)<5)capPush({x:v.x,z:v.z,dx:cos(v.yaw),dz:sin(v.yaw),l:CARS[v.k].L,r:CARS[v.k].bike?.3:.88},x,z,r,out);
    for(const v of mov)if(abs(v.x-x)<5&&abs(v.z-z)<5)capPush({x:v.x,z:v.z,dx:cos(v.yaw),dz:sin(v.yaw),l:v.ty==='scoot'?.55:1.35,r:v.ty==='scoot'?.35:.88},x,z,r,out);
    if(rail)for(let i=0;i<4;i++){const s=rail.s-30+i*19.6,q=railAt(s-9),e=railAt(s+9),l=hypot(e[0]-q[0],e[1]-q[1])/2||1,c={x:(q[0]+e[0])/2,z:(q[1]+e[1])/2,dx:(e[0]-q[0])/2/l,dz:(e[1]-q[1])/2/l,l,r:1.5};if(hypot(c.x-x,c.z-z)<14)capPush(c,x,z,r,out)}}
  return out}

/* ---------- yol ağı ---------- */
let NET=null;
function net(){if(NET)return NET;const all=[...RN.values()],un=new Map(all.map(n=>[n,[]]));for(const n of all)for(const[m]of n.to){un.get(n).push(m);un.get(m).push(n)}
  const seen=new Set();let best=[];for(const n of all)if(!seen.has(n)){const c=[n];seen.add(n);for(let i=0;i<c.length;i++)for(const m of un.get(c[i]))if(!seen.has(m)){seen.add(m);c.push(m)}if(c.length>best.length)best=c}
  const E=new Map();best.forEach(n=>{for(const e of n.to){const k=floor(n.p[0]/100)+','+floor(n.p[1]/100);E.has(k)?E.get(k).push([n,e]):E.set(k,[[n,e]])}});return NET={N:best,ok:new Set(best),un,E}}
const nearN=(x,z)=>net().N.reduce((m,n)=>{const d=(n.p[0]-x)**2+(n.p[1]-z)**2;return d<m[0]?[d,n]:m},[1e18,null])[1];
const inNet=n=>n&&net().ok.has(n);
function ends(x,z){const r=nearRoad(x,z);if(r&&r[0]<25){const q=r[3].q;let m=1e9,k=1;for(let i=1;i<q.length;i++){const d=segD([q[i-1],q[i]],x,z)[0];if(d<m)m=d,k=i}const E=[RN.get(nk(q[k-1])),RN.get(nk(q[k]))].filter(inNet);if(E.length)return E.map((n,i)=>[n,hypot(n.p[0]-x,n.p[1]-z)+(r[3].y&&E.length>1?0:0)])}const n=nearN(x,z);return[[n,hypot(n.p[0]-x,n.p[1]-z)]]}
function route(x,z,X,Z,foot){const S=ends(x,z),T=new Map(ends(X,Z)),D=new Map(S),F=new Map(),H=[];let b=null,bd=1e18;if(S.some(([n])=>T.has(n))&&hypot(X-x,Z-z)<60&&S.filter(([n])=>T.has(n)).length>1)return{p:[[x,z],[X,Z]],L:hypot(X-x,Z-z)};
  const push=q=>{let i=H.push(q)-1;while(i){const p=i-1>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p}},pop=()=>{const r=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let c=2*i+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[i][0]<=H[c][0])break;[H[c],H[i]]=[H[i],H[c]];i=c}}return r};
  for(const[n,d]of S)push([d,n]);while(H.length){const[d,n]=pop();if(d>bd)break;if(T.has(n)&&d+T.get(n)<bd){bd=d+T.get(n);b=n}if(d>D.get(n))continue;for(const m of foot?NET.un.get(n):n.to.map(e=>e[0])){const e=d+hypot(m.p[0]-n.p[0],m.p[1]-n.p[1]);if(!(D.get(m)<=e)){D.set(m,e);F.set(m,n);push([e,m])}}}
  if(!b&&!foot)return route(x,z,X,Z,true);const p=[];for(let n=b;n;n=F.get(n))p.unshift(n.p);p.unshift([x,z]);p.push([X,Z]);let L=0;for(let i=1;i<p.length;i++)L+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return{p,L}}
const onRoad=(o,x,z)=>{let m=1e9,r;for(let i=1;i<o.q.length;i++){const a=o.q[i-1],b=o.q[i],d=segD([a,b],x,z);if(d[0]<m){m=d[0];r={x:d[1],z:d[2],yaw:Math.atan2(b[1]-a[1],b[0]-a[0])}}}return r};
const CARR=new Set(['trunk','tertiary','secondary','residential','living_street','unclassified','service']);
function roadSpot(x,z,self){for(let R=0;R<260;R+=R<30?5:14)for(let i=0;i<(R?10:1);i++){const X=x+cos(i*.628)*R,Z=z+sin(i*.628)*R,n=nearRoad(X,Z);if(!n||!CARR.has(n[3].t)||n[3].w<5)continue;const s=onRoad(n[3],X,Z),e=n[3].w/2-1.05,c=cos(s.yaw),d=sin(s.yaw),q={x:s.x-d*e,z:s.z+c*e,yaw:s.yaw};
    if([-2,0,2].every(k=>!pushOut(q.x+c*k,q.z+d*k,.95,self)[2])&&hypot(q.x-game.me.x,q.z-game.me.z)>2)return q}return{x:x+3,z,yaw:0}}
function freeCar(v){for(let R=0;R<90;R+=3)for(let i=0;i<(R?12:1);i++){const n=nearRoad(v.x+cos(i*.5236)*R,v.z+sin(i*.5236)*R);if(!n||!CARR.has(n[3].t)||n[3].w<5)continue;const s=onRoad(n[3],n[1],n[2]),y=abs(wrapA(s.yaw-v.yaw))<PI/2?s.yaw:s.yaw+PI;for(const e of[n[3].w/4,0,-n[3].w/4]){const q={x:s.x-sin(y)*e,z:s.z+cos(y)*e,yaw:y};if([-3,-1.5,0,1.5,3].every(k=>!pushOut(q.x+cos(y)*k,q.z+sin(y)*k,1,v)[2])){Object.assign(v,q,{v:0,steer:0,stk:0});say('Araç yola alındı.');return}}}}
let PLC=null;
function places(){if(PLC)return PLC;const o=[];net();for(const n of names){if(!n.c||/Cadde|Mahalle|Tepe/.test(n.c))continue;const r=nearRoad(n.x,n.z);if(!r||!CARR.has(r[3].t)&&r[3].t!=='pedestrian'||hypot(r[1]-n.x,r[2]-n.z)>60)continue;let X=r[1],Z=r[2],w=r[3].w;
    if(!CARR.has(r[3].t)||r[3].t==='service'){const m=nearN(n.x,n.z);if(hypot(m.p[0]-n.x,m.p[1]-n.z)>140)continue;X=m.p[0];Z=m.p[1];w=0}const d=hypot(n.x-X,n.z-Z)||1;o.push({n:n.n,c:n.c,x:X+(n.x-X)/d*max(0,w/2-.8),z:Z+(n.z-Z)/d*max(0,w/2-.8),sx:X+(n.x-X)/d*(w/2+1),sz:Z+(n.z-Z)/d*(w/2+1)})}
  const h=[];for(const r of MAPD.roads)if(r.n&&['residential','living_street','tertiary'].includes(r.t)&&r.q[0][0]>-900)for(let i=1;i<r.q.length;i++){const a=r.q[i-1],b=r.q[i],L=hypot(b[0]-a[0],b[1]-a[1]);if(L<18)continue;const c=(b[0]-a[0])/L,s=(b[1]-a[1])/L,X=(a[0]+b[0])/2,Z=(a[1]+b[1])/2;h.push({n:r.n,c:'Adres',x:X-s*(r.w/2-.8),z:Z+c*(r.w/2-.8),sx:X-s*(r.w/2+1),sz:Z+c*(r.w/2+1)})}return PLC={o,h}}

/* ---------- matris ---------- */
function rig(x,y,z,yaw,pitch=0,roll=0){const c=cos(yaw),s=sin(yaw),cp=cos(pitch),sp=sin(pitch),f=[c*cp,sp,s*cp],r=[-s,0,c],u=cross(r,f),cr=cos(roll),sr=sin(roll),U=u.map((v,i)=>v*cr+r[i]*sr),R=r.map((v,i)=>v*cr-u[i]*sr);return new Float32Array([...f,0,...U,0,...R,0,x,y,z,1])}
const tr=(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]+m[12+i]);
const rotZ=(ox,oy,a)=>{const c=cos(a),s=sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,ox-c*ox+s*oy,oy-s*ox-c*oy,0,1])}; // (ox,oy) çevresinde, gövde ekseninde

/* ---------- pozlar ---------- */
// A: uyluk×2, diz×2, omuz×2, dirsek×2, gövde eğimi, bacak açıklığı
const IK=(()=>{let k=null;return()=>{if(k)return k;const L=.3,T=[.53,1.09],r2=(p,o,a)=>{const c=cos(a),s=sin(a),x=p[0]-o[0],y=p[1]-o[1];return[x*c-y*s+o[0],x*s+y*c+o[1]]},t=r2(T,[0,.95],L);let m=1e9;for(let h=0;h<2.2;h+=.02)for(let e=0;e<2.2;e+=.02){const q=r2(r2([.04,.835],[-.03,1.14],e),[-.012,1.395],h),d=hypot(q[0]-t[0],q[1]-t[1])+.01*abs(e-.5);if(d<m)m=d,k={h,e,L}}return k}})();
function poseOf(m,t){const run=clamp((m.sp-1.8)/2.6,0,1),mv=clamp(m.sp/.6,0,1),p=m.ph,A=new Float32Array(10),am=mix(.4,.78,run)*mv;let bob=0;
  for(const i of[0,1]){const q=p+(i?PI:0);A[i]=am*sin(q)+run*.12;A[2+i]=-(.1+mix(.8,1.45,run)*max(0,cos(q+.3)))*mv-.02;A[4+i]=-mix(.34,.75,run)*sin(q)*mv+(1-mv)*.03*sin(t*1.6);A[6+i]=mix(.28,1.45,run)-.16*sin(q)*mv*(1-run)-(1-mv)*.12}
  A[8]=run*.16*mv;bob=abs(cos(p))*mix(.022,.05,run)*mv-.012*mv;
  if(m.air>0){const a=clamp(m.air*5,0,1),T=[.75,-.1,-1.2,-.7,1.15,.75,.6,.6,.1];T.forEach((v,i)=>A[i]=mix(A[i],v,a));bob=0}return{A,bob}}
const sitPose=()=>{const k=IK();return{A:new Float32Array([1.22,1.22,-1.5,-1.5,k.h,k.h,k.e,k.e,k.L,.1]),bob:0}};

/* ---------- çizim ---------- */
const PMV=`precision highp float;layout(location=0)in vec4 a;layout(location=1)in vec4 n;layout(location=2)in vec4 l;uniform mat4 Mw;uniform float A[10];uniform float fp;uniform vec3 uTo;vec3 nn,R;float MT;vec2 rt(vec2 p,float a){float c=cos(a),d=sin(a);return vec2(p.x*c-p.y*d,p.x*d+p.y*c);}
vec3 place(){R=a.xyz*1e-4;MT=a.w;vec3 p=R;nn=n.xyz;float L=l.x*255.,w1=l.y,w2=l.z;bool leg=L>.5&&L<2.5,arm=L>2.5;int i=(L<1.5||arm&&L<3.5)?0:1;
 if(leg){vec2 o=vec2(.012,.5);float kn=A[2+i]*w2,h=A[i]*w1;p.xy=rt(p.xy-o,kn)+o;nn.xy=rt(nn.xy,kn);o=vec2(0.,.93);p.xy=rt(p.xy-o,h)+o;nn.xy=rt(nn.xy,h);p.z+=(i==0?1.:-1.)*A[9]*smoothstep(.93,.5,R.y);}
 else if(arm){float h=A[4+i]*w1,el=A[6+i]*w2*step(.01,w1);vec2 o=vec2(-.03,1.14);p.xy=rt(p.xy-o,el)+o;nn.xy=rt(nn.xy,el);o=vec2(-.012,1.395);p.xy=rt(p.xy-o,h)+o;nn.xy=rt(nn.xy,h);}
 if(!leg){float w=-A[8]*(arm?1.:smoothstep(.92,1.12,R.y));vec2 o=vec2(0.,.95);p.xy=rt(p.xy-o,w)+o;nn.xy=rt(nn.xy,w);}
 if(fp>.5&&!arm&&R.y>1.4)p=vec3(0.,1.2,0.);nn=mat3(Mw)*nn;return (Mw*vec4(p,1)).xyz;}
`,PBV=`precision highp float;layout(location=0)in vec4 a;layout(location=1)in vec4 n;layout(location=2)in vec4 l;uniform mat4 Mw;uniform float spin,steer,boxOn;uniform vec3 uTo;vec3 nn,R;float MT;vec2 rt(vec2 p,float a){float c=cos(a),d=sin(a);return vec2(p.x*c-p.y*d,p.x*d+p.y*c);}
vec3 place(){R=a.xyz*1e-4;MT=a.w;vec3 p=R;nn=n.xyz;float L=l.x*255.;if(L>.5&&L<2.5){vec2 o=vec2(L<1.5?-.66:.68,.3);p.xy=rt(p.xy-o,-spin)+o;nn.xy=rt(nn.xy,-spin);}if(L>1.5&&L<3.5){vec2 o=vec2(.5,0.);p.xz=rt(p.xz-o,steer)+o;nn.xz=rt(nn.xz,steer);}if(L>4.5&&boxOn<.5)p=vec3(0.,.4,0.);nn=mat3(Mw)*nn;return (Mw*vec4(p,1)).xyz;}
`,PCV=`precision highp float;layout(location=0)in vec4 a;layout(location=1)in vec4 n;layout(location=2)in vec4 l;uniform mat4 Mw;uniform float spin,steer;uniform vec4 dn[4];uniform vec3 wh,uTo;vec3 nn,R;float MT;vec2 rt(vec2 p,float a){float c=cos(a),d=sin(a);return vec2(p.x*c-p.y*d,p.x*d+p.y*c);}
vec3 place(){R=a.xyz*1e-4;MT=a.w;vec3 p=R;nn=n.xyz;if(l.x<=0.)for(int i=0;i<4;i++)if(dn[i].w>0.){float q=dn[i].w*smoothstep(.85,.05,distance(R*vec3(1.,.6,1.),vec3(dn[i].x,.45,dn[i].z)))*(.8+.2*sin(R.y*9.+R.x*7.+R.z*8.));p.xz-=normalize(vec2(dn[i].x*.6,dn[i].z)+1e-4)*q;nn=normalize(nn+vec3(sin(R.y*11.+R.z*6.),cos(R.x*8.),sin(R.x*7.+R.y*9.))*q*1.3);}if(l.x>0.){vec2 o=vec2(l.x*255.<1.5?wh.x:wh.y,wh.z);p.xy=rt(p.xy-o,-spin)+o;nn.xy=rt(nn.xy,-spin);if(l.x*255.>1.5){o=vec2(wh.y,sign(R.z)*.78);p.xz=rt(p.xz-o,steer)+o;nn.xz=rt(nn.xz,steer);}}nn=mat3(Mw)*nn;return (Mw*vec4(p,1)).xyz;}
`,GMAIN=`uniform mat4 vp;uniform vec3 eye;uniform float lit1;out vec3 N,X,Q,QN,K;out float AO,W;flat out float M;void main(){vec3 p=place();gl_Position=vp*vec4(p,1);X=p-eye;Q=R;QN=n.xyz;K=uTo;AO=n.w;W=lit1;M=MT;N=nn;}`,GSH=`uniform mat4 lp;void main(){gl_Position=lp*vec4(place(),1);}`;
function gamePrograms(){const sw=(s,...r)=>{for(const[a,b]of r){if(!s.includes(a))throw Error('gölgelendirici: '+a.slice(0,40));s=s.replace(a,b)}return s};
  const i=HMF.indexOf('vec3 hc=y2'),e=HMF.indexOf(';float s1',i),j=HMF.indexOf('c=jean?'),f=HMF.indexOf(';if(jean)',j);
  P.pm=prog(PMV+GMAIN,sw(HMF.slice(0,j)+'c=uPa'+HMF.slice(f,i)+'vec3 hc=uHa*1.15'+HMF.slice(e),['in float H;','uniform vec4 uV;uniform vec3 uSk,uHa,uPa,uBr;uniform float uBd;const float H=.5;'],['float g=fract(H*17.3),j=fract(H*53.1),y2=fract(H*91.7)','float g=uV.x,j=uV.y,y2=uV.z'],['vec3 sk=mix(vec3(.9,.7,.585),vec3(.66,.47,.36),g*g)','vec3 sk=uSk'],['c=mix(c,vec3(.13,.095,.075)','c=mix(c,uBr*.8'],['c=mix(c,vec3(.1,.07,.05)','c=mix(c,uBr*.6'],['c=mix(c,vec3(.12,.09,.075)','c=mix(c,uBr*.8'],['float am=j<.35?.2:j<.7?.38:.8','float am=uBd'],['c=mix(K.bgr,vec3(.75,.7,.62),.35)','c=uHa'],['float pt=fract(H*29.3)','float pt=uV.w']));
  P.pc=prog(PCV+GMAIN,HCF);
  P.pb=prog(PBV+GMAIN,HFR+`void main(){vec3 n=normalize(N),v=-normalize(X),c=K,F0=vec3(.045);float gloss=1.,em=0.,dif=1.;vec3 ec=vec3(0);
 if(M<.5){}else if(M<1.5){c=vec3(.075);gloss=.12;F0=vec3(.03);}else if(M<2.5){c=vec3(.5,.51,.53);F0=vec3(.42);gloss=.75;}else if(M<3.5){c=vec3(.1,.105,.11);gloss=.35;}else if(M<4.5){c=vec3(.13,.11,.1)*(.9+.2*n3(Q*260.));gloss=.2;}
 else if(M<5.5){c=vec3(.85,.88,.9);gloss=.9;F0=vec3(.12);ec=vec3(2.6,2.3,1.8)*night*W;}else if(M<6.5){c=vec3(.6,.05,.05);ec=vec3(1.2,.05,.03)*(night*W*.8+max(0.,W-1.)*1.5);}
 else if(M<7.5){float vz=smoothstep(.02,.03,Q.x)*smoothstep(1.592,1.597,Q.y)*smoothstep(1.718,1.713,Q.y);c=mix(K,vec3(.05,.06,.075),vz);F0=mix(F0,vec3(.12),vz);float st=smoothstep(.022,.02,abs(Q.z))*smoothstep(1.73,1.74,Q.y);c=mix(c,vec3(.93),st);}
 else if(M<9.5){c=vec3(.93,.93,.9);gloss=.3;}else if(M<10.5){c=vec3(.8,.3,.13);gloss=.3;vec3 b=abs(Q-vec3(-.62,1.12,0.));if(abs(b.y-.1)<.012)c=vec3(.92);}
 else if(M>11.5){float y=M<12.5?step(.5,W)*step(W,1.5):step(1.5,W);c=vec3(.03,.1,.55);gloss=1.;ec=vec3(.12,.5,3.2)*y*(.7+night);}
 else{c=vec3(.97,.8,.12);float s=step(abs(Q.y-1.535),.034)*step(abs(Q.z),.13)*step(.35,fract(Q.z*19.));if(abs(QN.x)>.6)c=mix(c,vec3(.05),s);ec=c*c*1.4*night;gloss=.4;}
`+CTAIL)}
const drawnM=new Float32Array(16);
function lightU(u,lk){gl.uniformMatrix4fv(u.vp,false,view.vp);gl.uniformMatrix4fv(u['lps[0]'],false,lps);gl.uniform2fv(u.txl,txl);gl.uniform1i(u.sm,0);gl.uniform3fv(u.eye,eye);gl.uniform3fv(u.sun,L.dir);for(const c of['sunC','sky','gnd','hor','top'])u[c]&&gl.uniform3fv(u[c],L[c]);u.night&&gl.uniform1f(u.night,L.night);u.isl&&gl.uniform1f(u.isl,0);gl.uniform1f(u.fogK,sisN)}
function drawGame(lp){if(!game||!HD||!P.pm)return;const D=game.draw,pg=(k,sk)=>{const q=lp?P[sk]:P[k];gl.useProgram(q.p);if(lp)gl.uniformMatrix4fv(q.u.lp,false,lp);else lightU(q.u);return q.u},el=k=>{const h=hs2[k];gl.bindVertexArray(h.v);gl.drawElements(gl.TRIANGLES,h.c,gl.UNSIGNED_SHORT,0)};
  if(D.man.length){const u=pg('pm','qpm');for(const o of D.man){if(o.fp===2&&!lp)continue;const c=o.ch;gl.uniformMatrix4fv(u.Mw,false,o.W);gl.uniform1fv(u['A[0]'],o.A);gl.uniform1f(u.fp,lp?0:o.fp||0);if(!lp){const w=c.kind==='w3';gl.uniform3fv(u.uTo,c.kur?[.9,.13,.42]:h3(PAL.top[c.top]));gl.uniform3fv(u.uSk,h3(PAL.skin[c.skin]));gl.uniform3fv(u.uHa,h3(w?PAL.scarf[c.hair]:PAL.hair[c.hair]));gl.uniform3fv(u.uBr,h3(w?PAL.hair[0]:PAL.hair[c.hair]));gl.uniform3fv(u.uPa,h3(PAL.bot[c.bot]));gl.uniform4f(u.uV,c.bot===0?.3:.6,.3,c.eye??.3,[.6,.1,.27][c.pat||0]);gl.uniform1f(u.uBd,[.0,.4,.92][c.beard||0]);gl.uniform1f(u.sex,c.kind[0]==='w'?1:0);u.lit1&&gl.uniform1f(u.lit1,0)}el((o.kind||c.kind)+(o.far?'M':'H'))}}
  if(D.car.length){const u=pg('pc','qpc');if(!lp){gl.uniform1i(u.cC,5);gl.uniform1i(u.cM,6)}for(const o of D.car){const h=hs2[o.m+'H'];dent(u,o.dn);gl.uniformMatrix4fv(u.Mw,false,o.W);gl.uniform3fv(u.wh,h.wh);gl.uniform1f(u.spin,o.spin%6.2832);gl.uniform1f(u.steer,o.steer);if(!lp){gl.uniform1f(u.layer,h.car);gl.uniform3fv(u.uTo,o.c);gl.uniform1f(u.lit1,o.lit?-1:0)}el(o.m+'H')}}
  if(D.bike.length){const u=pg('pb','qpb');for(const o of D.bike){gl.uniformMatrix4fv(u.Mw,false,o.W);gl.uniform1f(u.spin,o.spin%6.2832);gl.uniform1f(u.steer,o.steer);gl.uniform1f(u.boxOn,o.box?1:0);if(!lp){gl.uniform3fv(u.uTo,o.c);gl.uniform1f(u.lit1,o.lit?1+(o.brk?1:0):0)}el(o.m+'H')}}
  hayatCiz(D,lp);if(!lp&&D.bea){const u=P.bea.u;gl.useProgram(P.bea.p);gl.uniformMatrix4fv(u.vp,false,view.vp);gl.uniform3fv(u.o,D.bea);gl.uniform1f(u.t,simT);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.bindVertexArray(vaoL);gl.drawArrays(gl.TRIANGLES,0,48*6);gl.depthMask(true);gl.disable(gl.BLEND)}}
function gameSh(){P.qpm=prog(PMV+GSH,`void main(){}`);P.qpb=prog(PBV+GSH,`void main(){}`);P.qpc=prog(PCV+GSH,`void main(){}`);
  P.bea=prog(`uniform mat4 vp;uniform vec3 o;uniform float t;out float h;out float a0;void main(){int q=gl_VertexID/6,k=gl_VertexID%6,b=q%24;bool ring=q>=24;float u=float(b+((k==1||k==2||k==4)?1:0))/24.*6.28318,v=(k==2||k==4||k==5)?1.:0.;float r=ring?mix(2.6,3.2,v)+.25*sin(t*3.):.9;vec3 p=o+vec3(cos(u)*r,ring?.32:v*26.,sin(u)*r);h=ring?0.:v;a0=ring?.8:.42;gl_Position=vp*vec4(p,1);}`,`in float h;in float a0;out vec4 c;void main(){c=vec4(.98,.42,.16,a0*(1.-h)*(1.-h*.4));}`)}

/* ---------- arayüz ---------- */
let ui=null;const $g=s=>ui.querySelector(s);
const UI=`<style>
#game{position:fixed;inset:0;z-index:5;pointer-events:none;color:#fff;font-weight:500;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#game [hidden]{display:none!important}
#game button,#game .pan,#stick,#mini{pointer-events:auto;touch-action:manipulation}
#mini{position:absolute;left:14px;top:14px;width:168px;height:168px;border-radius:50%;border:3px solid #fff;background:#e9e4d6;box-shadow:0 3px 14px #0006;padding:0;overflow:hidden}
#mini canvas{width:100%;height:100%;display:block}
#saat{position:absolute;left:14px;top:192px;width:168px;text-align:center;font-size:17px;font-variant-numeric:tabular-nums;text-shadow:0 1px 5px #000b}
#para{position:absolute;right:14px;top:14px;background:var(--ink);border-radius:8px;padding:8px 16px;font-size:26px;line-height:1.2;font-weight:600;font-variant-numeric:tabular-nums;text-align:right}
#para small{display:block;font-size:14px;font-weight:500;opacity:.8}
#fark{position:absolute;right:20px;top:86px;font-size:20px;font-weight:600;text-shadow:0 1px 5px #000b;color:#9df0b4;opacity:0;transition:opacity .4s}
#yan{position:absolute;right:14px;top:120px;display:grid;gap:8px;justify-items:end}
#yan button,.act{min-height:48px;padding:0 16px;border:0;border-radius:8px;background:#fff;color:var(--ink);font-weight:600;font-size:16px;box-shadow:0 2px 10px #0005}
#isk{position:absolute;left:200px;right:210px;top:14px;display:flex;justify-content:center}
#isk>div{background:var(--ink);border-radius:8px;padding:10px 16px;max-width:380px;text-align:center;line-height:1.3}
#isk b{display:block;font-weight:600;font-size:17px}#isk span{font-size:15px;opacity:.88;font-variant-numeric:tabular-nums}
#isk button{margin-top:4px;min-height:40px;border:0;background:none;color:#ffc3ad;text-decoration:underline;font-size:15px}
#ok{position:absolute;left:30px;bottom:max(36px,env(safe-area-inset-bottom));display:flex;gap:16px;pointer-events:auto;touch-action:none}
#ok i{width:112px;height:112px;border-radius:50%;border:2px solid #fff9;background:#14282dbb;display:grid;place-items:center}
#ok i.on{background:#fff;color:var(--ink)}#ok svg{width:52px;height:52px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.kucuk #ok{left:16px;bottom:18px;gap:10px}.kucuk #ok i{width:84px;height:84px}
#stick{position:absolute;left:34px;bottom:max(40px,env(safe-area-inset-bottom));width:156px;height:156px;border-radius:50%;background:#14282d66;border:2px solid #fff9;touch-action:none}
#stick i{position:absolute;left:50%;top:50%;width:66px;height:66px;margin:-33px;border-radius:50%;background:#fff;box-shadow:0 2px 10px #0006}
#sag{position:absolute;right:26px;bottom:max(36px,env(safe-area-inset-bottom));display:grid;grid-template-columns:auto auto;gap:14px;align-items:end;justify-items:end}
#sag button{width:92px;height:92px;border-radius:50%;border:2px solid #fff9;background:#14282dbb;color:#fff;font-weight:600;font-size:17px;touch-action:none}
#sag button.on,#sag button:active{background:#fff;color:var(--ink)}
#sag #gaz,#sag #zip{width:116px;height:116px;background:var(--tile)}#sag #gaz.on,#sag #zip:active{background:#fff}
#sag #bin{background:var(--iznik)}
#hiz{position:absolute;left:50%;bottom:max(46px,env(safe-area-inset-bottom));transform:translateX(-50%);text-align:center;font-size:44px;line-height:1;font-weight:600;font-variant-numeric:tabular-nums;text-shadow:0 2px 8px #000b}#hiz small{display:block;font-size:15px;margin-top:4px}
#hiz{pointer-events:auto}#hiz .gs{display:flex;gap:8px;justify-content:center;margin-top:7px;font-size:13px;line-height:1;align-items:center}#hiz .gs i{display:block;width:74px;height:9px;border-radius:5px;background:#0008;border:1px solid #fffa;overflow:hidden}#hiz .gs u{display:block;height:100%;background:#fff}#hiz .gs.az u{background:#ff6a3d}
#ist{position:absolute;left:50%;transform:translateX(-50%);bottom:max(150px,env(safe-area-inset-bottom));background:var(--tile)!important;color:#fff!important;pointer-events:auto}.kucuk #ist{bottom:96px}
#pu{position:absolute;left:50%;bottom:max(140px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:3;background:#fff;color:var(--ink);border-radius:10px;padding:12px 16px 14px;box-shadow:0 6px 24px #0007;text-align:center;width:min(430px,56%);pointer-events:auto}#pu p{margin:0 0 10px;font-weight:600;font-size:17px;line-height:1.3}#pu div{display:flex;gap:10px;justify-content:center}#pu button{flex:1;min-height:52px;border:0;border-radius:8px;background:var(--tile);color:#fff;font-weight:600;font-size:20px}.kucuk #isk{left:134px;right:auto;width:306px}.kucuk #isk>div{padding:7px 12px}.kucuk #isk button{min-height:34px;margin:0}.kucuk #pu{bottom:84px;padding:8px 12px 10px;width:min(340px,46%)}.kucuk #pu p{font-size:15px;margin-bottom:7px}.kucuk #pu button{min-height:46px;font-size:18px}
#soz{position:absolute;left:50%;top:27%;transform:translateX(-50%);background:var(--ink);padding:10px 18px;border-radius:8px;font-size:17px;max-width:min(80%,440px);text-align:center;opacity:0;transition:opacity .3s}
.pan{position:absolute;color:var(--ink);background:#fff;border-radius:10px;padding:18px 20px;box-shadow:0 8px 30px #0006;overflow:auto;-webkit-user-select:none}
.pan h2{font:400 26px/1.15 Marcellus,Georgia,serif;margin:0 0 10px}.pan p{margin:0 0 10px;color:var(--soft);font-weight:400}
.orta{left:50%;top:50%;transform:translate(-50%,-50%);width:min(92%,540px);max-height:88%}
.sat{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--line)}.sat>div{flex:1}.sat small{display:block;color:var(--soft);font-size:14px;font-weight:400}
.pan button.b{min-height:46px;padding:0 16px;border:1px solid var(--line);border-radius:8px;background:#fff;font-weight:600}.pan button.a{background:var(--tile);border-color:var(--tile);color:#fff}.pan button:disabled{opacity:.45}
.pan .bar{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}
#yar{right:16px;top:16px;bottom:16px;width:min(410px,46%)}
#yar .r{display:flex;align-items:center;gap:8px;padding:5px 0;flex-wrap:wrap}#yar .r>span{width:52px;font-weight:600;font-size:15px}
#yar .s{width:44px;height:44px;border-radius:50%;border:2px solid #0002;padding:0}#yar .s[aria-pressed=true]{outline:3px solid var(--iznik);outline-offset:2px}
#yar .t{min-height:44px;padding:0 13px;border:1px solid var(--line);border-radius:8px;background:#fff;font-size:15px;font-weight:500}#yar .t[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}
#ad{height:46px;width:min(100%,280px);border:1px solid var(--line);border-radius:8px;padding:0 12px;font-weight:500;pointer-events:auto;-webkit-user-select:text;user-select:text}
#bas{position:absolute;inset:0;pointer-events:auto;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;padding:4% 5%;background:linear-gradient(90deg,#14282dcc,#14282d00 62%)}
#bas .logo{width:min(52%,620px);max-height:58%;display:block}
#bas .bar{display:flex;gap:12px;flex-wrap:wrap}#bas button{min-height:58px;padding:0 28px;border-radius:10px;border:2px solid #fff9;background:#14282dcc;color:#fff;font-size:19px;font-weight:600}#bas button.a{background:var(--tile);border-color:var(--tile)}
#bas .yb{display:inline-block;margin:0 0 14px;background:#fff;color:#14282d;border-radius:8px;padding:7px 14px;font-size:16px;font-weight:600}
#bas p{margin:12px 0 0;font-size:13px;font-weight:400;opacity:.85}#bas a{color:inherit;pointer-events:auto}
#pn .logo{width:190px;display:block;margin:0 0 8px}
#bharita{inset:0;border-radius:0;padding:0;overflow:hidden}#bharita canvas{width:100%;height:100%;display:block;touch-action:none}
#bharita .bar{position:absolute;left:14px;right:14px;bottom:20px;margin:0;align-items:center}#bharita .n{background:var(--ink);color:#fff;border-radius:8px;padding:11px 14px;flex:1;font-size:15px}
.kucuk #mini{width:112px;height:112px}.kucuk #saat{top:130px;width:112px}.kucuk #isk{left:140px;right:190px}.kucuk #sag button{width:70px;height:70px;font-size:15px}.kucuk #sag #gaz,.kucuk #sag #zip{width:86px;height:86px}.kucuk #sag{bottom:16px;gap:9px}.kucuk #stick{left:20px;bottom:18px;width:126px;height:126px}.kucuk #para{font-size:20px;padding:5px 12px}.kucuk #hiz{font-size:32px;bottom:20px}.kucuk #yan{top:72px;right:14px;grid-auto-flow:column}.kucuk #yan button{min-height:40px;padding:0 10px;font-size:14px}.kucuk #fark{top:120px}.kucuk .pan{padding:12px 14px}.kucuk #yar .bar{position:sticky;bottom:-12px;background:#fff;margin:6px 0 -12px;padding:8px 0 12px}.kucuk #soz{top:84px;font-size:15px;padding:7px 14px;max-width:33%}.kucuk #bas button{min-height:46px;padding:0 18px;font-size:16px}
</style>
<div id="hud" hidden><button id="mini" aria-label="Büyük haritayı aç"><canvas width="336" height="336"></canvas></button><div id="saat"></div><div id="para"></div><div id="fark"></div>
<div id="yan"><button id="gor">1. şahıs</button><button id="isb">İş bul</button><button id="gar">Garaj</button><button id="men">Menü</button><button id="rad" hidden>Radyo</button></div>
<div id="isk" hidden><div><b></b><span></span><br><button id="birak">İşi bırak</button></div></div>
<div id="stick"><i></i></div><div id="ok" hidden><i role="button" aria-label="Sola dön"><svg viewBox="0 0 24 24"><path d="M20 12H5M11 5l-7 7 7 7"/></svg></i><i role="button" aria-label="Sağa dön"><svg viewBox="0 0 24 24"><path d="M4 12h15M13 5l7 7-7 7"/></svg></i></div><div id="hiz" hidden></div><button id="ist" class="act" hidden></button><div id="pu" hidden></div>
<div id="sag"><button id="korna">Korna</button><button id="bin" hidden>Bin</button><button id="fren">Fren</button><button id="gaz">Gaz</button><button id="zip">Zıpla</button></div></div>
<div id="bas" hidden></div><div id="soz" role="status"></div><div id="yar" class="pan" hidden></div><div id="pn" class="pan orta" hidden></div><div id="bharita" class="pan" hidden><canvas></canvas><div class="bar"><span class="n">Gitmek istediğin yere dokun, yol çizilsin.</span><button class="b" id="hy">Yakınlaş</button><button class="b" id="hu">Uzaklaş</button><button class="b a" id="hk">Kapat</button></div></div>`;
let sozT=0;const say=(t,s=2.6)=>{const e=$g('#soz');e.textContent=t;e.style.opacity=1;clearTimeout(sozT);sozT=setTimeout(()=>e.style.opacity=0,s*1000)};
function pay(a,why){game.money=max(0,game.money+a);const f=$g('#fark');f.textContent=(a<0?'−':'+')+lira(abs(a));f.style.color=a<0?'#ffb39c':'#9df0b4';f.style.opacity=1;setTimeout(()=>f.style.opacity=0,2200);why&&say(why);a>0&&ding();hudMoney();store()}
const hudMoney=()=>{$g('#para').innerHTML='';const s=document.createElement('small');s.textContent=game.ch.name||'Oyuncu';$g('#para').append(lira(game.money),s)};

/* ---------- ses ---------- */
let au=null;function sound(){if(au||!game||game.mute)return;try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),o2=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=420;g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g);g.connect(c.destination);o.start();o2.start();au={c,o,o2,f,g}}catch(e){}}
const beep=(f,t,v=.12,w='sine',d=0)=>{if(!au||game?.mute)return;const c=au.c,o=c.createOscillator(),g=c.createGain(),n=c.currentTime+d;o.type=w;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0008,n+t);o.connect(g);g.connect(c.destination);o.start(n);o.stop(n+t)};
const ding=()=>{beep(880,.25);beep(1320,.45,.12,'sine',.12)},thud=()=>beep(70,.25,.35,'triangle');
function engine(v){if(!au)return;const t=au.c.currentTime,g=game.mute||!v||game.panel?0:.028+.02*game.gas;au.g.gain.setTargetAtTime(g,t,.08);if(v){const C=CARS[v.k],s=abs(v.v),gear=s%11/11,f=(C.bike?62:42)+gear*(C.bike?90:58)+s*1.1+game.gas*8;au.o.frequency.setTargetAtTime(f,t,.06);au.o2.frequency.setTargetAtTime(f/2,t,.06);au.f.frequency.setTargetAtTime(300+game.gas*380+s*9,t,.08)}}

/* ---------- harita çizimi ---------- */
function paintMap(g,cx,cz,s,w,h,big){g.fillStyle='#e9e4d6';g.fillRect(0,0,w,h);g.save();g.translate(w/2,h/2);g.scale(s,s);g.translate(-cx,-cz);const X0=cx-w/2/s,X1=cx+w/2/s,Z0=cz-h/2/s,Z1=cz+h/2/s,vis=b=>b[2]>X0&&b[0]<X1&&b[3]>Z0&&b[1]<Z1,pa=(q,c)=>{g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));c&&g.closePath()};
  const AC={park:'#c5d9a4',forest:'#b7cf9a',cemetery:'#c5d9a4',orchard:'#d6dfb4',farm:'#e6dfb2',water:'#a8d3dd',harbour:'#c9dcc0',site:'#ddd2b0',pitch:'#a9cf97',paved:'#dcd8ce',plaza:'#e2d8c2'};for(const a of MAPD.areas)if(AC[a.t]&&vis(a.b)){pa(a.q,1);g.fillStyle=AC[a.t];g.fill()}
  g.lineJoin=g.lineCap='round';for(const r of MAPD.str)if(vis(r.b)){pa(r.q);g.strokeStyle='#8fc4d2';g.lineWidth=max(3,1/s);g.stroke()}
  if(s>.18){g.fillStyle='#c9bfab';for(const o of B)if(o.box[2]>X0&&o.box[0]<X1&&o.box[3]>Z0&&o.box[1]<Z1){pa(o.poly,1);g.fillStyle=o.t==='mon'?'#d8bd8c':'#c4b9a4';g.fill()}}
  const R1=MAPD.roads.filter(r=>vis(r.b)&&(s>.12||r.w>=5||r.t==='track'));for(const k of[0,1])for(const r of R1){const m=['footway','path','steps','track','cycleway'].includes(r.t);if(m){if(!k)continue;g.strokeStyle='#cbb98f';g.lineWidth=max(1.4,1/s)}else{const t=r.t==='trunk'||r.t==='trunk_link',lw=max(r.w,(t?3.2:1.5)/s);g.strokeStyle=k?t?'#ffd27a':r.t==='pedestrian'?'#f3e6c8':'#fff':'#b8ad97';g.lineWidth=k?lw:lw+max(1.6,1.2/s)}pa(r.q);g.stroke()}
  for(const r of MAPD.rail)if(vis(r.b)){pa(r.q);g.strokeStyle='#6d6a66';g.lineWidth=max(2,1.6/s);g.stroke()}g.restore()}
const mapLine=(g,p,w,c)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.strokeStyle=c;g.lineWidth=w;g.lineJoin=g.lineCap='round';g.stroke()};
const arrow=(g,x,y,a,r)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(r,0);g.lineTo(-r*.75,r*.72);g.lineTo(-r*.35,0);g.lineTo(-r*.75,-r*.72);g.closePath();g.fillStyle='#c4552f';g.strokeStyle='#fff';g.lineWidth=r*.28;g.stroke();g.fill();g.restore()};
const TILEM={c:null,x:1e9,z:1e9};
function miniMap(){const m=game.me,T=TILEM,S=1.7,N=952;if(hypot(m.x-T.x,m.z-T.z)>90){T.c??=Object.assign(document.createElement('canvas'),{width:N,height:N});T.x=m.x;T.z=m.z;paintMap(T.c.getContext('2d'),m.x,m.z,S,N,N)}
  const c=$g('#mini canvas'),g=c.getContext('2d'),w=c.width,v=m.veh,R=v?150:95,s=w/2/R,h=Math.atan2(-cos(cam.yaw),-sin(cam.yaw));g.setTransform(1,0,0,1,0,0);g.fillStyle='#e9e4d6';g.fillRect(0,0,w,w);g.translate(w/2,w/2);g.rotate(-h-PI/2);g.scale(s,s);g.translate(-m.x,-m.z);g.imageSmoothingQuality='high';g.drawImage(T.c,T.x-N/2/S,T.z-N/2/S,N/S,N/S);
  if(game.rt)mapLine(g,game.rt.p,7,'#0a84a0');for(const o of game.own)if(o.on&&o!==v){g.beginPath();g.arc(o.x,o.z,5.5,0,7);g.fillStyle=o.k==='taksi'?'#f3b912':'#14282d';g.strokeStyle='#fff';g.lineWidth=2;g.fill();g.stroke()}
  const t=game.tgt;if(t){let dx=t.x-m.x,dz=t.z-m.z;const d=hypot(dx,dz),k=min(1,(R-13)/(d||1));g.beginPath();g.arc(m.x+dx*k,m.z+dz*k,8.5,0,7);g.fillStyle='#f0622d';g.strokeStyle='#fff';g.lineWidth=3;g.fill();g.stroke()}
  for(const d of DUR)if(hypot(d.x-m.x,d.z-m.z)<260)durakIm(g,d.kx,d.kz,PI/2+h,1);for(const o of mov)if(o.dol&&hypot(o.x-m.x,o.z-m.z)<260)dolIm(g,o.x,o.z,o.yaw,1);
  arrow(g,m.x,m.z,v?v.yaw:m.yaw,v?11:8);
  g.setTransform(1,0,0,1,w/2,w/2);const nx=-sin(h)*0+cos(-PI/2-h-PI/2)*(w/2-20),ny=sin(-PI/2-h-PI/2)*(w/2-20);g.beginPath();g.arc(nx,ny,15,0,7);g.fillStyle='#14282d';g.fill();g.fillStyle='#fff';g.font='600 20px Figtree,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(EN?'N':'K',nx,ny+1)}
const BM={x:0,z:0,s:.5};
function bigMap(){const c=$g('#bharita canvas'),r=min(devicePixelRatio||1,2),w=Math.round(c.clientWidth*r),h=Math.round(c.clientHeight*r);if(c.width!==w||c.height!==h){c.width=w;c.height=h}const g=c.getContext('2d'),s=BM.s*r;g.setTransform(1,0,0,1,0,0);paintMap(g,BM.x,BM.z,s,w,h,1);const q=(x,z)=>[(x-BM.x)*s+w/2,(z-BM.z)*s+h/2];
  if(game.rt)mapLine(g,game.rt.p.map(p=>q(...p)),5*r,'#0a84a0');g.font=`600 ${14*r}px Figtree,system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';const us=[];
  for(const o of[...PLO,...PL])if(!o.hide&&(o.big?s/r<.16:s/r>=.16)){const[x,y]=q(o.x,o.z),tw=g.measureText(CV(o.n)).width;if(us.some(u=>abs(u[0]-x)<(u[2]+tw)/2+16*r&&abs(u[1]-y)<26*r))continue;us.push([x,y,tw]);g.fillStyle='#14282d';g.beginPath();g.roundRect(x-tw/2-8*r,y-12*r,tw+16*r,24*r,5*r);g.fill();g.fillStyle='#fff';g.fillText(CV(o.n),x,y+r)}
  if(s/r>.3)for(const d of DUR){const[x,y]=q(d.kx,d.kz);durakIm(g,x,y,0,1.15*r)}for(const o of mov)if(o.dol){const[x,y]=q(o.x,o.z);dolIm(g,x,y,o.yaw,1.1*r)}
  for(const o of game.own)if(o.on&&o!==game.me.veh){const[x,y]=q(o.x,o.z);g.beginPath();g.arc(x,y,7*r,0,7);g.fillStyle=o.k==='taksi'?'#f3b912':'#14282d';g.strokeStyle='#fff';g.lineWidth=2*r;g.fill();g.stroke()}
  if(game.tgt){const[x,y]=q(game.tgt.x,game.tgt.z);g.beginPath();g.arc(x,y,10*r,0,7);g.fillStyle='#f0622d';g.strokeStyle='#fff';g.lineWidth=3*r;g.fill();g.stroke()}const m=game.me;arrow(g,...q(m.x,m.z),m.veh?m.veh.yaw:m.yaw,14*r)}

/* ---------- işler ---------- */
const pickR=a=>a[floor(Math.random()*a.length)];
const YOLCU=()=>({kind:pickR(HK),skin:floor(Math.random()*3),hair:floor(Math.random()*5),top:floor(Math.random()*8),bot:floor(Math.random()*4),beard:floor(Math.random()*3),pat:floor(Math.random()*3),eye:Math.random()});
const SHOPS=/Restoran|Kafe|Market|Eczane|Dükkân|Hızlı|Tatlı|Giyim|Postane/;
function newJob(t){const m=game.me,{o,h}=places(),D=q=>hypot(q.x-m.x,q.z-m.z),src=t==='kurye'?o.filter(q=>SHOPS.test(q.c)):[...o,...h];
  let c=src.filter(q=>D(q)>90&&D(q)<800);if(c.length<4)c=src.slice().sort((a,b)=>D(a)-D(b)).slice(0,12);const a=pickR(c),far=Math.random()<.2,d=q=>hypot(q.x-a.x,q.z-a.z),dst=(t==='kurye'?Math.random()<.75?h:o:Math.random()<.55?o:h);let e=dst.filter(q=>d(q)>(far?1500:350)&&d(q)<(far?5500:1700));if(!e.length)e=dst.filter(q=>d(q)>350);const b=pickR(e),L=route(a.x,a.z,b.x,b.z).L;
  game.job={t,s:0,a,b,L,pay:Math.round((t==='taksi'?60+L*.24:45+L*.2)/5)*5,who:YOLCU(),hit:0,w:0,max:L/8.5+45};target(a);return game.job}
const target=t=>{game.tgt=t;game.rtT=0;game.rt=null;if(t){game.rt=t.dur?dolRota(game.me.x,game.me.z,t.dur):route(game.me.x,game.me.z,t.x,t.z,!game.me.veh)}};
function endJob(){const j=game.job;game.job=null;target(null);if(j?.t==='dolmus')dolBirak(j)}
function jobStep(dt){const j=game.job,m=game.me,v=m.veh;if(j?.t==='dolmus')return dolAdim(dt);if(!j){if(game.tgt&&hypot(game.tgt.x-m.x,game.tgt.z-m.z)<9){target(null);say('Vardın.')}return}
  const t=j.s<2?j.a:j.b,d=hypot(t.x-m.x,t.z-m.z),still=!v||abs(v.v)<.8;if(j.s===2)j.left-=dt;
  if(j.t==='taksi'){if(j.s===0&&d<9&&still){if(v?.k!=='taksi'){if(!(j.warn>simT)){say('Yolcu taksi bekliyor. Taksinle gel.');j.warn=simT+5}}else{j.s=1;j.w=0;say('Yolcu geliyor, bekle.')}}
    if(j.s===1){j.w+=dt/1.6;if(v?.k!=='taksi'||abs(v.v)>3||d>14){j.s=0;j.w=0}else if(j.w>=1){j.s=2;j.left=j.max;say(j.b.n+' lütfen!',3.5);beep(500,.12);target(j.b)}}
    if(j.s===2&&d<9&&v?.k==='taksi'&&still)done()}
  else{if(j.s===0&&d<(v?7:4)&&still){j.s=2;j.left=j.max*(v?1:2.4);say('Paketi aldın. Götür: '+j.b.n,3.5);ding();target(j.b)}else if(j.s===2&&d<(v?7:4)&&still)done()}
  function done(){const tip=j.left>0?Math.round(j.pay*.35*min(1,j.left/j.max*1.6)*max(0,1-j.hit*.25)/5)*5:0,big=j.t==='kurye'&&v&&CARS[v.k].big?1.5:1,tot=Math.round(j.pay*big)+tip;game.done++;game.after={ch:j.who,x:j.b.sx,z:j.b.sz,t:j.t==='taksi'?9:0};endJob();pay(tot,(j.t==='taksi'?'Yolcu indi. ':'Teslim edildi. ')+(tip?lira(tip)+' bahşiş dahil.':'Geç kaldığın için bahşiş yok.'))}}
function jobCard(){const j=game.job,e=$g('#isk'),t=game.tgt;e.hidden=!t;if(!t)return;const m=game.me,L=game.rt?game.rt.L:hypot(t.x-m.x,t.z-m.z),dd=L>950?(L/1000).toFixed(1).replace('.',',')+' km':Math.round(L/10)*10+' m';
  if(j?.t==='dolmus'){const du=m.veh?.k==='dolmus';$g('#isk b').textContent=!du?'Dolmuşa bin':j.mb?'Müsait bir yerde dur!':'Durak '+(j.i+1)+'/'+j.H.length+': '+t.n;$g('#isk span').textContent=(j.mb?Math.ceil(j.mb.t)+' sn':j.faz==='dur'?'Yolcular biniyor.':dd)+' · Yolcu '+j.yol+'/'+DKOL+' · '+lira(j.kas)+' · Memnuniyet %'+Math.round(j.mem);$g('#birak').textContent='İşi bırak';return}
  $g('#isk b').textContent=j?(j.s<2?(j.t==='taksi'?'Yolcuyu al: ':'Paketi al: ')+j.a.n:(j.t==='taksi'?'Yolcuyu bırak: ':'Teslim et: ')+j.b.n):t.n||'İşaretlediğin yer';$g('#isk span').textContent=dd+(j?' · '+lira(j.pay)+(j.s===2?' · '+(j.left>0?Math.ceil(j.left)+' sn':'geç kaldın'):''):'');$g('#birak').textContent=j?'İşi bırak':'İşareti kaldır'}

/* ---------- paneller ---------- */
function panel(k){const e=$g('#pn');game.panel=k||null;e.hidden=!k||k==='harita';$g('#bharita').hidden=k!=='harita';for(const b of['gaz','fren'])$g('#'+b).classList.remove('on');game.gas=game.brk=0;game.jx=game.jy=0;knob();okSet(0);if(!k)return ask();if(k==='harita'){Object.assign(BM,{x:game.me.x,z:game.me.z,s:game.tgt?clamp(300/hypot(game.tgt.x-game.me.x,game.tgt.z-game.me.z),.09,.9):.6});requestAnimationFrame(bigMap);return}
  e.innerHTML='';const el=(t,x,p=e,c='')=>{const q=document.createElement(t);q.textContent=x;q.className=c;p.append(q);return q},row=(a,b,bt,f,dis,ac)=>{const r=el('div','',e,'sat'),d=el('div',a,r);el('small',b,d);const q=el('button',bt,r,'b'+(ac?' a':''));q.disabled=!!dis;q.onclick=f};
  if(k==='is'){el('h2','İş bul');row('Taksi yolcusu','Taksinle yolcuyu al, istediği yere bırak. Hızlı ve kazasız sürersen bahşiş var.','Al',()=>{panel();const j=newJob('taksi');say('Yolcu bekliyor: '+j.a.n)},game.job,1);row('Kurye paketi','Paketi dükkândan al, adrese götür. Motosiklet, araba ya da yürüyerek olur.','Al',()=>{panel();const j=newJob('kurye');say('Paket hazır: '+j.a.n)},game.job,1);row('Dolmuş şoförlüğü','Bu bir şehir minibüsü. Duraklardan yolcu al, para üstünü doğru ver, isteyen yolcuyu yolda indir.','Al',()=>{panel();dolBasla()},game.job,1);if(game.job)el('p','Önce elindeki işi bitir ya da bırak.')}
  if(k==='garaj'){el('h2','Garaj');el('p','Çağırdığın araç yakınındaki yola gelir.');for(const c in CARS){const C=CARS[c];if(C.is)continue;const o=game.own.find(v=>v.k===c),d=o&&o.on?hypot(o.x-game.me.x,o.z-game.me.z):0;
      if(o)row(C.n,o===game.me.veh?'Şu an kullanıyorsun':(o.on?Math.round(d)+' m uzakta':'Garajda')+' · en çok '+Math.round(C.v*3.6)+' km/sa','Çağır',()=>{callCar(o);panel()},o===game.me.veh);else row(C.n,lira(C.p)+' · en çok '+Math.round(C.v*3.6)+' km/sa'+(C.big?' · büyük yük, kuryede 1,5 kat ücret':C.off?' · arazide hızlı':''),'Satın al',()=>{const v={k:c,v:0,steer:0,spin:0,lean:0};game.own.push(v);callCar(v);pay(-C.p,C.n+' artık senin.');panel()},game.money<C.p,1)}}
  if(k==='grafik'){el('h2','Grafik');el('p','Otomatik, cihazının hızını ölçüp görüntüyü kendi ayarlar. Seçince oyun yeniden açılır, kaydın durur.');for(const[q,a,b]of[['oto','Otomatik','Önerilen, her cihaza uyar'],['dusuk','Hafif','En akıcı, sade görüntü'],['orta','Orta','Dengeli'],['yuksek','Yüksek','Güçlü cihazlar için, en ayrıntılı']])row(a,b,q===KAL?'Seçili':'Seç',()=>{store();try{localStorage.setItem('ec-grafik',q);localStorage.removeItem('ec-sev')}catch(x){}location.reload()},q===KAL)}
  if(k==='arac')aracPanel(el,row);if(k==='dolson')return dolSonPanel(el,row);
  if(k==='kar'){el('h2','Hava durumu');row('Yağmur','Yollar ıslanır, fren mesafesi uzar',['Kapalı','Arada bir','Sürekli'][AY.yag],()=>{ayarla({yag:(AY.yag+1)%3});panel('kar')},0,AY.yag);row('Kar yağışı','Oyun takılırsa azalt ya da kapat',['Kapalı','Az','Çok'][AY.kar],()=>{ayarla({kar:(AY.kar+2)%3});panel('kar')},0,AY.kar);row('Yerdeki kar','Çatılar ve sokaklar beyaz, yollar kaygan olur',AY.yer?'Açık':'Kapalı',()=>{ayarla({yer:!AY.yer});panel('kar')},0,AY.yer)}
  if(k==='menu'){e.innerHTML=LOGO;el('h2','Oyun durdu');el('p',game.done+' iş tamamladın. 1 oyun saati 1 dakika sürer.');const b=el('div','',e,'bar'),B=(t,f,a)=>{el('button',t,b,'b'+(a?' a':'')).onclick=f};B('Devam et',()=>panel(),1);B('Karakteri değiştir',()=>{panel();create()});B('Grafik: '+{oto:'Otomatik',dusuk:'Hafif',orta:'Orta',yuksek:'Yüksek'}[KAL],()=>panel('grafik'));B('Hava durumu',()=>panel('kar'));B(game.mute?'Sesi aç':'Sesi kapat',()=>{game.mute=!game.mute;panel();sound()});if(document.fullscreenEnabled)B(document.fullscreenElement?'Tam ekrandan çık':'Tam ekran',()=>{panel();document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})});B(EN?'Türkçe':'English',()=>{store();dilSec(EN?'tr':'en')});B('Ana ekran',()=>{panel();title()})}
  else{const b=el('div','',e,'bar');el('button','Kapat',b,'b').onclick=()=>panel()}ask()}
function callCar(v){const m=game.me,s=roadSpot(m.x,m.z,v);Object.assign(v,s,{on:1,v:0,steer:0,lean:0,y:ground(s.x,s.z),pt:0});say(CARS[v.k].n+' yolda, '+max(3,Math.round(hypot(s.x-m.x,s.z-m.z)))+' m yakınında.')}

/* ---------- karakter oluşturma ---------- */
function create(){game.mode='yarat';const m=game.me;if(m.veh)exitCar(1);game.job&&endJob();$g('#hud').hidden=true;const e=$g('#yar');e.hidden=false;game.cy=m.yaw;game.face=0;
  const draw=()=>{const c=game.ch,sc=e.scrollTop;e.innerHTML='';const el=(t,x,p,cl)=>{const q=document.createElement(t);q.textContent=x;if(cl)q.className=cl;p.append(q);return q};el('h2','Karakterini oluştur',e);
    const ad=el('input','',e);ad.id='ad';ad.placeholder=CV('Adın');ad.maxLength=16;ad.value=c.name||'';ad.setAttribute('aria-label','Adın');ad.oninput=()=>c.name=ad.value.trim();
    const R=t=>{const r=el('div','',e,'r');el('span',t,r);return r},T=(r,t,on,f)=>{const b=el('button',t,r,'t');b.setAttribute('aria-pressed',!!on);b.onclick=()=>{f();draw()}};
    const g=c.kind[0];let r=R('Kişi');T(r,'Erkek',g==='m',()=>{if(g!=='m')c.kind='m1'});T(r,'Kadın',g==='w',()=>{if(g!=='w')c.kind='w1'});
    r=R('Kıyafet');for(const[k,,n]of KINDS)if(k[0]===g)T(r,n,c.kind===k,()=>{c.kind=k;game.face=0});
    for(const k of['skin','hair','top','bot']){if(k==='bot'&&(c.kind==='w2'))continue;const pk=k==='hair'&&c.kind==='w3'?'scarf':k;r=R(LBL[pk]);PAL[pk].forEach((h,i)=>{const b=el('button','',r,'s');b.style.background=h;b.setAttribute('aria-pressed',c[k]===i);b.setAttribute('aria-label',LBL[pk]+' rengi '+(i+1));b.onclick=()=>{c[k]=i;game.face=k==='skin'||k==='hair'?1:0;draw()}})}
    r=R('Desen');['Düz','Çizgili','Kareli'].forEach((t,i)=>T(r,t,(c.pat||0)===i,()=>{c.pat=i;game.face=0}));if(g==='m'){r=R('Sakal');['Yok','Kirli','Sakallı'].forEach((t,i)=>T(r,t,(c.beard||0)===i,()=>{c.beard=i;game.face=1}))}
    const b=el('div','',e,'bar'),s=el('button','Oyna',b,'b a');s.onclick=()=>{sound();e.hidden=true;startPlay()};el('button','Geri',b,'b').onclick=()=>{if(game.seen){e.hidden=true;startPlay()}else title()};e.scrollTop=sc};draw();ask()}
function startPlay(){game.mode='oyna';$g('#hud').hidden=false;hudMoney();cam.yaw=Math.atan2(-cos(game.me.yaw),-sin(game.me.yaw));cam.pit=.16;game.cd=4.4;if(!game.seen){game.seen=1;say('Taksin ve motosikletin yanında. Yaklaşıp “Bin”e bas.',5)}store()}
function init(s){const st=RG.start;game={gun:new Date().getDay(),ch:s?.ch||{name:'',kind:'m1',skin:1,hair:0,top:3,bot:0,beard:0,pat:0,eye:.3},money:s?.money??250,done:s?.done||0,own:[],me:{x:s?.x??st.x,z:s?.z??st.z,yaw:st.yaw,y:0,vy:0,air:0,sp:0,ph:0,veh:null},fp:false,jx:0,jy:0,gas:0,brk:0,look:0,cd:4.4,draw:{man:[],car:[],bike:[]},seen:0,mute:false,peds:[],pt:0,panel:null,job:null,tgt:null,rt:null,h0:s?.hour??9};
  const m=game.me;if(!s){const t=roadSpot(m.x,m.z),roof=(x,z)=>(gB.get(ck(x,z))||[]).some(o=>inPoly(o.q,x,z));let b=1e9,B0=null;for(let r=3;r<40;r+=2.5)for(let i=0;i<16;i++){const x=t.x+cos(i*.39)*r,z=t.z+sin(i*.39)*r,n=nearRoad(x,z);if(!n||n[0]<1||n[0]>7||pushOut(x,z,1.2)[2])continue;let c=0;for(let k=0;k<12;k++)for(const q of[2,5,9])if(roof(x+cos(k*.52)*q,z+sin(k*.52)*q))c+=q<6?3:1;if(c*3+r<b)b=c*3+r,B0=[x,z]}if(B0){m.x=B0[0];m.z=B0[1]}m.yaw=Math.atan2(t.z-m.z,t.x-m.x)}{const p=pushOut(m.x,m.z,.4);m.x+=p[0];m.z+=p[1]}m.y=ground(m.x,m.z);
  for(const k of new Set(['taksi','moto',...(s?.own||[])]))if(CARS[k]&&!CARS[k].is)game.own.push({k,v:0,steer:0,spin:0,lean:0,on:0,yk:s?.ar?.[k]?.[0]??1,hs:s?.ar?.[k]?.[1]??0,dn:s?.ar?.[k]?.[2]||null});for(const[i,v]of game.own.slice(0,2).entries()){const w=game.own[0],q=i&&w.on?roadSpot(w.x-cos(w.yaw)*7,w.z-sin(w.yaw)*7,v):roadSpot(m.x,m.z,v);Object.assign(v,q,{on:1,y:ground(q.x,q.z),pt:0})}
  $g('#gor').textContent='1. şahıs'}
function title(){store();if(game.mode==='oyna'||game.mode==='yarat'){if(game.mode==='oyna')game.h0=hour;if(game.me.veh)exitCar(1);game.job&&endJob()}engine(null);game.mode='baslik';radyoAdim();hour=9.4;$g('#hud').hidden=$g('#yar').hidden=true;const e=$g('#bas'),s=readSave();e.hidden=false;e.innerHTML=LOGO+'<div>'+'<b class="yb">Yeni: dolmuş şoförü ol, radyoyu aç</b>'+'<div class="bar"></div><p>Harita verisi: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>, <a href="https://github.com/microsoft/GlobalMLBuildingFootprints" target="_blank" rel="noopener">Microsoft</a>, <a href="https://dataspace.copernicus.eu/" target="_blank" rel="noopener">Copernicus</a>, <a href="https://esa-worldcover.org/" target="_blank" rel="noopener">ESA WorldCover</a></p></div>';
  const b=e.querySelector('.bar'),B=(t,f,a)=>{const q=document.createElement('button');q.textContent=t;if(a)q.className='a';q.onclick=()=>f(q);b.append(q)},go=f=>{sound();e.hidden=true;e.innerHTML='';f()};
  if(s?.ch){B('Devam et',()=>go(()=>{hour=game.h0;startPlay()}),1);let sure=0;B('Yeni oyun',q=>{if(!sure){sure=1;q.textContent='Kayıt silinsin mi? Evet';return}try{localStorage.removeItem(SAVE)}catch(x){}go(()=>{init(null);hour=9;create()})})}else B('Oyna',()=>go(()=>{hour=game.h0;create()}),1);B(EN?'Türkçe':'English',()=>dilSec(EN?'tr':'en'));ask()}
function begin(){if(!HD){$('msg').textContent=typeof DecompressionStream==='undefined'?'Tarayıcın eski, oyun açılamadı. Tarayıcını güncelle ya da Chrome ile dene.':'Oyun açılamadı. Bağlantını kontrol edip sayfayı yenile.';$('bar').hidden=true;return}buildX();net();ui=document.createElement('div');ui.id='game';ui.innerHTML=UI;$('c').after(ui);wire();cap=Q.cap;init(readSave());setPlay(true);title();$('load').remove()}

/* ---------- denetimler ---------- */
const keys=new Set();
const okSet=v=>{if(game)game.ok=v;const[a,b]=ui.querySelectorAll('#ok i');a.classList.toggle('on',v<0);b.classList.toggle('on',v>0)};
const knob=()=>{const i=$g('#stick i'),r=$g('#stick').clientWidth*.36;i.style.transform=`translate(${game.jx*r}px,${-game.jy*r}px)`};
function wire(){const st=$g('#stick');let id=null;const mv=e=>{const b=st.getBoundingClientRect(),R=b.width*.42;const c=loc(b.left+b.width/2,b.top+b.height/2),p=loc(e.clientX,e.clientY);let x=(p[0]-c[0])/R,y=(c[1]-p[1])/R;const l=hypot(x,y);if(l>1){x/=l;y/=l}game.jx=x;game.jy=y;knob()};
  st.onpointerdown=e=>{id=e.pointerId;st.setPointerCapture(id);sound();mv(e)};st.onpointermove=e=>{if(e.pointerId===id)mv(e)};st.onpointerup=st.onpointercancel=e=>{if(e.pointerId!==id)return;id=null;if(game){game.jx=game.jy=0;knob()}};
  const ok=$g('#ok');let oi=null;const om=e=>{const b=ok.getBoundingClientRect();okSet(loc(e.clientX,e.clientY)[0]<loc(b.left+b.width/2,b.top+b.height/2)[0]?-1:1)};ok.onpointerdown=e=>{oi=e.pointerId;ok.setPointerCapture(oi);sound();om(e)};ok.onpointermove=e=>{if(e.pointerId===oi)om(e)};ok.onpointerup=ok.onpointercancel=e=>{if(e.pointerId!==oi)return;oi=null;okSet(0)};
  for(const[b,k]of[['gaz','gas'],['fren','brk']]){const q=$g('#'+b);q.onpointerdown=e=>{q.setPointerCapture(e.pointerId);sound();game[k]=1;q.classList.add('on')};q.onpointerup=q.onpointercancel=()=>{if(game)game[k]=0;q.classList.remove('on')}}
  $g('#zip').onpointerdown=jump;$g('#rad').onclick=radyoDeg;$g('#hiz').onpointerdown=()=>panel('arac');$g('#bin').onclick=useCar;$g('#korna').onclick=()=>{sound();horn()};$g('#gor').onclick=swapView;$g('#isb').onclick=()=>panel('is');$g('#gar').onclick=()=>panel('garaj');$g('#men').onclick=()=>panel('menu');$g('#mini').onclick=()=>panel('harita');$g('#birak').onclick=()=>{endJob();say('Bırakıldı.')};
  ui.addEventListener('contextmenu',e=>e.preventDefault());
  const bc=$g('#bharita canvas'),bp=new Map();let bm=0,bl=0;bc.onpointerdown=e=>{bc.setPointerCapture(e.pointerId);bp.set(e.pointerId,loc(e.clientX,e.clientY));bm=bp.size>1?99:0;bl=0};bc.onpointermove=e=>{const p=bp.get(e.pointerId);if(!p)return;const l0=loc(e.clientX,e.clientY),dx=l0[0]-p[0],dy=l0[1]-p[1];p[0]=l0[0];p[1]=l0[1];bm+=abs(dx)+abs(dy);if(bp.size===1){BM.x-=dx/BM.s;BM.z-=dy/BM.s}else{const[a,b]=[...bp.values()],l=hypot(a[0]-b[0],a[1]-b[1]);if(bl)BM.s=clamp(BM.s*l/bl,.06,2.5);bl=l}BM.x=clamp(BM.x,-W,W);BM.z=clamp(BM.z,-H,H);requestAnimationFrame(bigMap)};
  bc.onpointerup=bc.onpointercancel=e=>{if(!bp.delete(e.pointerId))return;bl=0;if(e.type==='pointerup'&&bm<12){const l0=loc(e.clientX,e.clientY),x=BM.x+(l0[0]-bc.clientWidth/2)/BM.s,z=BM.z+(l0[1]-bc.clientHeight/2)/BM.s;if(game.job){$g('#bharita .n').textContent='İş sürerken yol, işin adresine gider.';return}const n=nearN(x,z);target(hypot(n.p[0]-x,n.p[1]-z)<120?{x:n.p[0],z:n.p[1]}:{x,z});bigMap()}};
  $g('#hy').onclick=()=>{BM.s=min(2.5,BM.s*1.6);bigMap()};$g('#hu').onclick=()=>{BM.s=max(.06,BM.s/1.6);bigMap()};$g('#hk').onclick=()=>panel();
  addEventListener('keydown',e=>{if(!game||dead||game.mode!=='oyna'||e.target.tagName==='INPUT')return;const k=e.key.toLocaleLowerCase('en');if(k==='escape'){panel(game.panel?null:'menu');return}if(game.panel||e.repeat&&!keys.has(k))return;keys.add(k);if(k===' '){e.preventDefault();jump()}if(k==='e')useCar();if(k==='v')swapView();if(k==='h')horn();if(k==='j')panel('is');if(k==='m')panel('harita');if(k.startsWith('arrow'))e.preventDefault();sound()});addEventListener('keyup',e=>keys.delete(e.key.toLocaleLowerCase('en')));addEventListener('blur',()=>keys.clear())}
const fpPit=()=>{const v=game.me.veh;return v?CARS[v.k].bike?.34:.08:.02};
const jump=()=>{const m=game?.me;if(m&&!m.veh&&m.air<=0&&!game.panel){m.vy=5.1;m.air=.001}};
const horn=()=>{const v=game.me.veh;if(v&&CARS[v.k].siren){v.si=!v.si;return}beep(410,.35,.16,'square');beep(520,.35,.12,'square')};
const swapView=()=>{game.fp=!game.fp;const m=game.me;$g('#gor').textContent=game.fp?'3. şahıs':'1. şahıs';cam.yaw=Math.atan2(-cos((m.veh||m).yaw),-sin((m.veh||m).yaw));cam.pit=game.fp?fpPit():m.veh?.2:.16;game.look=0};
const nearCar=()=>{const m=game.me;let b=null,d=3.6;for(const v of game.own)if(v.on){const s=segD([[v.x-cos(v.yaw)*CARS[v.k].L,v.z-sin(v.yaw)*CARS[v.k].L],[v.x+cos(v.yaw)*CARS[v.k].L,v.z+sin(v.yaw)*CARS[v.k].L]],m.x,m.z)[0];if(s<d)d=s,b=v}return b};
function useCar(){const m=game.me;if(game.panel)return;if(m.veh)return abs(m.veh.v)>2.5?say('Önce dur.'):exitCar();const v=nearCar();if(!v)return;m.veh=v;v.v=0;m.air=0;game.jx=game.jy=0;knob();okSet(0);cam.yaw=Math.atan2(-cos(v.yaw),-sin(v.yaw));cam.pit=game.fp?fpPit():.2;sound();if(game.tgt)target(game.tgt)}
function exitCar(q){const m=game.me,v=m.veh,C=CARS[v.k];v.v=0;v.steer=0;v.lean=0;m.veh=null;okSet(0);m.yaw=v.yaw;for(const g of[-1,1,-1.6,1.6]){const x=v.x-sin(v.yaw)*g*(C.bike?.9:1.6),z=v.z+cos(v.yaw)*g*(C.bike?.9:1.6),p=pushOut(x,z,.32);m.x=x+p[0];m.z=z+p[1];if(!p[2])break}m.y=ground(m.x,m.z);m.sp=0;cam.pit=game.fp?.02:.16;engine(null);if(game.tgt&&!q)target(game.tgt)}

/* ---------- adım ---------- */
const pedAt=q=>{const t=simT*1.25/q[7]+((q[0]*.37+q[2]*.71)%1+1)%1*2,f=t*.5%1,o=(abs(f*2-1)-.5)*q[7];return[q[0]+cos(q[3])*o,q[2]+sin(q[3])*o]};
const ahead=v=>{if(v.x===undefined)return false;const c=cos(v.yaw),s=sin(v.yaw),t=(x,z,r)=>{const a=x-v.x,b=z-v.z,f=a*c+b*s;return f>0&&f<4.6+r+v.v*.8&&abs(-a*s+b*c)<1.5+r*.35};if(t(game.me.x,game.me.z,game.me.veh?1.6:.3))return true;if(game.own.some(o=>o.on&&o!==game.me.veh&&abs(o.x-v.x)<20&&t(o.x,o.z,1.2))){v.sl=(v.sl||0)+.016;v.sol=simT+1.6;return v.sl<.12&&v.v>2.4}v.sl=0;return false};
function driveMe(v,dt){const C=CARS[v.k],r=nearRoad(v.x,v.z),off=!r||r[0]>1,vm=(off?C.off||(C.bike?14:10):C.v)*(hsr(v)>.5?.6:1);let sx=game.ax;const gas=motor(v)?game.agas:0,brk=game.abrk;yakitAdim(v,dt,gas);
  let a=gas*C.a*max(0,1-v.v/vm)-Math.sign(v.v)*(.35+abs(v.v)*.045);if(brk)a=v.v>.4?(AY.yer&&YG.i<.5?-9:YG.i>.3?-10:-13):-3.2*(v.v>-5.5?1:0);if(v.v>vm&&off)a-=7;const g=(ground(v.x+cos(v.yaw)*1.5,v.z+sin(v.yaw)*1.5)-ground(v.x-cos(v.yaw)*1.5,v.z-sin(v.yaw)*1.5))/3;if(gas||abs(v.v)>1)a-=g*3.2;
  const o=v.v;v.v+=a*dt;if(!gas&&!brk&&o*v.v<0||!gas&&!brk&&abs(v.v)<.12)v.v=0;
  // yaya görünce fren
  const c=cos(v.yaw),s=sin(v.yaw);if(v.v>1.6)for(const q of game.peds){const[x,z]=pedAt(q),A=x-v.x,b=z-v.z,f=A*c+b*s;if(f>0&&f<C.L+1.8+v.v*.55&&abs(-A*s+b*c)<(C.bike?.75:1.35)){v.v=max(1.5,v.v-30*dt);if(!(game.pw>simT)){game.pw=simT+4;say('Yayaya yol ver.',1.6)}break}for(const q of game.yg||[]){const A=q[0]-v.x,b=q[1]-v.z,f=A*c+b*s;if(f>0&&f<C.L+1.8+v.v*.55&&abs(-A*s+b*c)<(C.bike?.75:1.35))v.v=max(0,v.v-30*dt)}}
  const mx=min(C.bike?.5:.6,Math.atan(C.wb*(AY.yer&&YG.i<.5?10.5:YG.i>.3?12:14)/max(4,v.v*v.v)));v.steer+=(sx*mx-v.steer)*min(1,dt*(sx?3.4:8));v.yaw+=v.v/C.wb*Math.tan(v.steer)*dt;v.x+=cos(v.yaw)*v.v*dt;v.z+=sin(v.yaw)*v.v*dt;v.spin+=v.v*dt/(C.bike?.3:.33);
  const lat=v.v*v.v/C.wb*Math.tan(v.steer)/9.8;v.lean+=((C.bike?clamp(lat*.12,-.14,.14):-clamp(lat,-1,1)*.045)-v.lean)*min(1,dt*(C.bike?4:6));
  v.stk=(gas||brk)&&abs(v.v)<.9?(v.stk||0)+dt:0;let hx=0,hz=0,hit=0;for(const k of C.bike?[.5,-.5]:[1.12,0,-1.12]){const p=pushOut(v.x+cos(v.yaw)*C.L*k,v.z+sin(v.yaw)*C.L*k,C.bike?.36:.9,v);if(p[2]){hx+=p[0];hz+=p[1];hit++;v.yaw+=clamp((-p[0]*sin(v.yaw)+p[1]*cos(v.yaw))*k*.25,-.06,.06)}}
  v.hw=hit?simT:v.hw;if(v.stk>2.6&&simT-(v.hw??-9)<.5&&!game.peds.some(q=>{const p=pedAt(q);return hypot(p[0]-v.x,p[1]-v.z)<3.4})){freeCar(v);return}
  if(hit){v.x+=hx/hit;v.z+=hz/hit;const l=hypot(hx,hz)||1,n=(hx*cos(v.yaw)+hz*sin(v.yaw))/l,im=-n*v.v;if(im>.3){hasar(v,im,hx,hz);if(im>4&&!(game.th>simT)){game.th=simT+.6;thud();if(game.job?.s===2){game.job.hit++;say('Dikkatli sür, bahşiş düşüyor.')}}v.v*=1-min(1,abs(n)*1.15)}}
  v.x=clamp(v.x,-W+8,W-8);v.z=clamp(v.z,-H+8,H-8)}
const setY=(v,dt)=>{const w=CARS[v.k].wb/2,a=ground(v.x+cos(v.yaw)*w,v.z+sin(v.yaw)*w),b=ground(v.x-cos(v.yaw)*w,v.z-sin(v.yaw)*w),k=min(1,dt*14);v.y+=((a+b)/2-v.y)*k;v.pt=(v.pt||0)+(Math.atan2(a-b,2*w)-(v.pt||0))*k};
function walkMe(m,dt){const l=min(1,hypot(game.ax,game.ay)),y=cam.yaw;let T=0;if(l>.12){const f=[-sin(y),-cos(y)],r=[cos(y),-sin(y)],dx=f[0]*game.ay+r[0]*game.ax,dz=f[1]*game.ay+r[1]*game.ax,h=Math.atan2(dz,dx);T=l<.55?1.7*l/.55:mix(1.7,6,(l-.55)/.45);if(game.fp){m.yaw+=wrapA(Math.atan2(-cos(y),-sin(y))-m.yaw)*min(1,dt*14);m.mv=h}else{m.yaw+=wrapA(h-m.yaw)*min(1,dt*11);m.mv=m.yaw}}else if(game.fp)m.yaw=Math.atan2(-cos(y),-sin(y));
  m.sp+=(T-m.sp)*min(1,dt*(m.air>0?2:9));const d=m.sp*dt,h=m.mv??m.yaw;m.x+=cos(h)*d;m.z+=sin(h)*d;m.ph+=d*mix(4.4,2.15,clamp((m.sp-1.8)/2.6,0,1));for(let i=0;i<2;i++){const p=pushOut(m.x,m.z,.32);if(!p[2])break;m.x+=p[0];m.z+=p[1]}
  m.x=clamp(m.x,-W+4,W-4);m.z=clamp(m.z,-H+4,H-4);const g=ground(m.x,m.z);if(m.air>0){m.vy-=13*dt;m.y+=m.vy*dt;m.air+=dt;if(m.y<=g&&m.vy<0){m.y=g;m.air=0;m.vy=0}}else m.y=g}
function gameStep(dt){const G=game,m=G.me;if(G.panel){engine(null);radyoAdim();return}
  const kx=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0),ky=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0);G.ax=clamp((m.veh?G.ok||0:G.jx)+kx,-1,1);G.ay=clamp(G.jy+ky,-1,1);G.agas=max(G.gas,ky>0?1:0);G.abrk=max(G.brk,ky<0?1:0);
  if(G.mode==='baslik'){sceneList(dt);const c=PL.find(o=>o.m==='celsus');Object.assign(cam,{x:c.x,z:c.z,d:60});HL[3]=0;return}
  if(G.mode==='yarat'){m.sp=0;m.y=ground(m.x,m.z);sceneList(dt);return}
  if((G.pt-=dt)<0){G.pt=.5;G.peds=folk.filter(q=>q[7]>0&&abs(q[0]-m.x)<45&&abs(q[2]-m.z)<45);traffic();if(G.tgt&&G.rt){const r=G.rt.p;let b=1e9,bi=1;for(let i=1;i<min(r.length,40);i++){const d=segD([r[i-1],r[i]],m.x,m.z)[0];if(d<b-.01)b=d,bi=i}if(b>35)target(G.tgt);else{r.splice(0,bi,[m.x,m.z]);let L=0;for(let i=1;i<r.length;i++)L+=hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]);G.rt.L=L}}}
  const n=Math.ceil(dt/.034),h=dt/n;for(let i=0;i<n;i++)m.veh?driveMe(m.veh,h):walkMe(m,h);if(m.veh){setY(m.veh,dt);m.x=m.veh.x;m.z=m.veh.z;m.y=m.veh.y;m.yaw=m.veh.yaw}engine(m.veh);jobStep(dt);hayatAdim(dt);radyoAdim();if(G.after&&(G.after.t-=dt)<=0)G.after=null;
  // kamera arkadan gelir
  if(simT>G.look){const b=Math.atan2(-cos(m.yaw),-sin(m.yaw)),v=m.veh;if(v){if(abs(v.v)>.6||G.fp)cam.yaw+=wrapA(b-cam.yaw)*min(1,dt*(G.fp?12:3.2));cam.pit+=((G.fp?fpPit():.2)-cam.pit)*min(1,dt*2)}else if(!G.fp&&m.sp>1)cam.yaw+=wrapA(b-cam.yaw)*min(1,dt*1.1*abs(G.ax))}
  const D=m.veh?CARS[m.veh.k].bike?5.4:CARS[m.veh.k].m==='van'?10.5:8.3:4.2;G.cd+=(D+(m.veh?min(2.2,abs(m.veh.v)*.07):0)-G.cd)*min(1,dt*3);sceneList(dt);
  if((G.ut=(G.ut||0)-dt)<0){G.ut=HAFIF?.13:.06;const v=m.veh,c=!v&&nearCar();miniMap();jobCard();$g('#saat').textContent=GUN[G.gun]+' '+String(floor(hour)).padStart(2,'0')+':'+String(floor(hour%1*60)).padStart(2,'0');for(const[k,s]of[['zip',!v],['gaz',v],['fren',v],['korna',v],['ok',v],['stick',!v]])$g('#'+k).hidden=!s;const b=$g('#bin');b.hidden=!(v||c);b.textContent=v?'İn':'Bin';const hz=$g('#hiz');hz.hidden=!v;$g('#rad').hidden=!v||!!CARS[v.k].bike;$g('#korna').textContent=v&&CARS[v.k].siren?'Siren':'Korna';if(v)hz.innerHTML=Math.round(abs(v.v)*3.6)+'<small>km/sa</small><span class="gs'+(yak(v)<.15?' az':'')+'">Benzin<i><u style="width:'+Math.round(yak(v)*100)+'%"></u></i></span>'+(hsr(v)>.02?'<span class="gs'+(hsr(v)>.5?' az':'')+'">Hasar<i><u style="width:'+Math.round(hsr(v)*100)+'%"></u></i></span>':'');const yi=yerIsi(),ib=$g('#ist');ib.hidden=!yi;if(yi){ib.textContent=yi[0];ib.onclick=yi[1]}}
  if((G.st=(G.st||0)+dt)>10){G.st=0;store()}}
function simTick(dt){simT+=dt;for(const v of mov)drive(v,dt);if(rail)runTrain(dt);gameStep(dt)}
function traffic(){const m=game.me,E=net().E;for(let i=0;i<mov.length;i++){const v=mov[i];if(i>=42&&hypot(v.x-m.x,v.z-m.z)>60)continue;if(ahead(v)&&v.v<.5)v.bl=(v.bl||0)+.5;else v.bl=max(0,(v.bl||0)-.1);if((v.dol||hypot(v.x-m.x,v.z-m.z)<460)&&(v.bl||0)<7)continue;for(let k=0;k<8;k++){const a=Math.random()*6.28,r=150+Math.random()*250,c=E.get(floor((m.x+cos(a)*r)/100)+','+floor((m.z+sin(a)*r)/100));if(!c)continue;const e=pickR(c);if(hypot(e[0].p[0]-m.x,e[0].p[1]-m.z)<110)continue;v.a=e[0];[v.b,v.o]=e[1];v.t=0;v.yaw=null;v.v=5;v.bl=0;drive(v,.001);break}}}
function sceneList(dt){const G=game,m=G.me,D=G.draw={man:[],car:[],bike:[],bea:null},v=m.veh,see=o=>hypot(o.x-m.x,o.z-m.z)<170,nt=L?.night>.35;
  for(const o of G.own){if(!o.on||!see(o))continue;const C=CARS[o.k],mine=o===v,W0=rig(o.x,o.y+LKG*(C.bike?1.02:1),o.z,o.yaw,o.pt||0,mine?o.lean:C.bike?-.13:0),q={m:C.m,W:W0,spin:o.spin,steer:o.steer||(C.bike&&!mine?-.35:0),c:C.c,lit:mine,brk:mine&&G.abrk,dn:o.dn,box:C.kutu||o.k==='moto'||game.job?.t==='kurye'&&C.bike&&mine};(C.bike?D.bike:D.car).push(q);if(C.taxi)D.bike.push({...q,m:'sign',lit:1});if(C.siren)D.bike.push({...q,m:'bar',lit:mine&&o.si,brk:simT%.5>.25});
    if(mine&&C.bike){const B=mul(W0,new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,-.17,-.045,0,1])),p=sitPose(),kd=G.ch.kind;m.H=mul(B,rotZ(0,.95,-p.A[8]));D.man.push({ch:G.ch,kind:kd[0]==='w'?'w1':kd,W:B,A:p.A,fp:G.fp?1:0});if(!G.fp)D.bike.push({m:'helm',W:m.H,spin:0,steer:0,c:C.c,lit:0})}}
  // trafikteki taksi levhası, polis tepe lambası ve kuryeler
  for(const o of mov){const d=hypot(o.x-m.x,o.z-m.z),kur=o.ty==='scoot';if(d>(kur?150:75)||!kur&&o.ty!=='polis'&&o.ty!=='taxi')continue;
    const c=cos(o.yaw),s=sin(o.yaw),w=kur?.67:1.33,a=ground(o.x+c*w,o.z+s*w),b=ground(o.x-c*w,o.z-s*w),W=rig(o.x,(a+b)/2+LKG,o.z,o.yaw,Math.atan2(a-b,2*w),0);
    if(!kur){D.bike.push({m:o.ty==='taxi'?'sign':'bar',W,spin:0,steer:0,c:o.c,lit:1,brk:(simT+o.f)%.5>.25&&o.ty==='polis'});continue}
    o.sp=(o.sp||0)+o.v*dt/.3;D.bike.push({m:'scoot',W,spin:o.sp,steer:0,c:o.c,lit:1,box:1,brk:o.v<1});
    const B=mul(W,new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,-.17,-.045,0,1])),p=sitPose();D.man.push({ch:o.ch,kind:'m2',W:B,A:p.A,far:d>22});D.bike.push({m:'helm',W:mul(B,rotZ(0,.95,-p.A[8])),spin:0,steer:0,c:o.c,lit:0})}
  if(v?.si&&!(G.sir>simT)){G.sir=simT+.42;G.sk=!G.sk;beep(G.sk?930:700,.42,.045,'triangle')}
  if(!v){const p=poseOf(m,simT);D.man.push({ch:G.ch,W:rig(m.x,m.y+LKG+p.bob+(m.air>0?0:0),m.z,m.yaw),A:p.A,fp:G.fp&&G.mode==='oyna'?1:0})}
  const wait=(ch,x,z,yaw,sp,ph)=>{const p=poseOf({sp,ph,air:0},simT+2);D.man.push({ch,W:rig(x,ground(x,z)+LKG+p.bob,z,yaw),A:p.A,far:hypot(x-m.x,z-m.z)>25})},j=G.job;
  if(j&&j.t==='taksi'&&j.s<2&&see(j.a)){const e=clamp(j.w,0,1),x=mix(j.a.sx,m.x,e*.75),z=mix(j.a.sz,m.z,e*.75);if(e<.92)wait(j.who,x,z,Math.atan2(m.z-j.a.sz,m.x-j.a.sx),e>0?1.5:0,e*8)}
  if(G.after?.t>0){const k=G.after,u=min(1,(9-k.t)/9);wait(k.ch,k.x+u*2,k.z+u*2,.78,1.2,u*9)}
  hayatSahne(D,wait,dt);if(G.tgt&&see(G.tgt))D.bea=[G.tgt.x,ground(G.tgt.x,G.tgt.z),G.tgt.z];
  cam.x=m.x;cam.z=m.z;cam.d=G.fp&&G.mode==='oyna'?3:G.mode==='yarat'?G.face?1.2:4.2:G.cd;
  HL[3]=v&&nt?1:0;if(v){const c=cos(v.yaw),s=sin(v.yaw),l=CARS[v.k].bike?.7:2;HL[0]=v.x+c*l;HL[1]=v.y+1;HL[2]=v.z+s*l;HL[4]=c*.985;HL[5]=(v.pt||0)-.1;HL[6]=s*.985}}
function gameCam(){const G=game,m=G.me,v=m.veh,w=cv.clientWidth,h=cv.clientHeight,asp=w/h,cr=G.mode==='yarat',ti=G.mode==='baslik',f=1/Math.tan((asp<.8?1.05:.86)/2);let z,off=.0,n=.22;
  if(ti){const c=PL.find(o=>o.m==='celsus'),a=1.2+.42*sin(simT*.06),d=40+7*sin(simT*.043);z=[sin(a)*.985,.17,cos(a)*.985];const T=[c.x-cos(a)*-9,ground(c.x,c.z)+9,c.z+sin(a)*-9];T[0]=c.x-cos(a)*11;T[2]=c.z+sin(a)*11;eye=T.map((q,i)=>q+z[i]*d);eye[1]=max(eye[1],ground(eye[0],eye[2])+2.2);cam.pit=.17;cam.yaw=a}
  else if(cr){const land=asp>1,a=G.cy;z=[cos(a)*.996,.08,sin(a)*.996];off=land?0:G.face?.5:.56;const T=[m.x,m.y+LKG+(G.face?1.6:.92),m.z];if(land){T[0]+=z[2]*(G.face?.24:.85);T[2]-=z[0]*(G.face?.24:.85)}eye=T.map((q,i)=>q+z[i]*cam.d);cam.pit=.08;cam.yaw=Math.atan2(z[0],z[2])}
  else{const p=G.fp?clamp(cam.pit,-1.1,1.2):cam.pit=clamp(cam.pit,-.25,1.3);cam.pit=p;z=[sin(cam.yaw)*cos(p),sin(p),cos(cam.yaw)*cos(p)];
    if(G.fp){n=.09;if(!v){eye=[m.x+cos(m.yaw)*.1,m.y+LKG+1.67+(m.air>0?0:abs(cos(m.ph))*.03*min(1,m.sp)),m.z+sin(m.yaw)*.1]}else if(CARS[v.k].bike){eye=m.H?tr(m.H,[-.22,1.73,0]):[m.x,m.y+1.6,m.z]}else{const c=hs2[CARS[v.k].m+'H'],W0=rig(v.x,v.y+LKG,v.z,v.yaw,v.pt||0,v.lean),t=CARS[v.k].m;eye=tr(W0,{sedan:[.72,1.46,0],hatch:[.7,1.48,0],klasik:[.62,1.4,0],taksi:[.72,1.46,0],polis:[.74,1.68,0],suv:[.74,1.68,0],van:[1.9,2.1,0],pickup:[.95,1.74,0]}[t])}}
    else{const T=[m.x,m.y+(v?CARS[v.k].bike?1.45:1.5:1.55)+LKG,m.z];let D=G.cd;for(let t=.5;t<G.cd+.4;t+=.3){const x=T[0]+z[0]*t,y=T[1]+z[1]*t,q=T[2]+z[2]*t;if(y<ground(x,q)+.45||(gB.get(ck(x,q))||[]).some(o=>o.top>y&&o.t!=='roof'&&inPoly(o.q,x,q))){D=max(.7,t-.45);break}}G.zd=G.zd===undefined||D<G.zd?D:min(D,G.zd+.12);eye=T.map((q,i)=>q+z[i]*G.zd);eye[1]=max(eye[1],ground(eye[0],eye[2])+.4)}}
  const vw=look(eye,z,[0,1,0]),fr=9500,p=new Float32Array([f/asp,0,0,0,0,f,0,0,0,-off,(fr+n)/(n-fr),-1,0,0,2*fr*n/(n-fr),0]);view={vp:mul(p,vw.m),v:vw,f,asp,off,w,h}}
const HL=new Float32Array(8);
// bakış: ekranın boş yerinde sürükle
{const lp=new Map();cv.addEventListener('pointerdown',e=>{if(!game)return;cv.setPointerCapture(e.pointerId);lp.set(e.pointerId,loc(e.clientX,e.clientY))});cv.addEventListener('pointermove',e=>{const p=lp.get(e.pointerId);if(!p||!game)return;const l0=loc(e.clientX,e.clientY),dx=l0[0]-p[0],dy=l0[1]-p[1];p[0]=l0[0];p[1]=l0[1];if(game.mode==='yarat'){game.cy+=dx*.01;return}const k=game.fp?-1:1;cam.yaw-=dx*.0065;cam.pit+=dy*.005;game.look=simT+(game.me.veh?1.6:2.5)});const u=e=>lp.delete(e.pointerId);cv.addEventListener('pointerup',u);cv.addEventListener('pointercancel',u)}

(async()=>{try{
  if(!gl)throw Error('Bu tarayıcıda WebGL 2 kapalı; 3D sahne açılamıyor.');
  const[D,sa,co]=await Promise.all([load(),pic(RG.dir+'sat.jpg'),pic(RG.dir+'cover.png')]);SAT=sa;{const c=document.createElement('canvas');c.width=co.width;c.height=co.height;const g=c.getContext('2d');g.drawImage(co,0,0);COV={w:co.width,h:co.height,d:g.getImageData(0,0,co.width,co.height).data}}await new Promise(r=>setTimeout(r,20));layout();build(D);setup();if(cv.clientWidth<600)cam.d=620;
  dirty=false;setPlay(play);clock();loadModels().then(()=>{if(!dead)begin()});window.__s={dolBasla,dolVer,dolKaldir,CV,radyoUret,RAD,AY,ISE,ISK,ISL,DUR,BNZ,KMR,PZ,YG,isHal,hasar,pazarAcik,get TMR(){return TMR},ayarla,NYP,mov,tren(){const i=3,s=rail.s-30+i*19.6,q=railAt(s-7),r=railAt(s+7);return{x:(q[0]+r[0])/2,z:(q[1]+r[1])/2,yaw:Math.atan2(r[1]-q[1],r[0]-q[0])}},get sev(){return[sev,tavan,cap,KAL]},step:simTick,MAP:()=>MAPD,gX,gB,ck,inPoly,segD,nearRoad,get game(){return game},title,panel,newJob,pushOut,useCar,startPlay,places,route,roadSpot,swapView,get t(){return simT},get hd(){return HD&&Object.fromEntries(Object.entries(hs2).filter(e=>e[1].n).map(e=>[e[0],e[1].n]))},ground,nearRoad,inPoly,added,newLots,get prog(){return P},skip(t){film.t=t},get film(){return film&&film.t},set rel(v){relOn=v},cars,parks:()=>parks,bench,folk,cam,ask,pick,fly,B,setPlay,set h(v){hour=v},get n(){return{b:B.length,sat:B.filter(o=>o.m).length,lots:added.lots,mov:mov.length,g:G.n,m:M.n,trees:trees.length,cars:cars.length,rails:RL.n,car:PM.sedan?.n,man:PM.man?.n,bench:bench.length,lamps:lamps.length,folk:folk.length,signs:signs.length,rail:rail?.L,E:mov.E.length}}};
}catch(e){$('msg').textContent=e.message;$('bar').hidden=true;console.error(e)}})();
return{rg:RG,kill(){dead=true;cancelAnimationFrame(anim);try{gl?.getExtension('WEBGL_lose_context')?.loseContext()}catch(e){}}}
}
// ---------- tek harita: Selçuk doğuda, Efes batıda
{const S=(x,z)=>({x:x+1429.1,z:z-91.6}),E=(x,z)=>({x:x-2817.4,z:z+880.2});
scene({name:'Selçuk ve Efes',dir:'',size:906634,cam:{...S(-1560,-190),d:560,yaw:-.55,pit:.42},gar:[74,-212],start:{x:62,z:-158,yaw:1.2},town:()=>true,cars:180,
  pl:[{n:'Sokakta gez',...S(-1440,-165),y:0,d:48,w:.6,p:.13,hide:1},
    {n:'Selçuk',big:1,...S(-1560,-190),y:60,d:900,w:-.55,p:.45},{n:'Efes',big:1,...E(120,150),y:60,d:620,w:-1.15,p:.42},
    {n:'Ayasuluk Kalesi',...S(-1800,-610),y:16,d:420,w:-.5},{n:'İsa Bey Camii',...S(-1976,-262),y:30,d:230,w:-.7},{n:'Aziz Yuhanna Bazilikası',...S(-1797,-315),y:9,d:300,w:.3},{n:'Artemis Tapınağı',...S(-2118,-6),y:19,d:240,w:.5},{n:'Selçuk Garı',...S(-1360,-140),y:10,d:230,w:1.1},{n:'Efes Müzesi',...S(-1801,84),y:11,d:230,w:.2},{n:'Otogar',...S(-1636,-1026),y:8,d:350,w:-.4},
    {n:'Kuretler’de yürü',...E(183.2,300.2),y:0,d:32,w:.87,p:.12,hide:1},{n:'Celsus Kütüphanesi',m:'celsus',y:20,d:62,w:1.2,p:.2},{n:'Büyük Tiyatro',m:'theatre',y:34,d:210,w:-1.25,p:.42},{n:'Hadrian Tapınağı',m:'hadrian',y:9,d:26,w:-.785,p:.2},{n:'Yamaç Evler',m:'shelter',y:14,d:190,w:.5,p:.5},{n:'Odeon',m:'odeon',y:11,d:110,w:.2,p:.5},{n:'Liman Caddesi',...E(20,60),y:7,d:170,w:-1.3,p:.3},{n:'Meryem Kilisesi',m:'church',y:8,d:230,w:.3,p:.5},{n:'Stadyum',m:'stadium',y:8,d:300,w:.3,p:.5}],
  film:s=>[{...S(-1500,-150),d:1900,yaw:-1.3,pit:.55},{...S(-1790,-560),d:430,yaw:-.7,pit:.36},{...S(-1930,-270),d:260,yaw:.1,pit:.4},{...S(-1370,-140),d:210,yaw:1.1,pit:.42},{x:s.x,z:s.z,d:170,yaw:s.w+.5,pit:.95},{x:s.x,z:s.z,d:s.d,yaw:s.w,pit:.2},{x:s.x-Math.sin(s.w)*22,z:s.z-Math.cos(s.w)*22,d:s.d,yaw:s.w,pit:.17},{x:s.x,z:s.z,d:170,yaw:s.w+.3,pit:.8},{...S(-2118,-6),d:420,yaw:.9,pit:.45},{x:-1500,z:250,d:900,yaw:1.2,pit:.4},{...E(330,120),d:640,yaw:1.1,pit:.62},{...E(200,40),d:230,yaw:.7,pit:.68},{...E(78,200),d:75,yaw:1.25,pit:.24},{...E(183.2,300.2),d:32,yaw:.87,pit:.16},{...E(217,330),d:32,yaw:.87,pit:.16},{...E(420,460),d:190,yaw:.6,pit:.5},{x:-900,z:400,d:4200,yaw:-.2,pit:.6}]})}
