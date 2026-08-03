# Lokal web prototipi

Uygulama dış bağımlılık kullanmaz. Workspace kökünden HTTP sunucusu başlatılmalıdır; `index.html` dosyasını doğrudan açmak tarayıcının yerel `fetch` güvenlik kuralı nedeniyle veri yükleyemez.

## Admin izni olmadan, sunucusuz kullanım

1. `web/index.html` dosyasını çift tıklayarak tarayıcıda açın.
2. Üstteki **Sunucusuz kullanım** dosya alanına basın.
3. `data` klasörüne gidin.
4. `map-nodes.json`, `map-edges.json` ve `tshirt-lifecycle.jsonld` dosyalarının üçünü aynı anda seçin.

Tarayıcı dosyaları `FileReader` ile yalnız yerel bellekte okur. Port açılmaz, localhost sunucusu çalışmaz ve veri ağa gönderilmez.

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
