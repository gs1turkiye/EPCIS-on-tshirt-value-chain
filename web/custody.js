// Synthetic controlled blend. Keep the calculation record outside the EPCIS document.
function model(yieldPct) {
  const yarn = 672 + 3 * yieldPct;
  const fabric = yarn - 36;
  const finished = fabric - 90;
  const share = (yarn - 672) / yarn;
  const ids = ['V01','R01','Y01','FA1','FB1','T01','T01'];
  const mass = [700,300,yarn,500,fabric-500,finished,finished];
  const inputs = [[],[],[[0,700],[1,300]],[[2,520]],[[2,yarn-520]],[[3,500],[4,fabric-500]]];
  const gtin = [1,2,3,4,4,5,5];
  const prefix = 'urn:placeholder:';
  const lot = i => 'GTIN-'+gtin[i]+':LOT-'+ids[i];
  const qty = ([i,quantity]) => ({epcClass:prefix+lot(i),quantity,uom:'KGM'});
  const events = inputs.map((lots,i)=>{
    const site = prefix+'GLN-'+(i+1);
    const common = {
      eventID:prefix+'COC-'+ids[i],eventTime:'2026-01-0'+(i+1)+'T10:00:00+03:00',
      eventTimeZoneOffset:'+03:00',bizLocation:{id:site},readPoint:{id:site+':READPOINT-1'}
    };
    const output = i===5 ? {epcClass:prefix+lot(i),quantity:finished*5,uom:'EA'} : qty([i,mass[i]]);
    return lots.length ? {...common,type:'TransformationEvent',bizStep:'commissioning',
      inputQuantityList:lots.map(qty),outputQuantityList:[output]} :
      {...common,type:'ObjectEvent',action:'OBSERVE',bizStep:'inspecting',quantityList:[output]};
  });
  const epcis = {'@context':['https://ref.gs1.org/standards/epcis/epcis-context.jsonld'],
    type:'EPCISDocument',schemaVersion:'2.0',creationDate:'2026-01-07T09:00:00Z',epcisBody:{eventList:events}};
  const record = {
    example:true,method:'controlled blending',period:['2026-01-01','2026-01-31'],
    recycledFeedstock:'post-consumer textile, non-EU',virginYield:0.96,recycledYield:yieldPct/100,
    relativeYield:yieldPct/96,unitMassKg:0.2,
    assumption:'Uniform blend after spinning, proportional losses, cotton only, no trims',
    lots:events.map((event,i)=>({lot:lot(i),eventID:event.eventID,facility:event.bizLocation.id,
      massKg:mass[i],recycledFraction:i<2?i:share,evidence:'DEMO-'+ids[i],
      lossKg:i<2?null:inputs[i].reduce((sum,p)=>sum+p[1],0)-mass[i]}))
  };
  return {mass,inputs,lot,events,share,epcis,record};
}

