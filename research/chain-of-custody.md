# Gözetim zinciri · v0.2.0

Yerel önizleme için web/custody.html dosyasını açın. Ana haritaya geçişte proje kökünden HTTP sunucusu kullanın. Dil seçimi ?lang=tr veya ?lang=en ile taşınır.

Bu bağımsız, sentetik senaryo mevcut 25 olaya eklenmez. Altı olayın tamamı ve hesap kayıtları ayrı indirilir. Kimlikler yer tutucudur. İki lif kaynağındaki gözlem ObjectEvent, iplik, iki dokuma ve konfeksiyon işlemleri TransformationEvent olarak gösterilir. DPP kartı bir önizlemedir. Oklar girdi-çıktı bağlantılarıdır. Sevkiyat kanıtı veya sertifika sunulmaz.

Birincil ve geri kazanılmış lifin verimleri sırasıyla %96 ve %88 veya %96 olarak varsayılır. Göreli verim ikinci verimin birinciye oranıdır. İplikten sonraki firelerin homojen olduğu varsayılır. 520 kg iplik A tesisine, kalan miktar B tesisine ayrılır. Dokumada 20 ve 16 kg, kesimde 90 kg ayrılır. Ürün 200 g pamuktur. Ocak 2026 örnek veri dönemidir. Bu örnek kontrollü karışımdır, dönemsel kütle dengesi doğrulaması yapmaz.

## Dayanak ve doğrulama

- European Commission, Working document – Potential ecodesign requirements for textile apparel for consideration in an impact assessment, 2026 taslağı, §16.1–16.3, s. 45–50 (yerel dosya Working document EDF textiles.pdf, erişim 31.12.2026). Örnek miktarlar ve katsayılar varsayımsaldır.
- GS1, [EPCIS 2.0.1](https://ref.gs1.org/standards/epcis/2.0.1/), ObjectEvent ve TransformationEvent. [Resmi JSON şeması](https://ref.gs1.org/standards/epcis/2.0.1/epcis-json-schema.json), erişim 31.12.2026. İki senaryo bu şemaya karşı test edildi. Şema kontrolü, tanımlayıcı tahsisini veya içerik beyanını doğrulamaz.
- Miktar ve parti kontrolleri için proje kökünde `node web/custody.test.js` çalıştırın.