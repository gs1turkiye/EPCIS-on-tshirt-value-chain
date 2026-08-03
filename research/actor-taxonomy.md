# T-shirt değer zinciri node taksonomisi

## Sonuç

Dört tam metnin ortak kesişimi tek bir doğrusal zincir değil, ileri üretim akışı ile üç kullanım-sonu sonucunu bir arada gösteren kapalı döngü ağdır:

`hammadde / geri dönüştürülmüş lif → iplik → kumaş → konfeksiyon → marka/dağıtım → perakende → tüketici → toplama → ayırma`

Ayırmadan sonra ürün şu kollardan birine gider:

1. `yeniden kullanım / ikinci el → tüketici`
2. `onarım / upcycling → perakende → tüketici`
3. `malzeme geri dönüşümü → geri dönüştürülmüş lif → iplik/kumaş üretimi`
4. `downcycling → başka sektör ürünü`
5. `yakma veya düzenli depolama`

## Kodlama yöntemi

- `core`: En az üç makalede değer zinciri aktörü, aşaması veya açık akış hedefi olarak kanıtlandı.
- `detail`: İki makalede açıkça kanıtlandı; haritada isteğe bağlı ayrıntı katmanı olarak tutulur.
- `support`: Ürün akışını gerçekleştiren fakat çoğunlukla ürün durumunu dönüştürmeyen destekleyici aktör/hizmet.
- Makale bir aşamayı yalnız başka bir kaynağa atıfla açıklasa dahi, aşama kendi kavramsal zincir şekli veya analizinde kullanılmışsa kanıt matrisine dahil edildi. Bu durum firma düzeyinde ampirik tekrar anlamına gelmez.
- Sayfalar PDF sayfa numarasıdır.

## Ortak çekirdek node'lar

| Harita node'u | Aktör rolü | Node'daki ürün/hizmet durumu | Sıklık | GS1 kimlik adayı | Ana EPCIS ilişki adayı |
|---|---|---|---:|---|---|
| Birincil hammadde/lif kaynağı | çiftçi, polimer veya selülozik lif üreticisi | pamuk/PET/selülozik lif girdisi | 3/4 | GLN + GTIN/lot | TransformationEvent output |
| Geri dönüştürülmüş lif kaynağı | recycler/material supplier | geri kazanılmış lif/polimer | 4/4 | GLN + GTIN/lot | TransformationEvent output |
| Lif/iplik işlemci | spinner/yarn producer | hazırlanmış lif ve iplik lotu | 4/4 | GLN + GTIN/lot | TransformationEvent |
| Tekstil fabrikası | örme/dokuma/material producer | kumaş lotu | 4/4 | GLN + GTIN/lot | TransformationEvent |
| Konfeksiyon üreticisi | garment manufacturer/CMT | t-shirt ve üretim artığı | 3/4 | GLN + GTIN/lot/serial | TransformationEvent |
| Marka/perakendeci | brand owner/focal retailer | ticari t-shirt, tasarım ve sipariş bağlamı | 4/4 | GLN + GTIN | Transaction/ObjectEvent |
| Dağıtım merkezi | warehouse/DC operator | paketli t-shirt/lojistik birim | 3/4 | GLN + SSCC | Aggregation/ObjectEvent |
| Satış kanalı | mağaza/e-ticaret/secondary market | satışa hazır yeni veya kullanılmış t-shirt | 4/4 | GLN + GTIN/serial | ObjectEvent |
| Tüketici | kullanıcı/hane | kullanımda veya kullanım-sonu t-shirt | 4/4 | Varsayılan anonim; ürün GTIN/serial | retail_selling/collecting ObjectEvent |
| Toplama noktası | mağaza kutusu, kamusal kutu, kerbside veya evden alım | bağış/iade edilmiş t-shirt | 4/4 | GLN veya konum URI'si | ObjectEvent collecting |
| Toplama operatörü | charity, commercial collector, waste contractor | toplanmış karışık tekstil | 4/4 | GLN; taşıma için SSCC | Object/AggregationEvent |
| İlk ayırıcı | charity/material handler | yeniden giyilebilir ve giyilemez fraksiyonlar | 4/4 | GLN + lot/class IDs | TransformationEvent |
| Uzman ayırıcı | manual/automated sorter | malzeme/renk/kalite fraksiyonları | 4/4 | GLN + lot/class IDs | TransformationEvent |
| Yeniden kullanım/ikinci el | charity/thrift/resale operator | temizlenmiş ve yeniden satılabilir t-shirt | 4/4 | GLN + GTIN/serial | ObjectEvent |
| Downcycler | lower-value product producer | bez, dolgu, yalıtım vb. | 4/4 | GLN + output GTIN/lot | TransformationEvent |
| Materyal geri dönüştürücü | mechanical/chemical recycler | parçalanmış tekstil → lif/polimer | 4/4 | GLN + input/output lot | TransformationEvent |
| Yakma tesisi | waste treatment operator | geri kazanılamayan tekstil/enerji | 3/4 | GLN | Transformation/ObjectEvent; semantik profil gerekli |
| Düzenli depolama | landfill operator | bertaraf edilmiş tekstil | 3/4 | GLN | ObjectEvent destroying/decommissioning profili değerlendirilecek |

