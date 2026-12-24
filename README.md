# Uygulama Politikaları Sitesi

Birden fazla iOS uygulamasının **Gizlilik Politikası** ve **Kullanım Koşulları** belgelerini tek bir statik web sitesinde yayınlar. Şu anda içinde:

| Uygulama | İngilizce | Türkçe |
| --- | --- | --- |
| **CrossMath** | `/apps/crossmath/privacy/` · `/apps/crossmath/terms/` | `/tr/apps/crossmath/privacy/` · `/tr/apps/crossmath/terms/` |
| **ColorSort** | `/apps/colorsort/privacy/` · `/apps/colorsort/terms/` | `/tr/apps/colorsort/privacy/` · `/tr/apps/colorsort/terms/` |
| **Fıkıh Rehberi** | `/apps/fikih/privacy/` · `/apps/fikih/terms/` | `/tr/apps/fikih/privacy/` · `/tr/apps/fikih/terms/` |
| **Wingy** | `/apps/wingy/privacy/` · `/apps/wingy/terms/` | `/tr/apps/wingy/privacy/` · `/tr/apps/wingy/terms/` |

- **Bağımlılık yok:** Node 18+ dışında hiçbir paket gerekmez, derleme saniyeler sürer.
- **Gizlilik dostu:** sitede çerez, analitik, harici yazı tipi veya izleme betiği yoktur (tema tercihi yalnızca tarayıcının `localStorage`'ında tutulur).
- **Hazır tasarım:** açık/koyu tema, mobil uyum, erişilebilirlik, içindekiler (TOC) ve yazdırma stilleri.
- **Çoklu uygulama:** yeni uygulama eklemek bir klasör ve tek komuttan ibaret.

---

## Hızlı başlangıç

```bash
npm run dev      # siteyi derler ve http://localhost:4173 adresinde önizler
npm run build    # sadece derler → dist/
npm run preview  # derlemeden dist/ klasörünü sunar (PORT=4174 npm run preview)
```

Yayınlanacak çıktı `dist/` klasörüdür. Başka bir kurulum gerekmez.

## Yayın öncesi kontrol listesi

1. **`content/site.json`** içindeki yer tutucuları doldurun:
   - `name` / `developerName`: sitede ve belgelerde görünen geliştirici adı
   - `contactEmail`: belgelerdeki iletişim adresi (`support@example.com` yerine gerçek adresiniz)
   - `jurisdiction`: kullanım koşullarında uygulanacak hukuk (varsayılan: Türkiye Cumhuriyeti)
   - `siteUrl`: yayınlanacak tam adres (örn. `https://policies.alanadiniz.com`). Dolu olduğunda canonical, `hreflang`, Open Graph ve `sitemap.xml` otomatik üretilir. Alt dizinde yayınlıyorsanız tam yolu yazın (örn. `https://kullanici.github.io/site`).
2. **`content/apps/crossmath/app.json`**: uygulama App Store'da yayına girince `"status": "available"` yapın ve `"appStoreUrl"` alanına mağaza bağlantısını ekleyin. Kartta "Çok yakında" etiketi yerine "App Store'da" etiketi ve mağaza butonu görünür.
3. **Reklam modeli:** CrossMath belgeleri projedeki mevcut davranışa göre yazıldı: hesap yok, sunucu yok, ilerleme cihazda, uygulama içi satın alma yok, isteğe bağlı ödüllü reklamlar **Google Mobile Ads (AdMob)** üzerinden ve ATT izniyle. Üretimde Google Mobile Ads paketini ekleyip kendi reklam biriminizi kullanmanız bu metinlerle birebir örtüşür. Farklı bir reklam ağı kullanır, analitik/çökme raporlama eklerseniz veya reklamları kaldırırsanız `privacy.*.md` ve `terms.*.md` dosyalarını mutlaka güncelleyin.
4. **App Store Connect → App Privacy** yanıtları bu politikayla tutarlı olmalıdır. Üçüncü taraf reklam SDK'sı varken "Data Not Collected" seçmek yanlış olur; Apple'ın güncel rehberliğine göre izleme ve reklam amaçlı veri türlerini (ör. Identifiers, Usage Data) işaretleyin. Reklam SDK'sı hiç yoksa politika ve koşullardaki reklam/izleme bölümlerini kaldırın.
5. **App Store Connect bağlantıları:** "Privacy Policy URL" alanına ilgili dildeki gizlilik politikası adresini girin (örn. `https://alanadiniz.com/apps/crossmath/privacy/`). Apple varsayılan olarak Standart EULA uygular; bu sitedeki Kullanım Koşulları onu tamamlar. Kendi koşullarınızı Apple'a sunmak isterseniz "License Agreement" alanına ilgili adresi girin.
6. **Tarihler:** bir belgenin içeriğini değiştirdiğinizde `app.json` içindeki `updated.privacy` / `updated.terms` tarihini o güne (`YYYY-MM-DD`) güncelleyin.
7. `npm run build` çalıştırın ve `dist/` klasörünü yükleyin.

> **Hukuki not:** Bu belgeler CrossMath kaynak kodu incelenerek hazırlanmış genel bilgilendirme şablonlarıdır, hukuki danışmanlık değildir. Yayından önce kendi durumunuza (şirket/şahıs yapısı, hedef ülkeler, kullandığınız SDK'lar) göre gözden geçirmeniz önerilir.

---

## Klasör yapısı

```text
.
├── content/
│   ├── site.json                  # site geneli ayarlar (ad, e-posta, diller, siteUrl…)
│   └── apps/
│       ├── _template/             # yeni uygulama iskeleti (derlemeye dahil edilmez)
│       └── crossmath/
│           ├── app.json           # slug, ad, ikon, platform, durum, renk, tarihler
│           ├── en.json            # İngilizce tanıtım metinleri + öne çıkanlar
│           ├── tr.json            # Türkçe tanıtım metinleri + öne çıkanlar
│           ├── privacy.en.md      # İngilizce Gizlilik Politikası
│           ├── privacy.tr.md      # Türkçe Gizlilik Politikası
│           ├── terms.en.md        # İngilizce Kullanım Koşulları
│           └── terms.tr.md        # Türkçe Kullanım Koşulları
├── src/
│   ├── build.mjs                  # statik site üreticisi (npm run build)
│   ├── templates.mjs              # sayfa şablonları (ana sayfa, uygulama, belge, 404)
│   ├── markdown.mjs               # bağımlılıksız Markdown → HTML + içindekiler
│   ├── i18n.mjs                   # arayüz metinleri (EN / TR)
│   ├── icons.mjs                  # satır içi SVG simgeleri
│   ├── paths.mjs                  # rota ve göreli bağlantı yardımcıları
│   └── assets/                    # aynen dist/assets/ içine kopyalanır
│       ├── styles.css
│       ├── app.js                 # tema değiştirme + içindekiler vurgusu
│       ├── favicon.svg
│       └── icons/crossmath.svg    # uygulama ikonu (SVG)
├── scripts/
│   ├── serve.mjs                  # yerel önizleme sunucusu
│   └── new-app.mjs                # yeni uygulama iskeleti oluşturucu
├── dist/                          # derleme çıktısı (git'e girmez)
├── .github/workflows/deploy-pages.yml
├── netlify.toml
└── vercel.json
```

## Yeni uygulama ekleme

```bash
npm run new:app -- flow "Flow"
```

Bu komut `content/apps/flow/` klasörünü `_template` içeriğinden oluşturur, `app.json` içine sıradaki `order` değerini ve slug'a göre bir vurgu rengi yazar, `src/assets/icons/flow.svg` için basit bir başlangıç ikonu üretir ve `content/apps/_template/` içindeki `{{appName}}` gibi yer tutucuları doldurur.

Ardından:

1. `content/apps/flow/en.json` ve `tr.json`: `tagline`, `summary`, `chips`, `docs` açıklamaları ve `highlights` (her biri `icon`, `title`, `text`). İsteğe bağlı olarak `heroTitle`, `heroLead`, `heroCta` ekleyin — ana sayfa hero'sunda o uygulama öne çıkarıldığında bu metinler kullanılır (bkz. aşağıdaki "Ana sayfa hero'su").
2. `privacy.en.md`, `privacy.tr.md`, `terms.en.md`, `terms.tr.md`: içerikleri uygulamanın gerçek veri davranışına göre yazın. Şablon belgelerin başındaki "Template — replace before publishing" uyarısını silmeyi unutmayın.
3. `app.json`: `accent` (marka rengi), `platforms`, `status` (`coming-soon` / `available`), `appStoreUrl`, `updated` tarihleri. Gerçek ikonunuzu `src/assets/icons/` klasörüne koyup `app.json` içindeki `icon` alanına dosya adını yazın.
4. `npm run dev` ile kontrol edin.

Manuel alternatif: `content/apps/_template/` klasörünü `content/apps/<slug>/` olarak kopyalayın ve tüm `{{...}}` yer tutucularını doldurun (`{{order}}` tırnaksız bırakılır ki JSON'da sayı olsun). `_` ile başlayan klasörler derlemeye dahil edilmez.

**Otomatik oluşan adresler** (`<slug>` = `flow`):

| Sayfa | İngilizce | Türkçe |
| --- | --- | --- |
| Uygulama genel bakış | `/apps/flow/` | `/tr/apps/flow/` |
| Gizlilik Politikası | `/apps/flow/privacy/` | `/tr/apps/flow/privacy/` |
| Kullanım Koşulları | `/apps/flow/terms/` | `/tr/apps/flow/terms/` |

Ana sayfa, uygulama kartları, üst menü, alt bilgi, dil değiştirici, `sitemap.xml` ve `hreflang` bağlantıları otomatik güncellenir.

### Ana sayfa hero'su

Ana sayfanın üst bölümü tek bir uygulamayı öne çıkarır:

- `app.json` içinde `"featured": true` olan uygulama kullanılır; hiçbiri işaretli değilse ilk uygulama seçilir.
- Üst etiket: uygulamanın ikonu, adı ve platformu (örn. `CrossMath · iOS`).
- Başlık, açıklama ve buton: o uygulamanın dil dosyasındaki `heroTitle`, `heroLead`, `heroCta` alanları. Boş bırakılırsa sırasıyla `tagline`, `summary` ve genel buton metni kullanılır; buton uygulama sayfasına gider.
- Hiç uygulama yoksa `src/i18n.mjs` içindeki genel `hero*` metinleri gösterilir.

## Belge düzenleme

Belgeler sade bir Markdown alt kümesiyle yazılır (`src/markdown.mjs`):

- `## Başlık`, `### Alt başlık`: bölüm başlıkları. Her `##` otomatik olarak içindekilere eklenir.
- `> ...`: öne çıkan kutu. Her belgenin başındaki "Kısaca / In short" özeti bu şekilde yazılmıştır.
- `- madde` ve `1. madde`: listeler. `**kalın**`, `*italik*`, `` `kod` ``, `[bağlantı](https://...)` desteklenir.
- Ham HTML desteklenmez (güvenlik için kaçırılır).

**Yer tutucular** (belgelerde ve `_template` dosyalarında kullanılabilir):

| Yer tutucu | Değeri |
| --- | --- |
| `{{developer}}` | `site.json` → `developerName` (geçerli dil) |
| `{{email}}` | `site.json` → `contactEmail` |
| `{{jurisdiction}}` | `site.json` → `jurisdiction` (geçerli dil) |
| `{{appName}}` | Uygulamanın `name` değeri |
| `{{siteName}}` | `site.json` → `name` (geçerli dil) |
| `{{siteUrl}}` | `site.json` → `siteUrl` (sondaki `/` olmadan) |
| `{{privacy}}`, `{{terms}}` | Aynı dildeki ilgili belgeye göreli bağlantı |
| `{{app}}`, `{{home}}` | Uygulama genel bakışına / ana sayfaya göreli bağlantı |
| `{{lang}}` | Geçerli dil kodu (`en`, `tr`) |

Bilinmeyen bir yer tutucu derlemeyi anlamlı bir hata mesajıyla durdurur; böylece yazım hataları fark edilmeden yayına çıkmaz.

## Yeni dil ekleme (örnek: Almanca)

1. `src/i18n.mjs` içine `de` anahtarı ekleyin (mevcut `en` veya `tr` bloğunu kopyalayıp çevirin).
2. `content/site.json` → `"languages": ["en", "tr", "de"]` yapın (`defaultLanguage` değişmez).
3. Her uygulama klasörüne `de.json`, `privacy.de.md`, `terms.de.md` ekleyin.
4. `npm run build`. Dil değiştirici, `/de/...` adresleri ve `hreflang` bağlantıları otomatik oluşur.

## Yayınlama

- **GitHub Pages:** kodu `main` dalına gönderin; depo ayarlarında **Settings → Pages → Source: GitHub Actions** seçin. `.github/workflows/deploy-pages.yml` siteyi derleyip yayınlar.
- **Netlify:** depoyu bağlayın (veya `dist/` klasörünü sürükleyip bırakın). `netlify.toml` hazır.
- **Vercel:** depoyu içe aktarın; `vercel.json` hazır.
- **Cloudflare Pages:** Build command `npm run build`, output directory `dist`.
- **Herhangi bir statik sunucu / paylaşımlı hosting:** `npm run build` sonrası `dist/` içeriğini kök dizine yükleyin.

Site tamamen göreli bağlantılar kullanır; bundan dolayı alt dizinde (`kullanici.github.io/site/`) da çalışır. Bu durumda `siteUrl` değerini tam adresle güncellemeyi unutmayın.

## Bu sitenin gizlilik notu

Site tamamen statiktir: çerez, analitik, harici yazı tipi, harici betik veya görsel yoktur. Tema tercihi yalnızca tarayıcınızın `localStorage`'ında (`theme`) saklanır. Bu nedenle sitenin kendisi için çerez onayı gerekmez ve `privacy.*.md` içindeki "Bu web sitesi" bölümü bunu doğru şekilde anlatır.
