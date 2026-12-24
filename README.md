# İnteraktif Maskot Chatbot Widget

Herhangi bir web sitesine tek satır `<script>` etiketiyle eklenebilen, animasyonlu 2D vektör maskot karakterli (yürüme, oturma, düşünme, şaşırma, göz kırpma) sohbet widget'ı ve canlı demo sayfası.

## Dosya Yapısı
- `index.html` — Bağımsız canlı demo sayfası (çift tıklayıp doğrudan tarayıcıda açabilirsiniz)
- `maskot-widget.js` — Mevcut herhangi bir web sitesine tek satırla eklenebilen gömülü widget
- `maskot-sprites.js` — Maskotun tüm parça görsellerini ve pivot koordinatlarını içeren modüler sprite haritası

## Hızlı Kurulum
Mevcut web sitenizin `</body>` etiketinden hemen önce şu tek satırı eklemeniz yeterlidir:

```html
<script src="maskot-widget.js"></script>
```

---

## Maskot Görselini Nasıl Değiştirirsiniz?

Maskot tek bir sabit resim yerine **13 modüler parçadan** oluşur; böylece kolları, bacakları, gözleri ve kafası bağımsız olarak canlandırılır. Kendi karakterinizi veya şirket maskotunuzu eklemek için 2 kolay yöntem vardır:

### Parça Listesi ve Önerilen Boyutlar

| Parça Anahtarı | Açıklama | Boyut (`w × h`) |
| :--- | :--- | :---: |
| `head` | Kafa (ön görünüm) | `256 × 220` |
| `headBack` | Kafa (arka görünüm) | `256 × 220` |
| `eyes` | Normal gözler | `157 × 73` |
| `shock` | Şaşırma ifadesi | `129 × 84` |
| `torso` | Gövde (ön görünüm) | `132 × 146` |
| `torsoBack` | Gövde (arka görünüm) | `132 × 146` |
| `armL` / `armR` | Sol ve sağ kol | `166 × 126` / `176 × 126` |
| `legL` / `legR` | Yürüyen sol ve sağ bacak | `89 × 248` / `99 × 248` |
| `sitLegL` / `sitLegR` | Oturan sol ve sağ bacak | `70 × 143` / `71 × 155` |
| `thinkArm` | Düşünme pozu kolu | `79 × 109` |

### Yöntem 1: Harici PNG / SVG Dosyası ile Değiştirme (En Kolay)
1. Kendi çizdiğiniz şeffaf arka planlı `.png` veya `.svg` dosyalarını projenizde bir klasöre koyun (ör. `assets/head.png`).
2. `maskot-sprites.js`, `maskot-widget.js` (`const SPRITES = ...`) ve `index.html` içindeki ilgili parçanın `"src"` alanını dosya yoluyla değiştirin:

```js
"head": {
  "x": 0, "y": 0, "w": 256, "h": 220, "px": 128, "py": 190,
  "src": "assets/head.png"
}
```

> **İpucu:** `px` ve `py` değerleri parçanın dönme/eklem noktasını (pivot) belirler. Görsellerinizi tablodaki `w × h` oranlarında hazırlarsanız mevcut koordinatlara dokunmadan animasyonlar kusursuz çalışır.

### Yöntem 2: Tek Dosya (Base64 Data URI) ile Gömme
Widget'ı harici görsel klasörü olmadan tek `.js` dosyası olarak dağıtmak isterseniz, hazırladığınız `.svg` veya `.png` görsellerini Base64'e çevirip `"src"` alanına doğrudan yazabilirsiniz:
- SVG için: `"data:image/svg+xml;base64,<BASE64_KODU>"`
- PNG için: `"data:image/png;base64,<BASE64_KODU>"`

## Marka ve Yanıtları Özelleştirme
- `maskot-widget.js` ve `index.html` içinde `"Vega Dijital Asistan"` başlığını ve `info@example.com` iletişim bilgilerini kendi markanıza göre güncelleyebilirsiniz.
- Hazır sohbet yanıtları dosyanın altındaki yanıt fonksiyonundan kolayca düzenlenebilir veya bir LLM API'sine bağlanabilir.

## Lisans
MIT
