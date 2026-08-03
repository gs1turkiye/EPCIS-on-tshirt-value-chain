# T-shirt Değer Zinciri ve EPCIS Haritası — Çalışma Talimatları

## 1. Projenin amacı

Bu workspace, örnek ürün olarak seçilen bir t-shirtün hammaddeden başlayarak üretim, dağıtım, perakende, tüketici kullanımı, yeniden kullanım, toplama, ayırma, geri dönüşüm ve nihai bertaraf dahil bütün değer zincirini araştırmak ve etkileşimli bir web haritası olarak sunmak içindir.

Harita iki şeyi birbirinden açıkça ayırmalıdır:

1. Değer zincirindeki aktörler, tesisler, ürünler, lojistik birimler ve hizmetler GS1 tanımlayıcılarıyla tanımlanır.
2. Bunların arasında gerçekleşen gözlem, sahiplik/zilyetlik değişimi, sevkiyat, teslim alma, birleştirme, ayırma ve dönüşüm adımları EPCIS 2.x olaylarıyla tanımlanır.

Amaç yalnız görsel bir akış şeması üretmek değildir. Haritanın her öğesi kaynak gösterilebilir, makinece okunabilir, GS1/EPCIS ile ifade edilebilir ve gerektiğinde gerçek bir EPCIS deposuna aktarılabilir olmalıdır.

## 2. Kapsam

En az aşağıdaki yaşam döngüsü bölümleri kapsanır:

- Hammadde girdileri: pamuk ve/veya sentetik lif; tohum, tarımsal girdi, petrol/polimer ve geri dönüştürülmüş lif gibi alternatif kaynaklar.
- Lif üretimi ve hazırlama: yetiştirme/hasat, çırçırlama, temizleme, elyaf hazırlama ve balyalama.
- Tekstil üretimi: iplik, örme veya dokuma, ön işlem, boyama, baskı, terbiye ve kalite kontrol.
- Konfeksiyon: tasarım, kalıp, kesim, dikim, aksesuar ekleme, ütü/bitim, paketleme.
- İleri lojistik: konsolidasyon, taşıma, gümrük, depo, dağıtım merkezi, mağaza/e-ticaret ve son kilometre.
- Tüketim: satış/devir, kullanım, yıkama-kurutma, bakım ve onarım.
- Tersine akış: iade, bağış, toplama, taşıma, ayırma, yeniden satış, yeniden kullanım, onarım, yeniden imalat ve ihracat.
- Kullanım sonu: mekanik/kimyasal geri dönüşüm, elyafa dönüşüm, başka ürüne dönüşüm, enerji geri kazanımı, yakma ve düzenli depolama.
- Destekleyici aktörler: marka sahibi, fason üretici, lojistik hizmet sağlayıcı, pazar yeri, sertifikasyon/denetim kuruluşu, laboratuvar, kamu/yerel yönetim, atık yönetimi kuruluşu ve veri/izlenebilirlik hizmet sağlayıcı.

## 3. Araştırma ilkeleri

- Olgusal her iddia kaynağa bağlanmalıdır. Kaynak kaydı en az başlık, yazar, yıl, yayın/kurum, DOI veya kalıcı URL, erişim tarihi ve ilgili sayfa/bölüm bilgisini içerir.
- Aktör haritasının akademik temeli için yayın tarihi çalışma gününden en fazla beş yıl önce olan, hakemli ve tercihen açık erişimli en az beş çalışma kullanılır.
- Akademik çalışmaların gerçek yayın tarihi DOI/Crossref ve yayıncı sayfasından doğrulanır. Arama sonucu özeti tek başına kanıt sayılmaz.
- GS1 ve EPCIS konusunda normatif yorumlar yalnız resmi GS1 standardı, resmi artefakt, resmi uygulama rehberi veya GS1 üye kuruluşu kaynağına dayandırılır. Bloglar ve satıcı belgeleri açıklayıcı olabilir fakat normatif kaynak olamaz.
- Düzenleyici gereklilikler için mevzuatın resmi metni kullanılır.
- Kaynaklar anonim aktör sınıflarını çıkarmak için kodlanır; firma adları örnek veya kanıt olmadıkça veri modeline yerleştirilmez.
- Belirsizlikler `confirmed`, `inferred`, `candidate` veya `unknown` olarak işaretlenir. Çıkarım, kaynaktaki doğrudan ifadeden ayrılır.
- Ortak aktör listesi oluşturulurken eş anlamlı adlar kontrollü bir sözlükte birleştirilir; örneğin `garment manufacturer`, `apparel producer` ve `cut-make-trim factory` otomatik olarak aynı kabul edilmez, kapsamları kontrol edilir.

