# Harita bağlantıları ve EPCIS olay planı

`map-edges.json`, 18 node arasındaki ürün, işlem ve tersine akış bağlantılarını tanımlar. Bu dosya henüz tam EPCIS belgesi değildir; bir sonraki aşamada üretilecek `tshirt-lifecycle.jsonld` için bağlayıcı olay planıdır.

## Kapsam

- 19 görsel/lojik edge
- 25 planlı EPCIS event kaydı
- 2 çoklu çıkışlı ayırma hyperedge'i (`E13`, `E15`)
- Birincil lif ve geri dönüştürülmüş lif için iki alternatif iplik girdisi
- Yeni ürün ve ikinci el satışından tüketiciye iki ayrı döngü
- Geri dönüşümden tekrar lif/iplik üretimine dönüş
- Downcycling, yakma ve düzenli depolama terminal yolları

## Görsel edge ile EPCIS event ayrımı

Bir tesisler arası taşıma web haritasında tek vektör olarak çizilebilir; ancak EPCIS'te gönderenin `shipping` ve alıcının `receiving` gözlemleri ayrı tutulur. Paket açma gibi ek olaylar aynı görsel edge'in `eventPlan` listesinde ayrıca yer alabilir.

Üretim ve ayırma adımları `TransformationEvent` olarak planlandı. `E13` ve `E15`, bir girdi grubunun birden fazla ürün fraksiyonuna ayrılmasını tek olay/hyperedge olarak ifade eder.

## Güven düzeyi

- `confirmed`: Akış veya aktör ilişkisi incelenen makalelerde doğrudan destekleniyor.
- `inferred`: Haritanın ticari bağlamını tamamlamak için gerekli, fakat makalelerde EPCIS düzeyinde açıkça tanımlanmamış ilişki. `E05` ve `E07` bu sınıftadır.

## Sentetik nicelikler

Nicelikler yalnız veri modelini ve çoklu çıkışları test etmek için verilmiştir. Akademik makalelerden ölçülmüş üretim reçetesi değildir. Web arayüzünde `synthetic` etiketiyle gösterilmelidir.

## Bir sonraki kabul kapısı

Her `eventRef` tam EPCIS 2.0 JSON-LD event'e dönüştürülecek; CBV alanları standarda göre kontrol edilecek ve `map-edges.json` ile event belgesi arasında referans bütünlüğü doğrulanacaktır.
