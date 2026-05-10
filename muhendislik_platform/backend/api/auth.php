<?php
// Kimlik doğrulama API'si
// POST /api/auth.php?islem=giris    → Giriş yap
// POST /api/auth.php?islem=kayit   → Kayıt ol
// POST /api/auth.php?islem=cikis   → Çıkış yap
// GET  /api/auth.php?islem=profil  → Mevcut kullanıcı bilgileri

require_once __DIR__ . '/../middleware/yardimci.php';

baslikAyarla();

$islem = $_GET['islem'] ?? '';
$yontem = $_SERVER['REQUEST_METHOD'];

switch ($islem) {

    // ----------------------------------------
    // GİRİŞ YAP
    // ----------------------------------------
    case 'giris':
        if ($yontem !== 'POST') {
            hataYanit('Sadece POST isteği kabul edilir.', 405);
        }

        $veri = istekVerisiAl();
        bosKontrol($veri, ['email', 'sifre']);

        $email = trim($veri['email']);
        $sifre = $veri['sifre'];

        $pdo = baglan();

        // Email veya öğrenci numarası ile giriş yapılabilir
        $sorgu = $pdo->prepare(
            'SELECT id, ad_soyad, email, sifre, rol, ogrenci_no
             FROM kullanicilar
             WHERE email = ? OR ogrenci_no = ?
             LIMIT 1'
        );
        $sorgu->execute([$email, $email]);
        $kullanici = $sorgu->fetch();

        // Şifre kontrolü (bcrypt)
        if (!$kullanici || !password_verify($sifre, $kullanici['sifre'])) {
            hataYanit('E-posta veya şifre hatalı!', 401);
        }

        // Benzersiz token oluştur
        $token = bin2hex(random_bytes(32));
        $sonKullanim = date('Y-m-d H:i:s', time() + TOKEN_GECERLILIK);

        // Eski oturumları temizle (aynı kullanıcının eski tokenları)
        $pdo->prepare('DELETE FROM oturumlar WHERE kullanici_id = ?')
            ->execute([$kullanici['id']]);

        // Yeni oturumu kaydet
        $pdo->prepare(
            'INSERT INTO oturumlar (kullanici_id, token, son_kullanim) VALUES (?, ?, ?)'
        )->execute([$kullanici['id'], $token, $sonKullanim]);

        basariYanit([
            'token'      => $token,
            'kullanici'  => [
                'id'         => $kullanici['id'],
                'ad_soyad'   => $kullanici['ad_soyad'],
                'email'      => $kullanici['email'],
                'rol'        => $kullanici['rol'],
                'ogrenci_no' => $kullanici['ogrenci_no'],
            ]
        ], 'Giriş başarılı!');
        break;

    // ----------------------------------------
    // KAYIT OL
    // ----------------------------------------
    case 'kayit':
        if ($yontem !== 'POST') {
            hataYanit('Sadece POST isteği kabul edilir.', 405);
        }

        $veri = istekVerisiAl();
        bosKontrol($veri, ['ad_soyad', 'email', 'sifre']);

        $adSoyad   = trim($veri['ad_soyad']);
        $email     = trim(strtolower($veri['email']));
        $sifre     = $veri['sifre'];
        $ogrenciNo = trim($veri['ogrenci_no'] ?? '') ?: null;

        // E-posta format kontrolü
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            hataYanit('Geçersiz e-posta adresi.');
        }

        // Şifre uzunluk kontrolü
        if (strlen($sifre) < 6) {
            hataYanit('Şifre en az 6 karakter olmalıdır.');
        }

        $pdo = baglan();

        // E-posta benzersizlik kontrolü
        $kontrol = $pdo->prepare('SELECT id FROM kullanicilar WHERE email = ?');
        $kontrol->execute([$email]);
        if ($kontrol->fetch()) {
            hataYanit('Bu e-posta adresi zaten kayıtlı.');
        }

        // Öğrenci no benzersizlik kontrolü
        if ($ogrenciNo) {
            $kontrol2 = $pdo->prepare('SELECT id FROM kullanicilar WHERE ogrenci_no = ?');
            $kontrol2->execute([$ogrenciNo]);
            if ($kontrol2->fetch()) {
                hataYanit('Bu öğrenci numarası zaten kayıtlı.');
            }
        }

        // Şifreyi hashle (bcrypt)
        $hashlenmisifre = password_hash($sifre, PASSWORD_BCRYPT);

        // Kullanıcıyı kaydet
        $ekle = $pdo->prepare(
            'INSERT INTO kullanicilar (ad_soyad, email, sifre, rol, ogrenci_no)
             VALUES (?, ?, ?, "ogrenci", ?)'
        );
        $ekle->execute([$adSoyad, $email, $hashlenmisifre, $ogrenciNo]);
        $yeniId = (int) $pdo->lastInsertId();

        // Otomatik oturum aç
        $token = bin2hex(random_bytes(32));
        $sonKullanim = date('Y-m-d H:i:s', time() + TOKEN_GECERLILIK);
        $pdo->prepare(
            'INSERT INTO oturumlar (kullanici_id, token, son_kullanim) VALUES (?, ?, ?)'
        )->execute([$yeniId, $token, $sonKullanim]);

        basariYanit([
            'token'     => $token,
            'kullanici' => [
                'id'         => $yeniId,
                'ad_soyad'   => $adSoyad,
                'email'      => $email,
                'rol'        => 'ogrenci',
                'ogrenci_no' => $ogrenciNo,
            ]
        ], 'Kayıt başarılı!', 201);
        break;

    // ----------------------------------------
    // ÇIKIŞ YAP
    // ----------------------------------------
    case 'cikis':
        if ($yontem !== 'POST') {
            hataYanit('Sadece POST isteği kabul edilir.', 405);
        }

        $token = tokenAl();
        if ($token) {
            $pdo = baglan();
            $pdo->prepare('DELETE FROM oturumlar WHERE token = ?')->execute([$token]);
        }

        basariYanit(null, 'Çıkış başarılı.');
        break;

    // ----------------------------------------
    // PROFİL BİLGİLERİ
    // ----------------------------------------
    case 'profil':
        if ($yontem !== 'GET') {
            hataYanit('Sadece GET isteği kabul edilir.', 405);
        }

        $kullanici = kullaniciDogrula();
        basariYanit($kullanici);
        break;

    default:
        hataYanit('Geçersiz işlem parametresi.', 404);
}
