# Muhendislik_Egitim_Platformu
Mühendislik öğrencileri için kapsamlı eğitim ve kaynak platformu.

# 🎓 Mühendislik Eğitim Platformu — Kurulum Kılavuzu

## Proje Yapısı

```
muhendislik_platform/
├── backend/
│   ├── api/
│   │   ├── auth.php           ← Kimlik doğrulama (giriş/kayıt/çıkış)
│   │   ├── universiteler.php  ← Üniversite / Fakülte / Bölüm CRUD
│   │   ├── kurslar.php        ← Kurs yönetimi (liste, ekle, onayla, reddet)
│   │   ├── kaynaklar.php      ← Kaynaklar ve oylama sistemi
│   │   └── yorumlar.php       ← Kullanıcı yorumları ve istatistikler
│   ├── config/
│   │   └── veritabani.php     ← Veritabanı bağlantı ayarları (← DÜZENLE)
│   ├── middleware/
│   │   └── yardimci.php       ← Ortak yardımcı fonksiyonlar
│   ├── api.js                 ← Frontend ↔ Backend köprüsü
│   ├── database.sql           ← Veritabanı şeması ve başlangıç verileri
│   └── .htaccess              ← Apache CORS ayarları
└── frontend/                  ← Arkadaşlarınızın hazırladığı frontend
    ├── index.html
    ├── css/style.css
    ├── js/
    │   ├── api.js             ← ← ← Backend bağlantısı (main.js yerine)
    │   ├── language.js
    │   └── theme.js
    └── pages/
        ├── giris.html
        ├── kayit.html
        ├── admin.html
        ├── ogrenci.html
        ├── universiteler.html
        ├── ders-detay.html
        ├── yorumlar.html
        └── iletisim.html
```

---

## 🚀 Kurulum Adımları

### 1. XAMPP / WAMP / Sunucu Kurulumu

PHP 7.4+ ve MySQL 5.7+ gereklidir.

**XAMPP kullanıyorsanız:**
- XAMPP'ı başlatın (Apache + MySQL)
- `htdocs/` içine `muhendislik_platform/` klasörünü kopyalayın

### 2. Veritabanı Oluşturma

phpMyAdmin'i açın (`http://localhost/phpmyadmin`) ve şunu çalıştırın:

```sql
-- backend/database.sql dosyasının içeriğini buraya yapıştırın
-- veya "İçeri Aktar" sekmesini kullanarak database.sql dosyasını yükleyin
```

### 3. Veritabanı Bağlantısını Yapılandırma

`backend/config/veritabani.php` dosyasını açın ve kendi bilgilerinizi girin:

```php
define('DB_HOST', 'localhost');      // Genellikle localhost
define('DB_NAME', 'muhendislik_platform');
define('DB_USER', 'root');           // ← Değiştirin
define('DB_PASS', '');               // ← Değiştirin (XAMPP'ta genelde boş)
```

### 4. API URL'sini Yapılandırma

`frontend/js/api.js` dosyasında (veya `backend/api.js`) şu satırı bulun:

```javascript
const API_URL = 'http://localhost/muhendislik_platform/backend/api';
```

Bunu kendi sunucu adresinize göre değiştirin. Örnekler:
- Yerel: `http://localhost/muhendislik_platform/backend/api`
- cPanel: `https://siteniz.com/backend/api`
- Alt alan: `https://api.siteniz.com`

### 5. Test

Tarayıcıda açın:
```
http://localhost/muhendislik_platform/frontend/
```

**Varsayılan hesaplar:**

| Rol | E-posta | Şifre |
|-----|---------|-------|
| Admin | admin@platform.com | password |
| Öğrenci | ahmet@example.com | password |

> ⚠️ **Not:** `database.sql` içindeki hashler `password` şifresi içindir.
> Admin için gerçek şifreyi kayıt formu üzerinden değiştirmeniz önerilir.

---

## 📡 API Uç Noktaları

### Kimlik Doğrulama
| Yöntem | URL | Açıklama |
|--------|-----|----------|
| POST | `/auth.php?islem=giris` | Giriş yap → token döner |
| POST | `/auth.php?islem=kayit` | Kayıt ol → token döner |
| POST | `/auth.php?islem=cikis` | Çıkış yap |
| GET | `/auth.php?islem=profil` | Mevcut kullanıcı bilgileri |

### Üniversite / Fakülte / Bölüm
| Yöntem | URL | Açıklama |
|--------|-----|----------|
| GET | `/universiteler.php?islem=universiteler` | Tüm üniversiteler |
| POST | `/universiteler.php?islem=universiteler` | Yeni üniversite (admin) |
| GET | `/universiteler.php?islem=fakulteler&universite_id=X` | Fakülteler |
| GET | `/universiteler.php?islem=bolumler&fakulte_id=X` | Bölümler |

### Kurslar
| Yöntem | URL | Açıklama |
|--------|-----|----------|
| GET | `/kurslar.php` | Onaylı kurslar (filtreli) |
| GET | `/kurslar.php?id=X` | Kurs detayı + kaynaklar |
| POST | `/kurslar.php` | Yeni kurs ekle (giriş gerekli) |
| GET | `/kurslar.php?islem=bekleyen` | Onay bekleyen (admin) |
| GET | `/kurslar.php?islem=tumu` | Tüm kurslar (admin) |
| GET | `/kurslar.php?islem=benim` | Kullanıcının kursları |
| PUT | `/kurslar.php?id=X&islem=durum` | Durum güncelle (admin) |
| DELETE | `/kurslar.php?id=X` | Kurs sil (admin) |

### Kaynaklar & Oylama
| Yöntem | URL | Açıklama |
|--------|-----|----------|
| GET | `/kaynaklar.php?kurs_id=X` | Kursun kaynakları |
| POST | `/kaynaklar.php?islem=oy&id=X` | Kaynak oy ver |
| DELETE | `/kaynaklar.php?id=X` | Kaynak sil (admin) |

### Yorumlar & İstatistikler
| Yöntem | URL | Açıklama |
|--------|-----|----------|
| GET | `/yorumlar.php` | Tüm yorumlar |
| POST | `/yorumlar.php` | Yorum ekle |
| GET | `/yorumlar.php?islem=istatistik` | Site istatistikleri |
| DELETE | `/yorumlar.php?id=X` | Yorum sil (admin) |

---

## 🔐 Güvenlik Notları

- Tüm şifreler **bcrypt** ile hashlenir
- Admin ve kullanıcı işlemleri **Bearer Token** ile korunur
- SQL injection'a karşı **PDO Prepared Statements** kullanılmaktadır
- Canlı ortama geçmeden önce `DB_PASS` ve `IZIN_VERILEN_DOMAIN` değerlerini güncelleyin

---

## 💾 İlerlemeyi Kaydetme (Bağlantı kesilirse)

Yapılan işlemler:
- [x] MySQL veritabanı şeması (`backend/database.sql`)
- [x] PHP API dosyaları (`backend/api/`)
- [x] Frontend ↔ API köprüsü (`js/api.js`)
- [x] `universiteler.html` güncellendi (API bağlantılı)
- [x] `ders-detay.html` script güncellemesi
- [x] `admin.html` script güncellemesi
- [x] `ogrenci.html` script güncellemesi
- [x] `yorumlar.html` script güncellemesi
- [x] `giris.html` / `kayit.html` script güncellemesi