## 4. Temel veri modeli

### 4.1 Node

Bir grid node'u yalnızca bir şirket veya soyut aktör değildir. Node, aşağıdaki birleşimi temsil eder:

`actor + role + facility/location + product/service state + lifecycle stage + tier`

Zorunlu alanlar:

- `nodeId`: uygulama içi kararlı kimlik.
- `actorRole`: kontrollü aktör rolü.
- `productOrService`: node'da bulunan/üretilen ürün, malzeme veya sağlanan hizmet.
- `lifecycleStage`: doğrusal ya da döngüsel zincir aşaması.
- `tier`: odak t-shirt/marka bağlamında göreli katman; gerekçesi kaydedilir.
- `lane`: aynı tier içindeki paralel akış sırası.
- `identifiers`: uygulanabilen GS1 anahtarları.
- `evidence`: kaynak ve güven düzeyi.

Tercih edilen GS1 eşleştirmeleri:

- Ürün/hizmet sınıfı: GTIN.
- Parti veya seri seviyesindeki ürün: GTIN + lot/batch ya da GTIN + serial.
- Tüzel kişi, fonksiyon veya fiziksel/dijital konum: GLN; fiziksel alt alan için gerektiğinde GLN extension component.
- Lojistik birim: SSCC.
- Sevkiyat/konsinye grupları: GSIN/GINC.
- Yeniden kullanılabilir taşıma varlığı: GRAI; bireysel varlık: GIAI.
- Belge: GDTI.

Gerçek GS1 Company Prefix tahsis edilmeden üretim amaçlı geçerli GS1 anahtarı uydurulmaz. Demo kimlikleri açıkça `example` olarak işaretlenir ve GS1 örnek aralığı/standart örnekleri kullanılır.

### 4.2 Edge / olay

Her grid vektörü bir EPCIS olayını veya görsel olarak gruplanmış olay dizisini temsil eder. Genel bir `movesTo` kenarı kalıcı veri modeli olarak kullanılmaz.

Her olayda uygulanabildiği ölçüde şu boyutlar bulunur:

- `what`: event içindeki EPC/ürün, parent-child veya input-output nicelikleri.
- `when`: `eventTime`, `eventTimeZoneOffset`; gerekiyorsa `recordTime`.
- `where`: `readPoint` ve `bizLocation`.
- `why`: `bizStep`, `disposition`, `bizTransactionList`, `sourceList`, `destinationList`.
- `how`: sensör verisi ve ölçüm bağlamı.
- `evidence`: bu olay varsayımının veya örneğinin kaynağı.

Olay türü semantiğe göre seçilir:

- `ObjectEvent`: nesnenin gözlenmesi, sevki, teslim alınması, satışı gibi nesne listesinin değişmediği adımlar.
- `AggregationEvent`: ürünlerin koli/palet gibi bir parent altında toplanması veya ayrılması.
- `TransactionEvent`: nesnelerin bir iş işlemine bağlanması gereken durumlar; yalnız gerçekten gerekli olduğunda.
- `TransformationEvent`: bir veya çok girdinin bir veya çok çıktıya dönüşmesi; iplik üretimi, kumaş üretimi, kesim/dikim ve geri dönüşüm için temel aday.
- `AssociationEvent`: nesnenin fiziksel/dijital bir parent veya konumla süreli ilişkisinin kurulması/bozulması.

Birden çoğa, çoktan bire ve çoktan çoğa akışlar tek bir dönüşüm olayıyla ifade edilebiliyorsa yapay ikili kenarlara bölünmez. Arayüz hyperedge görünümünü desteklemelidir. Taşıma sırasında `shipping` ve `receiving` gibi farklı iş adımları tek olaymış gibi birleştirilmez.

CBV değerleri mevcutsa özel terim icat edilmez. Özel tekstil kavramı gerekirse URI tabanlı extension vocabulary kullanılır; tanımı, kapsamı ve CBV'de neden karşılığı olmadığı kaydedilir.

## 5. Grid ve görselleştirme kuralları

