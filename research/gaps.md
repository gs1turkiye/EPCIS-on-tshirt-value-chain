# Açıklar ve kapanış ölçütleri

Son güncelleme: 2026-08-03

| Gap | Etki | Durum | Kapanış ölçütü |
|---|---|---|---|
| Seçili akademik tam metin sayısı başlangıç hedefi olan 5 yerine 4 | Ortak node frekansı dört makaleye dayanıyor | Açık; 7. aday erişilemedi | Uygun beşinci tam metin seçilip kanıt matrisi yeniden kodlanır veya dört-makale kapsamı kullanıcı tarafından nihai kabul edilir |
| Kimlikler gerçek GS1 anahtarı değil | EPCIS belgesi üretim ortamında birlikte çalışabilir GS1 kimliği sağlamaz | Bilinçli placeholder | `urn:placeholder:*` kayıtları tahsis edilmiş GTIN/GLN/SSCC/GIAI ve geçerli EPC URI/Digital Link biçimleriyle değiştirilir |
| Tüketici `GLN-9` ile temsil ediliyor | Gerçek uygulamada kişisel veri ve tahsis modeli uygun olmayabilir | Tasarım kararı bekliyor | Anonim tüketici, sahiplik hedefi veya kimliksiz satış profili veri yönetişimi kararıyla belirlenir |
| Tekstil ayırma için CBV business-step yok | Standart CBV sorguları özel terimi doğrudan anlamaz | Placeholder extension kullanılıyor | Kalıcı HTTPS vocabulary URI'si, tanımı ve eşdeğerlik/uygulama profili yayımlanır |
| Landfill yerleştirme için CBV business-step yok | Terminal olay semantiği uygulamalar arasında farklı yorumlanabilir | Placeholder extension kullanılıyor | Kalıcı extension URI ve landfill EPCIS profili tanımlanır; `disposed` disposition ile kullanım kuralı belgelenir |
| Bazı ticari bağlantılar makalelerden çıkarım | `E05` ve `E07` doğrudan ampirik EPCIS kanıtı değildir | `inferred` | İş süreci sahibi doğrular veya ilgili akademik/sektörel kaynak eklenir |
| Üretim ve ayırma nicelikleri sentetik | Kütle dengesi gerçek t-shirt reçetesini temsil etmez | Bilinçli demo verisi | Kaynaklı reçete, fire oranı, ölçü birimi ve dönüşüm katsayıları eklenir |
| Farklı birimlerde tam kütle dengesi yok | `EA` → `KGM` dönüşümleri doğrudan karşılaştırılamaz | Açık | Her ürün sınıfına birim başına ağırlık/master data eklenir ve dönüşüm toleransları tanımlanır |
| Islak işlem/boyama ayrı core node değil | Su, kimyasal, renk ve terbiye olayları ana grafikte görünmüyor | Detail katmanında | Node, ürün lotları ve Transformation/Sensor event profilleri eklenir |
| Onarım, kiralama ve upcycling core grafikte değil | Ömür uzatma yolları ilk web görünümünde eksik | Detail katmanında | İsteğe bağlı lane node'ları ve olayları eklenir |
| Lojistik, belediye, denetçi ve teknoloji ortakları ayrı görünür node değil | Hizmet ve yönetişim katmanı ürün grafiğinde eksik | Support katmanında | Web filtresiyle açılan support-node veri seti oluşturulur |
| `map-edges.json` ile EPCIS belge nicelikleri için genel otomatik eşleme sınırlı | Gelecek değişikliklerde drift oluşabilir | Kısmi kontrol var | Edge ürün alanlarını event alanlarıyla karşılaştıran kalıcı test yazılır |
| Resmî EPCIS JSON Schema doğrulaması | Yapısal EPCIS uyumu | Kapandı: 2026-08-03, sıfır hata | EPCIS 2.0.1 resmî JSON Schema doğrulaması sıfır hatayla tamamlandı; negatif kontrol eksik `eventTime` alanını yakaladı |
| SHACL/JSON-LD semantik doğrulaması | URI türleri ve bağlı veri kısıtları eksik kalabilir | Araç uyumsuzluğu: resmî 2.0.1 `epcis-shacl.ttl` içinde 21 kaynak hem `sh:NodeShape` hem `sh:path` öznesi; pySHACL 0.40.1 shape yükleme aşamasında duruyor | GS1 Sandbox ile doğrula veya GS1 artefaktıyla uyumlu SHACL motoru/sürümü belirle; veri grafiği değerlendirmesine geçildiği kanıtlanmalı |
| GS1 Sandbox doğrulaması yapılmadı | Resmî kullanıcı aracındaki davranış bilinmiyor | Açık | Dosya Sandbox Viewer/Validator'a yüklenir ve sonuç kaydedilir |
| Placeholder URI'ler GS1 EPC URI değildir | Şema kabul etse bile GS1 kimlik sözdizimi doğrulaması başarısız olabilir | Beklenen prototip sınırlaması | Placeholder moduna özel doğrulama profili ile üretim GS1 profilinin ayrımı belgelenir; üretim profilinde gerçek EPC URI kullanılır |
| Lokal web grid prototipi | Verinin görsel kullanımı | İlk prototip kapandı: 18 node, 19 edge/hyperedge ve 25 EPCIS event detayı | HTTP smoke test başarılı; görsel tarayıcı/erişilebilirlik kabul testi halen gerekli |
| Otomatik tarayıcı testi yok | SVG yerleşimi ve etkileşim hataları yalnız gerçek tarayıcıda görülebilir | Açık | En az Chromium tabanlı smoke/E2E test; node ve edge seçimi, filtreler ve detay paneli doğrulanır |

## Öncelik sırası

1. EPCIS JSON Schema ve mümkünse SHACL doğrulaması.
2. Doğrulama hatalarına göre event belgesinin düzeltilmesi.
3. Node/edge/event dosyalarını okuyan lokal web prototipi.
4. Detail/support node'ları ve gerçekçi nicelik modeli.
5. Gerçek GS1 kimliklerine geçiş ve üretim profili.
