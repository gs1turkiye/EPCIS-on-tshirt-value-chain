# T-shirt EPCIS 2.0 örnekleri

Bu klasör, t-shirt değer zincirinin veri modelini geliştirmek için hazırlanmış sentetik EPCIS 2.0 JSON-LD örneklerini içerir.

## Kaynak ve üretim yöntemi

- Ana üretim/doğrulama aracı: [GS1 EPCIS Sandbox — Event Data Generator](https://ref.gs1.org/tools/epcis-sandbox/event-data-generator)
- Resmî karşılaştırma kümesi: [GS1 EPCIS / CBV 2.0 example data](https://ref.gs1.org/docs/epcis/examples)
- Normatif kaynak: GS1 EPCIS Standard 2.0.1, özellikle 7.4.2–7.4.6 ve bölüm 10.
- Vocabulary kaynağı: GS1 CBV 2.0.0.
- Erişim/kontrol tarihi: 2026-08-03.

Sandbox dinamik bir web uygulamasıdır. Örnekler proje içinde tekrar üretilebilir ve sürümlenebilir olması için JSON-LD dosyaları olarak tutulur; son kabul öncesinde Sandbox Viewer/Validator'a yüklenerek ayrıca doğrulanmalıdır.

## Kapsam

| Dosya | EPCIS event türü | T-shirt senaryosu |
|---|---|---|
| `object-event-shipping.jsonld` | ObjectEvent | Serileştirilmiş t-shirtün sevk edilmesi |
| `aggregation-event-packing.jsonld` | AggregationEvent | T-shirtlerin SSCC ile tanımlı kolide paketlenmesi |
| `transaction-event-order-association.jsonld` | TransactionEvent | T-shirtün sipariş işlemine bağlanması |
| `transformation-event-garment-production.jsonld` | TransformationEvent | Kumaş ve iplik girdilerinden t-shirt üretimi |
| `association-event-machine.jsonld` | AssociationEvent | T-shirt lotunun kalite kontrol makinesiyle ilişkilendirilmesi |

Bu beş dosya EPCIS 2.x çekirdek event türlerinin her birini kapsar. “Her olası olay”, her alanın bütün kombinasyonları anlamına gelmez; bu kombinasyonlar sınırsız iş senaryosu oluşturur. GS1'in `*_all_possible_fields.jsonld` örnekleri alan kapsamı testi için ayrıca referans alınır.

## Placeholder kimlik kuralı

Gerçek GS1 anahtarları tahsis edilene kadar insan-okur gösterimde `GTIN-1`, `GLN-1`, `SSCC-1`, `LOT-1` ve `SERIAL-1` biçimli placeholder'lar kullanılır. EPCIS alanları URI gerektirdiği için aynı placeholder'lar JSON-LD içinde şu biçime çevrilir:

| Görünen placeholder | EPCIS içindeki URI |
|---|---|
| `GTIN-1` | `urn:placeholder:GTIN-1` |
| `GTIN-1 + SERIAL-1` | `urn:placeholder:GTIN-1:SERIAL-1` |
| `GTIN-2 + LOT-1` | `urn:placeholder:GTIN-2:LOT-1` |
| `GLN-1` | `urn:placeholder:GLN-1` |
| `SSCC-1` | `urn:placeholder:SSCC-1` |

`urn:placeholder:` ad alanı yalnız proje içi sentetik veridir ve GS1/EPC Pure Identity URI'si değildir. Üretim aşamasında placeholder registry üzerinden gerçek, tahsis edilmiş GS1 anahtarlarına toplu olarak dönüştürülecektir.

## Doğrulama durumu

- JSON sözdizimi: beş dosya da 2026-08-03 tarihinde yerel olarak doğrulandı.
- EPCIS 2.0.1 şema/SHACL doğrulaması: bekliyor.
- GS1 Sandbox doğrulaması: bekliyor; interaktif tarayıcı oturumu gerekir.
- İş semantiği: ilk taslak; seçilen akademik değer zinciri kaynakları kodlandıktan sonra kesinleştirilecek.
