# T-shirt EPCIS yaşam döngüsü

`tshirt-lifecycle.jsonld`, `map-edges.json` içindeki 25 planlı olayın EPCIS 2.0 JSON-LD karşılığını içerir.

## Olay dağılımı

| EPCIS türü | Adet | Kullanım |
|---|---:|---|
| TransformationEvent | 8 | Lif→iplik, iplik→kumaş, kumaş→t-shirt, ayırma, geri dönüşüm ve downcycling |
| TransactionEvent | 2 | Marka siparişi ve dağıtım tahsisi |
| AggregationEvent | 2 | Koliye paketleme ve mağazada koliyi açma |
| ObjectEvent | 13 | Shipping, receiving, satış, toplama, yeniden satış ve terminal işlemler |

Toplam: 25 event.

## Zaman çizgisi

- Ocak 2026: birincil liften t-shirt üretimi, paketleme, dağıtım ve ilk satış.
- Haziran 2026: kullanım sonu toplama, ilk ve uzman ayırma, yeniden satış, geri dönüşüm, downcycling ve bertaraf.
- Temmuz 2026: geri dönüştürülmüş lifin ikinci üretim çevriminde ipliğe dönüşmesi (`EVENT-02`).

## Kimlikler

İnsan-okur placeholder'ları EPCIS içinde `urn:placeholder:` URI ad alanıyla kullanılır. Örneğin `GTIN-1:SERIAL-1`, EPCIS belgesinde `urn:placeholder:GTIN-1:SERIAL-1` olarak bulunur. Bunlar gerçek GS1/EPC anahtarları değildir.

## Doğrulama durumu

- JSON sözdizimi: doğrulandı.
- `map-edges.json` event referans bütünlüğü: doğrulandı; 25/25 eşleşiyor.
- Event türü eşleşmesi: doğrulandı; 25/25 eşleşiyor.
- Event ID benzersizliği: doğrulandı.
- Node ve placeholder referansları: yerel bütünlük kontrolünden geçirildi.
- Resmî EPCIS 2.0.1 JSON Schema doğrulaması: 2026-08-03 tarihinde sıfır hata ile tamamlandı.
- SHACL veya GS1 Sandbox doğrulaması: henüz yapılmadı.

CBV'de doğrudan tekstil ayırma veya landfill yerleştirme business-step değeri bulunmadığı için bu iki süreç sırasıyla `urn:placeholder:gap:bizstep:sorting` ve `urn:placeholder:gap:bizstep:landfilling` extension URI'leriyle tanımlanmıştır. URI içindeki `gap` bölümü terimin CBV'den gelmediğini ve proje tarafından türetildiğini makinece görünür kılar. Bunlar üretim öncesinde proje vocabulary'sinde kalıcı HTTPS URI'lerine taşınmalıdır.

Dosya yapısal EPCIS 2.0.1 doğrulamasını geçmiştir ve web prototipinde kullanılabilir. Placeholder kimlikler, extension vocabulary ve bekleyen SHACL/Sandbox doğrulaması nedeniyle üretim uyumlu EPCIS belgesi olarak henüz kabul edilmemelidir.

## JSON Schema doğrulama kaydı

- Şema: `https://ref.gs1.org/standards/epcis/2.0.1/epcis-json-schema.json`
- Şema `$id`: `https://ref.gs1.org/standards/epcis/2.0.1/epcis-json-schema.json`
- Şema SHA-256: `0F46FF694EFFFD8D8CE840A33DFDE84228ADD11B516B8B258F3200740AE210AF`
- Belge hatası: `0`
- Negatif kontrol: ilk event'ten `eventTime` kaldırıldığında `1` hata; doğrulayıcı eksik alanı yakaladı.
