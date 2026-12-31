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
let selected=2, rate=88;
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
    '<p>'+t('Bu tişörtün üretimi 700 kg yeni pamuk ve 300 kg geri dönüştürülmüş pamukla başlıyor. Pamuk önce ipliğe, ardından iki ayrı tesiste kumaşa dönüşüyor. Bu yolculuğun pamuktan tişörte kadar EPCIS kayıtları yardımıyla nasıl izlenebileceğini görün.',
      'This T-shirt starts with 700 kg of virgin cotton and 300 kg of recycled cotton. The cotton is spun into yarn and woven into fabric at two different mills. See how EPCIS records let you trace the journey from cotton to T-shirt.')+'</p>'+
    '<p>'+t('Geri dönüştürülmüş pamuğun ne kadarının ipliğe geçtiğini değiştirin. Üretim kaybının pasaporttaki oranı nasıl etkilediğini görün.',
      'Change how much recycled cotton makes it into the yarn to see how production losses affect the percentage in the passport.')+'</p>'+
    '<button id="start">'+t('Üretim haritasına git','View the production map')+' ↓</button>';
  get('start').onclick=()=>{
    get('rate').focus({preventScroll:true});
    get('intro').scrollIntoView({block:'start'});
  };
  const recycled = 3 * rate;
  get('learning-title').textContent = rate === 88
    ? t('Pamuk karışımının %30’u geri dönüştürülmüş. Tişörtte bu oran neden %28,21?',
        'The cotton blend starts at 30% recycled content. Why does the T-shirt end up at 28.21%?')
    : t('Bu kez tişörtteki geri dönüştürülmüş pamuk oranı neden %30 kaldı?',
        'Why does the T-shirt still contain 30% recycled cotton this time?');
  const goals = [
    t('Bir fabrika 700 kg yeni pamukla 300 kg geri dönüştürülmüş pamuğu karıştırıyor. Yani her 100 kg pamuğun 30 kg’ı geri dönüştürülmüş.',
      'A mill mixes 700 kg of virgin cotton with 300 kg of recycled cotton. That gives us 30 kg of recycled cotton in every 100 kg.'),
    t('İplik yapılırken yeni pamuğun %4’ü, geri dönüştürülmüş pamuğun '+pct((100-rate)/100)+ (rate === 88 ? '’si' : '’ü') + ' kayboluyor. Geriye 672 kg yeni pamuk ve '+kg(recycled)+' geri dönüştürülmüş pamuk kalıyor.',
      'Spinning loses 4% of the virgin cotton and '+(100-rate)+'% of the recycled cotton. That leaves 672 kg of virgin cotton and '+kg(recycled)+' of recycled cotton.'),
    t(kg(mass[2])+' ipliğin '+recycled+' kg’ı geri dönüştürülmüş pamuk. Bu da '+pct(share)+' ediyor. Örnekte dokuma ve dikim sırasında iki pamuk türü aynı oranda azaldığı için bu pay değişmiyor.',
      'Of the '+kg(mass[2])+' of yarn, '+kg(recycled)+' is recycled cotton. That gives '+pct(share)+'. In this example, weaving and sewing remove equal proportions of both fibres, so the share stays the same.')
  ];
  get('learning-goals').replaceChildren(...goals.map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
  get('intro').innerHTML='<div><p class="eyebrow">'+t('Örnek senaryo · Kontrollü karışım','Example scenario · Controlled blending')+
    '</p><b>'+t('1.000 kg pamuktan bir tişört partisine','From 1,000 kg of cotton to a T-shirt batch')+'</b><p class="note">'+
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
  document.querySelectorAll('.stage').forEach((btn,i)=>btn.onclick=()=>{
    selected=i;render();document.querySelectorAll('.stage')[i].focus({preventScroll:true});
    if(innerWidth<=940)get('info').scrollIntoView({block:'start'});
  });
  const i=selected,j=Math.min(5,i),r=record.lots[j],event=events[j];
  const facts=[
    t('Birincil pamuk verimi her iki senaryoda da %96. 700 kg girdiden 672 kg lif ipliğe geçer.',
      'Virgin cotton yield stays at 96%. Of 700 kg input, 672 kg goes into yarn.'),
    t('AB dışı tüketim sonrası tekstil atığından elde edilen lif. Kaynak ve oran örnek kanıt kaydında tutulur.',
      'Fibre from non-EU post-consumer textile waste. Origin and share are held in the example evidence record.'),
    '700 × '+num(0.96)+' + 300 × '+num(rate/100)+' = '+kg(mass[2])+'. '+t('Geri dönüştürülmüş pay','Recycled share')+' = '+3*rate+' / '+mass[2]+' = '+pct(share)+'.',
    t('Y01 iplik partisinin ilk tahsisi.','First allocation of yarn lot Y01.')+' 520 − 20 = 500 kg.',
    t('Y01 partisinin kalan miktarı.','Remaining quantity of lot Y01.')+' '+mass[2]+' − 520 = '+kg(mass[2]-520)+'.',
    t('İki kumaş partisi birleşir. Kesim kaybı 90 kg, her tişört 200 g.','Two fabric lots merge. Cutting loss is 90 kg, each T-shirt weighs 200 g.')+' '+kg(mass[5])+' → '+units+'.',
    t('T01 partisi için örnek beyan. İplikten sonra tüm kayıpların karışımla orantılı olduğu ve ürünün yalnızca pamuktan oluştuğu varsayılır.',
      'Illustrative claim for lot T01. All losses after spinning are proportional and the garment is assumed to be all cotton.')
  ];
  get('info').innerHTML='<div class="row"><div><p class="eyebrow">'+(i===6?t('Bağlantılı kayıt','Linked record'):event.type)+' · '+lot(j)+'</p><h2>'+names[i]+'</h2></div><a id="download" download="coc-'+rate+'.jsonld">'+t('EPCIS JSON-LD indir ↓','Download EPCIS JSON-LD ↓')+'</a></div><p>'+facts[i]+'</p>'+
    '<div class="metrics">'+metric(t('Tesis','Facility'),'GLN-'+(j+1))+metric(t('Girdi','Input'),i===6?'LOT-T01':inputs[j].map(([k,q])=>lot(k).split(':')[1]+' · '+kg(q)).join(' + ')||kg(mass[j]))+
    metric(t('Fire','Loss'),i===6||j<2?'—':kg(r.lossKg))+metric(t('Örnek kanıt','Example evidence'),r.evidence)+'</div>'+
    '<p class="note">'+t('Hesap dönemi: Ocak 2026 · İplikten sonra fireler tüm liflere orantılı dağıtılır. Her iki dokuma tesisi aynı karışımı kullanır.', 'Accounting period: January 2026 · Losses after spinning are proportional. Both mills use the same blend.')+'</p>'+
    '<div class="row"><b>'+t('İplikte geri dönüştürülmüş pay','Recycled share in yarn')+' · '+pct(share)+'</b><span>'+t('Girdide %30 · Göreli verim','30% input · Relative yield')+' '+rate+'/96 = '+num(rate/96)+'</span></div>'+
    '<div class="bar"><i style="width:'+100*share+'%"></i><i style="flex:1"></i></div><div class="row"><span>'+kg(rate*3)+' '+shareLabel+'</span><span>672 kg '+t('birincil','virgin')+'</span></div>'+
    '<details><summary>'+t('EPCIS 2.0 · Seçili olay','EPCIS 2.0 · Selected event')+(i===6?t(' (konfeksiyon)',' (assembly)'):'')+'</summary><pre id="event"></pre></details>'+
    '<details><summary>'+t('Hesaplama ve destekleyici kanıt verileri · Ocak 2026 · EPCIS ile ilişkili ek veri kümesi','Calculation and supporting evidence data · January 2026 · Supplementary dataset linked to EPCIS')+'</summary><a id="ledger" download="example-'+rate+'.json">'+t('Hesap kaydını indir ↓','Download calculation record ↓')+'</a><pre id="record"></pre></details>';
  get('event').textContent=JSON.stringify({'@context':epcis['@context'],...event},null,2);
  get('record').textContent=JSON.stringify(record,null,2);
  get('ledger').href='data:application/json;charset=utf-8,'+encodeURIComponent(get('record').textContent);
  get('download').href='data:application/ld+json;charset=utf-8,'+encodeURIComponent(JSON.stringify(epcis,null,2));
  get('sources').innerHTML='<p>'+t('Temsili kimlikler ve miktarlar. Bu örnek sertifika, kütle dengesi doğrulaması veya resmi DPP oluşturmaz. Kaynak: Avrupa Komisyonu, EDF Textiles çalışma belgesi, §16 (2026), s. 45–50.',
    'Synthetic identifiers and quantities. No certification, mass balance verification or official DPP. Reference: European Commission, EDF Textiles working document, §16 (2026), pp. 45–50.')+'</p><a href="https://ref.gs1.org/standards/epcis/2.0.1/">GS1 EPCIS 2.0.1 ↗</a>';
  connect();
}
get('lang').onchange=e=>{en=e.target.value==='en';render()};
new ResizeObserver(connect).observe(get('diagram'));
render();
}