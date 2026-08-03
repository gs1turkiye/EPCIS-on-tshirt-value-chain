# Web prototype

Uygulama dış bağımlılık kullanmaz. Canlı sürüm GitHub Pages üzerinden yayımlanır:

`https://gs1turkiye.github.io/EPCIS-on-tshirt-value-chain/`

## Veri içe aktarma kararı

Önceki sunucusuz dosya seçici kaldırılmıştır. Bu kontrol yalnız sabit adlara ve mevcut veri şemasına sahip üç dosyayı kabul ettiği için genel amaçlı bir harita içe aktarma özelliği değildi. Gelecekte içe aktarma gerekirse açık bir şema sürümü, doğrulama ve kullanıcıya yönelik hata raporu ile ayrı bir özellik olarak tasarlanmalıdır.

## HTTP ile kullanım

PowerShell örneği:

```powershell
py -m http.server 8000
```

Ardından tarayıcıda:

`http://localhost:8000/web/`

## Gösterilen veriler

- `data/map-nodes.json`
- `data/map-edges.json`
- `data/tshirt-lifecycle.jsonld`

Node seçimi aktör, ürün, tier, kanıt ve placeholder kimlikleri gösterir. Edge seçimi kaynak/hedef node'ları, ürün-miktar verilerini ve ilgili tam EPCIS event JSON-LD kayıtlarını gösterir. Çoklu giriş/çıkışlar ortak junction üzerinden hyperedge olarak çizilir.

`Closed-loop recycling` kontrolü, `E16` tekstilden life geri dönüşüm ile `E02` geri dönüştürülmüş liften iplik üretimi olaylarını tek rota olarak vurgular.