if (typeof module !== 'undefined') module.exports = model;
else {
const get = id => document.getElementById(id);
let en = new URLSearchParams(location.search).get('lang')==='en';
let selected=5, rate=88;
const t=(tr,eng)=>en?eng:tr;
const num=n=>n.toLocaleString(t('tr-TR','en-GB'),{maximumFractionDigits:2});
const pct=n=>en?num(100*n)+'%':'%'+num(100*n);
const kg=n=>num(n)+' kg';
const metric=(label,value)=>'<div class="metric"><span>'+label+'</span><b>'+value+'</b></div>';
const pairs=[[0,2],[1,2],[2,3],[2,4],[3,5],[4,5],[5,6]];
function connect(){
  const svg=get('links'), cards=document.querySelectorAll('.stage');
  const rect=svg.getBoundingClientRect(), vertical=matchMedia('(max-width:940px)').matches;
  svg.innerHTML=pairs.map(([a,b])=>{
    const start=cards[a].getBoundingClientRect(),end=cards[b].getBoundingClientRect();
    const pos=(r,last)=>vertical?[r.left-rect.left+r.width/2,(last?r.top:r.bottom)-rect.top]:
      [(last?r.left:r.right)-rect.left,r.top-rect.top+r.height/2];
    let [x,y]=pos(start,false), [u,v]=pos(end,true);
    const stroke=[a,b].includes(selected)?'#167652':'#839d93';
    const path=vertical?'L'+u+' '+v:'C'+(x+u)/2+' '+y+' '+(x+u)/2+' '+v+' '+u+' '+v;
    const angle=vertical?Math.atan2(v-y,u-x)*180/Math.PI:0;
    return '<path fill="none" stroke="'+stroke+'" stroke-width="2" d="M'+x+' '+y+path+'"/><path fill="'+stroke+'" transform="translate('+u+' '+v+') rotate('+angle+')" d="M0 0L-10 -5V5Z"/>';
  }).join('');
}
function render(){
  document.documentElement.lang=get('lang').value=t('tr','en');
  document.title=get('heading').textContent=t('Gözetim zinciri','Chain of custody');
  get('back').textContent=t('← Değer zinciri haritası','← Value chain map');
  get('back').href='index.html?lang='+get('lang').value;
  const {mass,inputs,lot,events,share,epcis,record}=model(rate);
  const names=t(['Yeni pamuk','Geri dönüştürülmüş pamuk','İplik üretimi','Dokuma A','Dokuma B','Konfeksiyon','DPP önizlemesi'],
    ['Virgin cotton','Recycled cotton','Spinning','Weaving A','Weaving B','Garment assembly','DPP preview']);
  get('claim').innerHTML = '<p class="eyebrow">'+t('Örnek dijital ürün pasaportu · Pamuklu tişört','Example digital product passport · Cotton T-shirt')+'</p>'+
    '<h2><span id="fraction">'+pct(share)+'</span>'+t('geri dönüştürülmüş pamuk','recycled cotton')+'</h2>'+
    '<p>'+t('Bu tişörtün pasaportundaki oranı nasıl kontrol edebiliriz? Önce hangi kumaşların kullanıldığını bulalım. Ardından iplik ve pamuk kayıtlarına bakalım.',
      'How can we check the claim on this T-shirt? First find the fabrics used to make it. Then follow the records back to the yarn and cotton.')+'</p>'+
    '<button id="start">'+t('Bu beyanın kaynağını incele','Trace this claim')+' →</button>';
  get('start').onclick=()=>visit(5);
  get('intro').innerHTML='<div><p class="eyebrow">'+t('Örnek senaryo · Kontrollü karışım','Example scenario · Controlled blending')+
    '</p><b>'+t('Üretim akışı · Pamuktan tişörte','Production flow · Cotton to T-shirt')+'</b><p class="note">'+
    t('Tişörtteki oranı kontrol etmek için kartlara tıkla. Her aşamada hangi partiden ne kadar malzeme kullanıldığını görebilirsin.',
    'Select a card to trace the figures back to the batches and quantities used at each stage.')+
    '</p></div><label>'+t('300 kg geri dönüştürülmüş pamuktan ipliğe geçen','Recycled cotton retained from 300 kg')+
    '<select id="rate"><option value="88">'+t('264 kg (%88)','264 kg (88%)')+'</option><option value="96">'+t('288 kg (%96)','288 kg (96%)')+'</option></select></label>';
  get('rate').value=rate;
  get('rate').onchange=e=>{rate=Number(e.target.value);render();get('rate').focus()};
  const columns=[1,1,2,3,3,4,5],rows=['1','2','1 / 3','1','2','1 / 3','1 / 3'];
  const shareLabel=t('geri dönüştürülmüş','recycled');
  const units=num(mass[5]*5)+t(' tişört',' T-shirts');
  const caption=[t('Birincil lif','Virgin fibre'),t('Tüketim sonrası · AB dışı','Post-consumer · non-EU'),
    pct(share)+' '+shareLabel,kg(520)+t(' iplik',' yarn'),kg(mass[2]-520)+t(' iplik',' yarn'),kg(mass[5]),shareLabel];
  get('diagram').innerHTML='<svg id="links" aria-hidden="true"></svg>'+names.map((name,i)=>
    '<button class="stage '+([2,5,6].includes(i)?'wide ':'')+(i===6?'end':'')+'" aria-pressed="'+(i===selected)+'" style="grid-column:'+columns[i]+';grid-row:'+rows[i]+'"><small>'+
    (i===6?'DPP':lot(i).split(':')[1])+'</small><b>'+name+'</b><strong>'+
    (i===6?pct(share):i===5?units:kg(mass[i]))+'</strong><span>'+caption[i]+'</span></button>').join('');
  document.querySelectorAll('.stage').forEach((btn,k)=>btn.onclick=()=>visit(k));
  const i=selected,j=Math.min(5,i),r=record.lots[j],event=events[j];
  const questions=t([
    'Yeni pamuğun ne kadarı ipliğe geçti?',
    'Geri dönüştürülmüş pamuk nereden geldi?',
    'Karışımdaki %30, iplikte neden '+pct(share)+' oldu?',
    'Dokuma A hangi ipliği kullandı?',
    'Dokuma B hangi ipliği kullandı?',
    'Tişört hangi kumaşlardan dikildi?',
    'Tişörtteki oran hangi kayda dayanıyor?'
  ],[
    'How much virgin cotton went into the yarn?',
    'Where did the recycled cotton come from?',
    'How did 30% in the blend become '+pct(share)+' in the yarn?',
    'Which yarn did mill A use?', 'Which yarn did mill B use?',
    'Which fabrics went into the T-shirt?', 'Which record supports the claim?'
  ]);
  if(rate===96) questions[2]=t('İplikteki oran neden %30 kaldı?','Why did the yarn retain the 30% share?');
  const facts=[
    t('V01 partisindeki 700 kg yeni pamuğun 28 kg’ı iplik üretiminde kayboldu. Kalan 672 kg, Y01 ipliğine girdi.',
      'Spinning removed 28 kg from the 700 kg in lot V01. The remaining 672 kg went into yarn lot Y01.'),
    t('R01 kaydı, 300 kg pamuğun AB dışında tüketim sonrası tekstil atığından elde edildiğini belirtiyor. Bunun '+3*rate+' kg’ı ipliğe geçti. Gerçek bir denetimde kaynağı doğrulamak için tedarikçinin işlem belgesi de gerekir.',
      'R01 records 300 kg of cotton from post-consumer textile waste outside the EU. Spinning retained '+3*rate+' kg. An audit would also need the supplier’s transaction document to verify the origin.'),
    t('İki tesis de Y01 ipliğini kullandı. Başlangıçta 1.000 kg pamuğun 300 kg’ı geri dönüştürülmüştü. '+
      (rate===88?'Bu liflerin %12’si, yeni pamuğun ise yalnızca %4’ü kayboldu. Bu yüzden geri dönüştürülmüş pamuğun payı düştü.':'Her iki pamuk türünde de kayıp %4 oldu. Bu yüzden karışımın oranı değişmedi.'),
      'Both mills used Y01 yarn. Initially 300 of 1,000 kg was recycled. '+(rate===88?'Spinning lost 12% of the recycled cotton but only 4% of the virgin cotton, reducing the recycled share.':'Both fibres lost 4%, so the proportion stayed the same.')),
    t('Dokuma A, Y01 partisinden 520 kg iplik aldı. 20 kg fireden sonra elde edilen 500 kg kumaş, FA1 koduyla konfeksiyona gitti.',
      'Mill A took 520 kg from yarn lot Y01. After 20 kg of losses, 500 kg of fabric went to assembly as FA1.'),
    t('Dokuma B, Y01 partisinin kalan '+kg(mass[2]-520)+' ipliğini aldı. 16 kg fireden sonra '+kg(mass[4])+' kumaşı FB1 koduyla konfeksiyona gönderdi.',
      'Mill B took the remaining '+kg(mass[2]-520)+' of Y01. After 16 kg of losses, it sent '+kg(mass[4])+' of fabric to assembly as FB1.'),
    t('T01 üretim kaydında iki kumaş partisi var. Dokuma A’dan 500 kg, Dokuma B’den '+kg(mass[4])+' kumaş geldi. Kesimde 90 kg fire çıktı. Kalan '+kg(mass[5])+' kumaştan her biri 200 gram olan '+units+' dikildi. Şimdi bir kumaş partisi seçin.',
      'The T01 record links two fabric lots. Mill A supplied 500 kg and mill B supplied '+kg(mass[4])+'. Cutting removed 90 kg. The remaining '+kg(mass[5])+' made '+units+' at 200 g each. Choose a fabric lot.'),
    t('Pasaport T01 partisine bağlı. Örnekte iplikten sonraki kayıplar iki pamuk türünü aynı oranda etkiliyor. Bu yüzden iplikteki pay tişörtte de korunuyor.',
      'The passport links to lot T01. In this example, losses after spinning affect both fibres equally, preserving the share in the T-shirt.')
  ];
  const previous = i===6 ? [5] : inputs[j].map(([index])=>index);
  const action = k=>'<button data-step="'+k+'">'+names[k]+' · '+lot(k).split(':')[1]+' →</button>';
  const steps='<div id="steps">'+previous.map(action).join('')+
    (i<2?'<button data-step="2">'+t('İplik hesabına dön','Review yarn calculation')+'</button>':'')+
    (i<5?'<button class="secondary" data-step="5">'+t('Kumaş seçimine dön','Choose fabric')+'</button>':'')+
    '<button class="secondary" id="return">'+t('Pasaporta dön','Back to passport')+'</button></div>';
  get('info').innerHTML='<div class="row"><div><p class="eyebrow">'+(i===6?t('Bağlantılı kayıt','Linked record'):event.type)+' · '+lot(j)+' · '+names[i]+'</p><h2>'+questions[i]+'</h2></div><a id="download" download="coc-'+rate+'.jsonld">'+t('EPCIS JSON-LD indir ↓','Download EPCIS JSON-LD ↓')+'</a></div><p class="story">'+facts[i]+'</p>'+steps+
    '<div class="metrics">'+metric(t('Tesis','Facility'),'GLN-'+(j+1))+metric(t('Girdi','Input'),i===6?'LOT-T01':inputs[j].map(([k,q])=>lot(k).split(':')[1]+' · '+kg(q)).join(' + ')||kg(mass[j]))+
    metric(t('Fire','Loss'),i===6||j<2?'—':kg(r.lossKg))+metric(t('Örnek kanıt','Example evidence'),r.evidence)+'</div>'+
    '<p class="note">'+t('Hesap dönemi: Ocak 2026 · İplikten sonra fireler tüm liflere orantılı dağıtılır. Her iki dokuma tesisi aynı karışımı kullanır.', 'Accounting period: January 2026 · Losses after spinning are proportional. Both mills use the same blend.')+'</p>'+
    (i===2?'<div class="math"><p><b>'+kg(rate*3)+' ÷ '+kg(mass[2])+' = '+pct(share)+'</b></p><div class="row"><b>'+t('İplikte geri dönüştürülmüş pay','Recycled share in yarn')+' · '+pct(share)+'</b><span>'+t('Girdide %30 · Göreli verim','30% input · Relative yield')+' '+rate+'/96 = '+num(rate/96)+'</span></div>'+
    '<div class="bar"><i style="width:'+100*share+'%"></i><i style="flex:1"></i></div><div class="row"><span>'+kg(rate*3)+' '+shareLabel+'</span><span>672 kg '+t('yeni pamuk','virgin cotton')+'</span></div></div>':'')+
    '<details><summary>'+t('EPCIS 2.0 · Seçili olay','EPCIS 2.0 · Selected event')+(i===6?t(' (konfeksiyon)',' (assembly)'):'')+'</summary><pre id="event"></pre></details>'+
    '<details><summary>'+t('Hesap ve kanıt referansları · Ocak 2026 · EPCIS dışı','Calculation and evidence references · January 2026 · Outside EPCIS')+'</summary><a id="ledger" download="example-'+rate+'.json">'+t('Hesap kaydını indir ↓','Download calculation record ↓')+'</a><pre id="record"></pre></details>';
  get('steps').querySelectorAll('[data-step]').forEach(btn=>btn.onclick=()=>visit(Number(btn.dataset.step)));
  get('return').onclick=()=>{
    get('trace').hidden=true;
    get('start').focus({preventScroll:true});
    window.scrollTo(0,0);
  };
  get('event').textContent=JSON.stringify({'@context':epcis['@context'],...event},null,2);
  get('record').textContent=JSON.stringify(record,null,2);
  get('ledger').href='data:application/json;charset=utf-8,'+encodeURIComponent(get('record').textContent);
  get('download').href='data:application/ld+json;charset=utf-8,'+encodeURIComponent(JSON.stringify(epcis,null,2));
  get('sources').innerHTML='<p>'+t('Temsili kimlikler ve miktarlar. Bu örnek sertifika, kütle dengesi doğrulaması veya resmi DPP oluşturmaz. Kaynak: Avrupa Komisyonu, EDF Textiles çalışma belgesi, §16 (2026), s. 45–50.',
    'Synthetic identifiers and quantities. No certification, mass balance verification or official DPP. Reference: European Commission, EDF Textiles working document, §16 (2026), pp. 45–50.')+'</p><a href="https://ref.gs1.org/standards/epcis/2.0.1/">GS1 EPCIS 2.0.1 ↗</a>';
  connect();
}
function visit(index){
  selected=index;
  get('trace').hidden=false;
  render();
  get('info').focus({preventScroll:true});
  get('info').scrollIntoView({block:'start'});
}
get('lang').onchange=e=>{en=e.target.value==='en';render()};
new ResizeObserver(connect).observe(get('diagram'));
render();
}