## Ayrıntı ve destek node'ları

- Boyama/terbiye/ıslak işlem tesisi (2/4) tekstil fabrikasından ayrı tutulmalıdır; kimyasal, su ve parti izlenebilirliği farklı olaylar üretir.
- Onarım, tadilat, temizlik ve kiralama (2/4) yeniden kullanım lane'ında ayrı hizmet node'larıdır.
- Upcycler (2/4), kullanılmış giysiyi yeni giysi/ürüne dönüştürdüğü için yeniden satıştan farklıdır.
- Lojistik hizmet sağlayıcı (4/4), node yerine yalnız edge metadata yapılmamalıdır: zilyetlik, taşıma ve konsolidasyon GLN/SSCC ile izlenebilir bağımsız hizmet node'u oluşturabilir.
- Belediye/atık otoritesi veya onun sözleşmeli atık şirketi (4/4), fiziksel ürünü her zaman tutmasa da toplama sisteminin sahibi/orkestratörüdür.
- Denetçi/sertifikasyon kuruluşu (2/4), fiziksel akıştan ayrı bir kanıt/hizmet lane'ında gösterilir.
- Araştırma, teknoloji, STK ve platform ortakları (4/4), teknoloji/koordinasyon katmanıdır; varsayılan ürün haritasında gizlenebilir.

## Makalelerden kritik kanıtlar

- P1, tekstil toplamada üç aktör tipini açıkça ayırır: yardım kuruluşları, ticari perakendeciler ve belediyenin kontrol ettiği veya sözleşme yaptığı atık şirketleri (s. 2). Aynı çalışma yeniden kullanım için ilk ayırma ile geri dönüşüm için uzman/otomatik ayırmayı ayırır (s. 3).
- P2, başlıca aktörleri manufacturer, remanufacturer, EOU collector ve recycler olarak tanımlar; tüketicinin tersine akışı başlattığını ve ürünün retail outlet veya third-party collector/material handler'a gittiğini açıklar (s. 3–4).
- P3, ayrı toplama, manuel ayırma, thrift shop/reuse, liften life geri dönüşüm, dolgu/downcycling, ihracat, yakma ve landfill sonuçlarını birlikte ele alır (s. 6–10).
- P4, 11 üst aşamayı tanımlar: product design, virgin raw material, textile/material production, manufacturing, audit/certification, packaging/retail, customer use, post-consumer collection, recycling, partnerships ve transparency (s. 1). Tüketici, mağaza toplama noktaları, onarım/kiralama/yeniden satış, STK ayırması ve recycler ortaklıklarını ayrıntılandırır (s. 7–8).

## Haritada kullanım kararı

İlk görünüm yalnız `core` node'ları gösterecektir. `detail` ve `support` node'ları filtreyle açılacaktır. Böylece akademik ortak kesişim ana topolojiyi belirlerken tekstile özgü önemli operasyonlar kaybolmaz.

Node koordinatları bilimsel gerçek veya GS1 özelliği değildir; yalnız görsel yerleşimdir. Aynı aktör birden fazla rol üstlenebilir. Örneğin marka kendi mağazasında toplama, ayırma ve upcycling yapıyorsa bunlar tek şirket olsa bile farklı ürün durumu ve olay bağlamı nedeniyle ayrı node instance'ları olarak gösterilir.

