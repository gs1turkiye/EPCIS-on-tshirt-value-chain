# EPCIS doğrulama raporu

Tarih: 2026-08-03

## Doğrulanan belge

- `data/tshirt-lifecycle.jsonld`
- 25 event
- EPCIS belge türü: `EPCISDocument`
- Şema sürümü: `2.0`

## Resmî doğrulama kaynağı

- GS1 EPCIS 2.0.1 artefakt sayfası: <https://ref.gs1.org/standards/epcis/2.0.1/artefacts>
- JSON Schema: <https://ref.gs1.org/standards/epcis/2.0.1/epcis-json-schema.json>
- İndirilen şemanın SHA-256 özeti: `0F46FF694EFFFD8D8CE840A33DFDE84228ADD11B516B8B258F3200740AE210AF`

## Sonuç

| Kontrol | Sonuç |
|---|---|
| JSON parse | Başarılı |
| Draft-07 resmî JSON Schema | Başarılı, 0 hata |
| URI/date-time format checker | Başarılı, 0 hata |
| Edge ↔ event referansları | Başarılı, 25/25 |
| Event türü eşleşmesi | Başarılı, 25/25 |
| Event ID benzersizliği | Başarılı, 25/25 |
| Negatif kontrol | Başarılı; eksik `eventTime` 1 şema hatası üretti |

## Doğrulamanın sınırı

JSON Schema başarısı belgenin EPCIS 2.0.1 veri yapısına uyduğunu gösterir. Placeholder kimliklerin GS1 tahsis kurallarına uyduğunu, özel vocabulary terimlerinin ortaklarca tanındığını veya iş sürecinin gerçek dünyayı doğru temsil ettiğini kanıtlamaz. SHACL/JSON-LD ve GS1 Sandbox kontrolleri ayrı gap olarak açıktır.

## SHACL denemesi

- Resmî shape: <https://ref.gs1.org/standards/epcis/2.0.1/epcis-shacl.ttl>
- Resmî context: <https://ref.gs1.org/standards/epcis/2.0.1/epcis-context.jsonld>
- Motor: pySHACL 0.40.1 / RDFLib 7.6.0
- Sonuç: veri grafiği değerlendirilmeden shape yükleme hatası.
- Neden: resmî shape grafiğinde 21 kaynak hem `sh:NodeShape` türünde hem `sh:path` öznesi. Güncel pySHACL bunu SHACL Core'a aykırı sayarak `ShapeLoadError` üretiyor.
- Yorum: Bu sonuç t-shirt EPCIS belgesinin SHACL'da başarısız olduğu anlamına gelmez; doğrulama motoru shape grafiğini yükleyemediği için belge değerlendirilmemiştir.
