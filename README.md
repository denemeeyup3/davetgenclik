# Davet ve Gençlik Bilgi Yarışması – kurulum

Dosyalar: `index.html` (ana sayfa), `yarisma.html` (yarışmacı sayfası), `yonetim.html` (yönetici + soru paneli), `config.js` (senin Firebase ayarların).

## 1) Firebase (ücretsiz, 10 dk)
1. https://console.firebase.google.com → Proje ekle (Analytics kapalı olabilir).
2. Build → **Realtime Database** → Veritabanı oluştur → **test modunda değil, kilitli modda** başlat.
3. Build → **Authentication** → Başla → "Sign-in method": **Anonymous** ve **Email/Password** aç.
4. Authentication → Users → **Kullanıcı ekle**: kendi e-posta ve şifren (yönetici hesabı bu).
5. Realtime Database → **Rules** sekmesine `database.rules.json` içeriğini yapıştır; `YONETICI_EPOSTASI` yerine 4. adımdaki e-postayı yaz (3 yerde geçiyor) → Yayınla.
6. Proje ayarları (dişli) → "Web uygulaması ekle (</>)" → çıkan `firebaseConfig` değerlerini `config.js` içine yaz (`databaseURL` dahil).

## 2) GitHub Pages (ücretsiz)
1. github.com'da hesap aç → **New repository** → adı kısa olsun, örn. `bilgi` → Public.
2. "uploading an existing file" ile bu klasördeki tüm dosyaları yükle.
3. Settings → Pages → Branch: `main` / `/ (root)` → Save.
4. Adres: `https://KULLANICIADI.github.io/bilgi/` (yarışmacılar bunu açar), yönetim: `.../bilgi/yonetim.html`.

Kısa adres için hesap/depo adını kısa seçmen yeterli. İstersen kendi alan adını Pages ayarlarından bağlayabilirsin.

## Kullanım
- Yönetim → giriş → **Sorular** sekmesinde soruları yaz/kaydet.
- **Yarışma** sekmesinde "Siteyi aç ve oda kur" → ekranda PIN çıkar. Link hep aynıdır, PIN her açılışta yenilenir.
- İş bitince "Siteyi kapat". Kapalıyken yarışmacılar "Yarışma şu an kapalı" görür.

Sorun olursa: Firebase → Authentication → Settings → Authorized domains içine `KULLANICIADI.github.io` ekle.
