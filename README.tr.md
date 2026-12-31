<div align="center">
  <img src="./assets/logo.png" width="160" alt="MxBookmark logosu" />
  <h1>MxBookmark · Yapay Zekâ Yer İmi Yöneticisi</h1>
  <p><strong>Chrome yan panelinde çalışan yapay zekâ yer imi yöneticisi.</strong></p>
</div>

**Diller:** [简体中文](./README.md) | [English](./README.en.md) | [繁體中文](./README.zh-TW.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | [Español](./README.es.md) | [Français](./README.fr.md) | [Deutsch](./README.de.md) | [Русский](./README.ru.md) | **Türkçe**

MxBookmark, Chrome yan paneli için yerel öncelikli bir uzantıdır. Yer imlerinizin nasıl düzenleneceğini doğal dille açıklayın, önerilen değişiklikleri önizleyin ve yerel yedekler ile tek tıkla geri alma desteğiyle güvenle uygulayın.

## Özellikler

- **Tüm köklerde yapay zekâ düzenlemesi:** Yer İmleri Çubuğu, Diğer Yer İmleri ve Mobil Yer İmleri desteklenir. Öğeler çubuğa taşınabilir veya bulundukları kök içinde düzenlenebilir.
- **Uygulamadan önce önizleme:** Taşıma, yeniden adlandırma, yeni klasör ve kaldırma işlemlerini tek tek inceleyin.
- **Güvenli geri alma:** Kökler arasındaki taşımalar özgün klasörlerine geri alınabilir.
- **Gelen kutusu:** Son yer imleri için başlık ve klasör önerileri oluşturun; tek tek veya toplu uygulayın.
- **Yer imi tanılama:** Yinelenen ve benzer bağlantılar, izleme parametreleri, 404 hataları, HTTPS yükseltmeleri ve boş klasörler.
- **Analiz ve dışa aktarma:** Sağlık puanı, alan adları, klasör istatistikleri ve yer imi yaşı; CSV/JSON dışa aktarma.
- **Yerel geri dönüşüm kutusu:** Silinen öğeleri geri yükleyin veya süresi dolunca otomatik temizlenmelerini sağlayın.
- **Dokuz arayüz dili:** Basitleştirilmiş Çince, English, 日本語, 한국어, Español, Français, Deutsch, Русский ve Türkçe.
- **Kendi anahtarınız:** Google Gemini, OpenAI, Anthropic, xAI, Groq ve DeepSeek. Anahtarlar ve veriler yerelde kalır.

## Derleme ve yükleme

```bash
pnpm install
pnpm run build
```

chrome://extensions/ sayfasını açın, **Geliştirici modu** seçeneğini etkinleştirin, **Paketlenmemiş öğe yükle** düğmesine basın ve .output/chrome-mv3 klasörünü seçin. GitHub Releases içindeki Chrome ZIP dosyası, Chrome Web Store yüklemesi veya yerel kullanım için derlenmiş uzantı paketidir; kaynak kod değildir.

## Yapay zekâ örnekleri

```text
Yer İmleri Çubuğu, Diğer Yer İmleri ve Mobil Yer İmleri'ndeki tüm yer imlerini konu klasörlerine ayırıp Yer İmleri Çubuğu altında düzenle.
```

```text
Yalnızca Mobil Yer İmleri'ni konulara göre düzenle ve Mobil Yer İmleri altında tut.
```

## Gizlilik

Hesap, kendi sunucusu, analiz veya telemetri yoktur. API anahtarları, ayarlar, geri dönüşüm kutusu, bekleyen öneriler ve geri alma anlık görüntüleri tarayıcının yerel depolamasında kalır. Meta veriler yalnızca bir yapay zekâ özelliği başlattığınızda seçtiğiniz sağlayıcıya gönderilir. Bkz. [PRIVACY.md](./PRIVACY.md) ve [LICENSE](./LICENSE).