- X ekseni değer zincirindeki ileri/geri akışı ve göreli tier'ı gösterir.
- Y ekseni aynı tier'da paralel üretim veya hizmet sunan alternatif aktör/ürün yollarını gösterir.
- Grid koordinatı veri gerçeği değil sunum özelliğidir; aktör ve olay kimlikleri koordinattan bağımsızdır.
- Döngüsel akışlar geriye giden yönlü kenarlar olarak gösterilebilir; tier numarası ürün yaşam döngüsü aşamasıyla karıştırılmaz.
- Çoklu giriş/çıkış olayları görsel birleşme/ayrılma noktasıyla veya hyperedge ile çizilir.
- Her node ve edge seçildiğinde insan-okur özeti, GS1 kimlikleri, tam EPCIS JSON-LD görünümü, kaynaklar ve güven düzeyi açılmalıdır.
- Filtreler en az aktör rolü, yaşam döngüsü aşaması, tier, ürün/malzeme, olay türü, ülke/bölge, kaynak ve güven düzeyini kapsamalıdır.
- Harita hem doğrusal ana senaryoyu hem yeniden kullanım/geri dönüşüm dallarını gösterebilmelidir.
- Erişilebilirlik için anlam yalnız renk ile kodlanmaz; klavye kullanımı ve metin alternatifleri sağlanır.

## 6. Önerilen dosya ve kayıt yapısı

- `research/paper-candidates.md`: inceleme ve seçim bekleyen akademik çalışmalar.
- `research/selected-papers.md`: kullanıcı tarafından seçilen çalışmalar ve seçim gerekçesi.
- `research/actor-taxonomy.md`: normalize aktör rolleri, eş anlamlılar ve kaynak frekansları.
- `research/value-chain-evidence.csv`: çalışma × aktör/aşama kanıt matrisi.
- `sources/GS1/INDEX.md`: resmi GS1 kaynak envanteri, sürüm ve kullanım alanı.
- `schemas/`: node, edge ve EPCIS profili şemaları.
- `data/`: kaynaklı aktör, node ve event örnekleri.
- `examples/`: doğrulanmış EPCIS JSON-LD örnekleri.
- `web/`: web uygulaması.

Kaynak dokümanın yerel kopyası varsa orijinal dosya değiştirilmez. İndeks/özet ayrı dosyada tutulur ve mümkünse SHA-256 özeti kaydedilir.

## 7. Çalışma sırası ve kabul kapıları

1. Aday akademik yayınları topla ve uygunluklarını kaydet.
2. Kullanıcı yayınları seçmeden nihai ortak-aktör frekans tablosunu kesinleştirme.
3. Seçilen yayınlardan aktörleri iki araştırmacının yeniden üretebileceği kanıt matrisiyle çıkar.
4. Aktör taksonomisini ve zincir aşamalarını oluştur; belirsiz eşlemeleri kullanıcı kararına sun.
5. Her aşama için uygun GS1 kimliğini ve EPCIS olay profilini tanımla.
6. Önce küçük bir uçtan uca “happy path”, sonra paralel ve döngüsel dallar oluştur.
7. JSON-LD örneklerini resmi EPCIS şemaları/artefaktlarıyla doğrula.
8. Veri modeli kararlı hale geldikten sonra grid arayüzünü geliştir.

Bir çalışma çıktısı ancak şu koşullarla tamamlanmış sayılır:

- Her node'un aktör rolü, ürün/hizmet durumu, tier/lane ve kanıtı vardır.
- Her edge geçerli bir EPCIS olay tipine ve gerekçelendirilmiş CBV değerlerine sahiptir.
- Dönüşüm, birleşme ve ayrılmalarda nicelik ve ölçü birimleri kaybolmaz.
- Kullanılan standart sürümleri kayıtlıdır.
- Akademik ve normatif iddialar kaynaklıdır.
- Örnek EPCIS belgeleri şemaya karşı doğrulanmıştır.
- Web haritası çoklu giriş/çıkış, geri akış ve filtrelemeyi destekler.

## 8. Değişiklik ve kalite kuralları

- Mevcut kullanıcı dosyaları ve değişiklikleri korunur; ilgisiz dosyalar değiştirilmez.
- Araştırma verisi ile demo/sentetik veri açıkça ayrılır.
- Bir kimlik veya olay alanı bilinmiyorsa sahte kesinlik üretilmez; `unknown`/`null` ve açıklama kullanılır.
- Olay örneklerinde kişisel veri kullanılmaz. Tüketici kimliği varsayılan olarak anonim/pseudonim kalır.
- Yeni extension alanı eklenmeden önce EPCIS 2.x ve CBV kontrol edilir.
- Uygulama teknoloji seçimi yapılırken hyperedge desteği, büyük grafik performansı, JSON-LD görüntüleme ve erişilebilirlik gereksinimleri değerlendirilir.
- Her anlamlı değişiklik ilgili test, şema doğrulaması veya kaynak kontrolüyle birlikte teslim edilir.

