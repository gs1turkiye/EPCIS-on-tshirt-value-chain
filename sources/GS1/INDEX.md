# GS1 / EPCIS kaynak indeksi

Son kontrol: 2026-08-03

Bu indeks için normatif kaynak olarak yalnız resmi `gs1.org` ve `ref.gs1.org` yayınları kullanılır. Projenin değiştirilmeyecek kaynak-of-record kopyaları aşağıdaki paylaşımlı klasördedir:

`\\sfilesrv\users\cem.saydam\Belgelerim\Batteries publication\sources\GS1`

Bu klasördeki PDF'ler ve yanlarındaki `*-index.md` dosyaları doğrudan okunabilir. Kaynak PDF'ler bu workspace'e çoğaltılmayacak ve yerlerinde değiştirilmeyecektir. Workspace içindeki bu dosya, tekstil/t-shirt kullanımına özgü üst indeks olarak görev yapar.

## Çekirdek kaynaklar

| Öncelik | Kaynak | Sürüm / tarih | Bu projedeki kullanım | Resmi bağlantı | Yerel durum |
|---:|---|---|---|---|---|
| 1 | EPCIS Standard | 2.0.1, 2025-07-01 | Olay türleri, JSON/JSON-LD gösterimi, capture/query, event alanları, quantity ve sensor elemanları | [Güncel](https://ref.gs1.org/standards/epcis/) · [2.0.1](https://ref.gs1.org/standards/epcis/2.0.1/) · [Artefaktlar](https://ref.gs1.org/standards/epcis/2.0.1/artefacts) · [Örnekler](https://ref.gs1.org/docs/epcis/2.0.1/examples) | Paylaşımlı PDF + indeks mevcut; SHA-256 doğrulanmış |
| 2 | Core Business Vocabulary (CBV) | 2.0.0, 2022-06 | `bizStep`, `disposition`, transaction/source/destination türleri ve standart URI'ler | [Güncel](https://ref.gs1.org/standards/cbv/) · [2.0.0](https://ref.gs1.org/standards/cbv/2.0.0/) | Paylaşımlı PDF + indeks mevcut; SHA-256 kayıtlı |
| 3 | EPCIS & CBV Implementation Guideline | 2.0.0, 2023-03 | İş sürecini event'lere ayırma, Visibility Data Matrix, örnek modelleme ve doğrulama yaklaşımı | [Resmi rehber](https://ref.gs1.org/guidelines/epcis-cbv/2.0.0/) | Linklendi; indirilecek |
| 4 | GS1 General Specifications | 26.0, 2026-01 | GTIN, GLN, SSCC ve Application Identifier yapısı; barkod/veri taşıyıcı kuralları | [Güncel standart](https://ref.gs1.org/standards/genspecs/) · [AI Browser](https://ref.gs1.org/ai/) | Paylaşımlı PDF + indeks mevcut |
| 5 | GS1 System Architecture | Güncel | Identify–Capture–Share bileşenleri, master/transaction/visibility data ayrımı ve standartlar arası ilişki | [Güncel](https://www.gs1.org/standards/gs1-system-architecture-document/current-standard) | Linklendi |
| 6 | GS1 Global Traceability Standard | 2.0, 2017-08; GS1 tarafından güncel gösteriliyor | Critical Tracking Event / Key Data Element yaklaşımı ve izlenebilir nesne-konum-işlem eşlemesi | [Resmi standart](https://www.gs1.org/standards/gs1-global-traceability-standard/current-standard) | Paylaşımlı PDF + indeks mevcut; EPCIS ayrıntılarında 2.0.1 esas alınır |
| 7 | GS1 Identification Keys | Canlı sayfa | GTIN, GLN, SSCC, GRAI, GIAI, GDTI, GSIN, GINC vb. seçim rehberi | [Resmi özet](https://www.gs1.org/standards/id-keys) | Linklendi |
| 8 | GS1 Digital Link URI Syntax | 1.6.0, 2025-03 | T-shirt üzerindeki 2D koddan ürün/parti/seri kimliğini web kaynaklarına bağlama | [Güncel URI Syntax](https://ref.gs1.org/standards/digital-link/uri-syntax/) | Paylaşımlı PDF + indeks mevcut |
| 9 | GS1-Conformant Resolver | Güncel | Bir GS1 kimliğinden ürün pasaportu, izlenebilirlik veya diğer link türlerine çözümleme | [Resmi standart](https://ref.gs1.org/standards/resolver/) | Linklendi |
| 10 | EPC Tag Data Standard / Tag Data Translation | Güncel | EPC URI oluşturma, GS1 anahtarları ile EPC biçimleri arasında dönüşüm ve doğrulama | [TDS](https://ref.gs1.org/standards/tds/) · [TDT](https://ref.gs1.org/standards/tdt/) | RFID uygulanırsa indirilecek |
| 11 | GLN Data Model Solution Standard | 1.0, 2021-11 | Aktör, fonksiyon, fiziksel/dijital konum ve ürün-konum ilişkilerinin master data modeli | [Resmi standart](https://www.gs1.org/standards/gln-data-model-solution-standard/current-standard) | Paylaşımlı PDF + indeks mevcut; SHA-256 kayıtlı |
| 12 | GLN Allocation Rules | 3.0.2, 2022-08 | Aktör, fonksiyon, tesis, alt konum, birleşme/bölünme ve adres değişikliğinde yeni GLN gereksinimi | [Resmi kurallar](https://www.gs1.org/standards/id-keys/gln) | Paylaşımlı PDF + indeks mevcut |
| 13 | GTIN Management Standard | 1.1, 2023-09 | T-shirt varyantı, içerik/formülasyon, paket miktarı veya ürün değişikliğinde yeni GTIN kararı | [Resmi standart](https://www.gs1.org/standards/gtin-management-standard) | Paylaşımlı PDF + indeks mevcut |
| 14 | GS1 EPCIS Sandbox — Event Data Generator | Canlı resmî araç | EPCIS 2.0 event üretme, görüntüleme ve JSON-LD/XML dosyalarını doğrulama | [Event Data Generator](https://ref.gs1.org/tools/epcis-sandbox/event-data-generator) · [Sandbox](https://ref.gs1.org/tools/epcis-sandbox/) | Canlı araç; sürüm ve erişim tarihi örnek README'sinde kayıtlı |
| 15 | GS1 EPCIS/CBV resmî örnek verileri | EPCIS/CBV 2.0; güncel koleksiyon | Beş event türü, tüm olası alan varyantları, Digital Link, sensor ve error declaration örnekleri | [Resmî örnek koleksiyonu](https://ref.gs1.org/docs/epcis/examples) | Canlı referans; proje örnekleri bununla karşılaştırılır |

## Öğrenilen ve projeye uygulanacak kurallar

- EPCIS görünürlük verisini ortak bir event modeliyle paylaşır; temel olay boyutları `what`, `when`, `where`, `why` ve EPCIS 2.0 ile `how` boyutudur.
- EPCIS 2.x olay türleri `ObjectEvent`, `AggregationEvent`, `TransactionEvent`, `TransformationEvent` ve `AssociationEvent`tir.
- T-shirt zincirindeki lif→iplik, iplik→kumaş, kumaş parçaları→giysi ve tekstil atığı→geri dönüştürülmüş lif adımları için `TransformationEvent` öncelikli modelleme adayıdır.
- Palet/koli içerik ilişkisi `AggregationEvent`; üretim makinesi, raf veya başka parent ile süreli ilişki gerekirse `AssociationEvent` adayıdır.
- GTIN ürün/hizmet sınıfını; GTIN + lot veya serial daha ince ürün kimliğini; GLN taraf ve konumları; SSCC lojistik birimleri tanımlar.
- `readPoint`, olayın fiilen algılandığı yeri; `bizLocation`, olay sonrasında nesnenin iş bağlamındaki konumunu ifade eder. Bunlar otomatik olarak aynı kabul edilmez.
- `sourceList`/`destinationList`, konum, sahiplik veya zilyetlik geçişini ifade edebilir; node bağlantısı yalnız fiziksel taşıma olarak yorumlanmamalıdır.
- CBV ortak iş adımı ve durum URI'lerini sağlar. Standart değer bulunduğunda yerel metin kullanılmamalıdır.
- EPCIS event data, master data ve transaction data ile aynı şey değildir. Node ayrıntılarının tamamını event içine gömmek yerine ilgili master data modeli ayrıca tasarlanmalıdır.
- EPCIS gerçek EPC/RFID kullanımını zorunlu kılmaz; sınıf, lot veya instance düzeyinde kimlik ve barkod/2D kod senaryoları mümkündür.

## İndeksleme planı

Yerel kopyalar edinildiğinde her belge için şu kayıt tutulacaktır:

```yaml
title: ""
publisher: GS1
version: ""
publicationDate: ""
canonicalUrl: ""
localFile: ""
sha256: ""
normative: true
status: current|superseded|unknown
topics: []
relevantSections: []
notesFile: ""
```

Aranabilir konu etiketleri en az şunları içerecektir: `identification`, `GTIN`, `GLN`, `SSCC`, `Digital Link`, `EPCIS-event`, `ObjectEvent`, `AggregationEvent`, `TransformationEvent`, `AssociationEvent`, `CBV-bizStep`, `disposition`, `source-destination`, `sensor`, `quantity`, `master-data`, `JSON-LD`, `validation`.

## Paylaşımlı kaynak eşlemesi

| Paylaşımlı dosya | Projedeki ana kullanım | Öncelikli bölümler |
|---|---|---|
| `GS1 EPCIS.pdf` | Node'lar arasındaki olay modeli | 7.2–7.4.6; JSON/JSON-LD için 10; doğrulama için 14 |
| `GS1 CBV.pdf` | `bizStep`, `disposition`, source/destination ve vocabulary URI'leri | 3; 7; 8; 9 |
| `GS1 General Specifications Standard.pdf` | GTIN/lot/serial, GLN, SSCC, Application Identifier ve 2D taşıyıcı | 1.3; 3; 4; 5.6–5.7 |
| `GS1 Digital Link URI Syntax.pdf` | T-shirt kimliğini web/dijital ürün bilgisine bağlama | 4; 5 |
| `GS1 GLN Allocation Standard.pdf` | Aktör/tesis/fonksiyon kimlik tahsisi | 2; 3 |
| `GS1 GLN Data Model Solution Standard.pdf` | Node master data modeli | 4; 5 |
| `GS1 Global Traceability Standard.pdf` | CTE/KDE ve uçtan uca izlenebilirlik tasarımı | 3; 4; 5; Annex C |
| `GS1 GTIN Management Standard.pdf` | Ürün değişiminde GTIN devamlılığı | 1; 2 |

## Hâlâ yararlı olacak tamamlayıcı paketler

Mevcut PDF seti kavramsal çalışma ve kaynaklı modelleme için yeterlidir. Uygulama/otomatik doğrulama aşamasında aşağıdakiler ayrıca gerekecektir:

1. EPCIS 2.0.1 normatif JSON Schema/SHACL/OpenAPI artefaktları ve resmi JSON-LD örnek paketi.
2. CBV 2.0.0 makinece okunabilir vocabulary artefaktları.
3. EPCIS & CBV Implementation Guideline 2.0.
4. GS1-Conformant Resolver Standard; Digital Link çözümleyici uygulanacaksa.

`GS1 Global Traceability Standard` güncel GS1 sürümü olmakla birlikte 2017 tarihli olduğundan EPCIS olay yapısı ve serileştirme ayrıntılarında EPCIS 2.0.1 esas alınacaktır. Tekstil/apparel için güncel, resmi ve sektöre özgü bir GS1 uygulama rehberi henüz doğrulanmamıştır; bulunamazsa tekstile özgü profil bu genel standartlar üzerine kaynaklı bir proje profili olarak tanımlanacaktır.
