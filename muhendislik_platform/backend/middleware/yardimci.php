<?php
// Yardımcı fonksiyonlar ve ortak işlemler

require_once __DIR__ . '/../config/veritabani.php';

/**
 * CORS başlıklarını ayarla ve JSON içerik tipini belirle
 */
function baslikAyarla(): void {
    header('Content-Type: application/json; charset=utf-8');
    header('Access-Control-Allow-Origin: ' . IZIN_VERILEN_DOMAIN);
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
    header('Access-Control-Allow-Credentials: true');

    // OPTIONS (preflight) isteğine boş 200 yanıtı döndür
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit;
    }
}

/**
 * Başarı yanıtı döndür
 */
function basariYanit(mixed $veri = null, string $mesaj = 'İşlem başarılı', int $kod = 200): void {
    http_response_code($kod);
    echo json_encode([
        'basari' => true,
        'mesaj'  => $mesaj,
        'veri'   => $veri,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Hata yanıtı döndür
 */
function hataYanit(string $mesaj, int $kod = 400): void {
    http_response_code($kod);
    echo json_encode([
        'basari' => false,
        'mesaj'  => $mesaj,
        'veri'   => null,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * İstek gövdesindeki JSON verisini al
 */
function istekVerisiAl(): array {
    $govde = file_get_contents('php://input');
    if (empty($govde)) {
        return [];
    }
    $veri = json_decode($govde, true);
    return is_array($veri) ? $veri : [];
}

/**
 * Authorization başlığından token al
 */
function tokenAl(): ?string {
    $basliklar = getallheaders();

    // Authorization: Bearer TOKEN
    if (!empty($basliklar['Authorization'])) {
        $parcalar = explode(' ', $basliklar['Authorization'], 2);
        if (count($parcalar) === 2 && $parcalar[0] === 'Bearer') {
            return trim($parcalar[1]);
        }
    }

    // Alternatif: X-Auth-Token başlığı
    if (!empty($basliklar['X-Auth-Token'])) {
        return trim($basliklar['X-Auth-Token']);
    }

    return null;
}

/**
 * Token ile kullanıcıyı doğrula
 * Geçersiz veya süresi dolmuş token varsa hata döndürür
 */
function kullaniciDogrula(): array {
    $token = tokenAl();

    if (!$token) {
        hataYanit('Kimlik doğrulama gerekli. Lütfen giriş yapın.', 401);
    }

    $pdo = baglan();
    $sorgu = $pdo->prepare(
        'SELECT o.kullanici_id, o.son_kullanim, k.ad_soyad, k.email, k.rol, k.ogrenci_no
         FROM oturumlar o
         JOIN kullanicilar k ON k.id = o.kullanici_id
         WHERE o.token = ? AND o.son_kullanim > NOW()'
    );
    $sorgu->execute([$token]);
    $kullanici = $sorgu->fetch();

    if (!$kullanici) {
        hataYanit('Oturum süresi dolmuş veya geçersiz token. Lütfen tekrar giriş yapın.', 401);
    }

    // Token süresini uzat (her istekte 7 gün yenile)
    $yeniSure = date('Y-m-d H:i:s', time() + TOKEN_GECERLILIK);
    $pdo->prepare('UPDATE oturumlar SET son_kullanim = ? WHERE token = ?')
        ->execute([$yeniSure, $token]);

    return [
        'id'         => $kullanici['kullanici_id'],
        'ad_soyad'   => $kullanici['ad_soyad'],
        'email'      => $kullanici['email'],
        'rol'        => $kullanici['rol'],
        'ogrenci_no' => $kullanici['ogrenci_no'],
    ];
}

/**
 * Admin yetkisini kontrol et
 */
function adminKontrol(): array {
    $kullanici = kullaniciDogrula();
    if ($kullanici['rol'] !== 'admin') {
        hataYanit('Bu işlem için yönetici yetkisi gereklidir.', 403);
    }
    return $kullanici;
}

/**
 * Sayfa parametresini al (pagination için)
 */
function sayfaAl(): int {
    return max(1, (int)($_GET['sayfa'] ?? 1));
}

/**
 * Güvenli integer dönüşümü
 */
function guvenliInt(mixed $deger): int {
    return (int) filter_var($deger, FILTER_SANITIZE_NUMBER_INT);
}

/**
 * Boş alan kontrolü
 */
function bosKontrol(array $veri, array $alanlar): void {
    foreach ($alanlar as $alan) {
        if (!isset($veri[$alan]) || trim((string)$veri[$alan]) === '') {
            hataYanit("'$alan' alanı boş bırakılamaz.");
        }
    }
}
