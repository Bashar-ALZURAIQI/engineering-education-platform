<?php
// Veritabanı yapılandırma dosyası
// Bu değerleri kendi sunucunuza göre değiştirin

define('DB_HOST', 'localhost');
define('DB_NAME', 'muhendislik_platform');
define('DB_USER', 'root');          // Veritabanı kullanıcı adınız
define('DB_PASS', '');              // Veritabanı şifreniz
define('DB_CHARSET', 'utf8mb4');

// Token geçerlilik süresi (saniye cinsinden) - 7 gün
define('TOKEN_GECERLILIK', 7 * 24 * 60 * 60);

// Uygulama kökünden gelen isteklere izin ver (CORS)
// Kendi domain adresinizi buraya yazın
define('IZIN_VERILEN_DOMAIN', '*');

/**
 * Veritabanı bağlantısı oluşturur (PDO)
 * Hata durumunda JSON formatında hata döndürür
 */
function baglan(): PDO {
    static $baglanti = null;

    // Singleton deseni - aynı istek içinde tek bağlantı
    if ($baglanti !== null) {
        return $baglanti;
    }

    $dsn = sprintf(
        'mysql:host=%s;dbname=%s;charset=%s',
        DB_HOST,
        DB_NAME,
        DB_CHARSET
    );

    $secenekler = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];

    try {
        $baglanti = new PDO($dsn, DB_USER, DB_PASS, $secenekler);
        return $baglanti;
    } catch (PDOException $e) {
        // Veritabanı bağlantı hatası
        http_response_code(500);
        echo json_encode([
            'basari' => false,
            'mesaj'  => 'Veritabanı bağlantısı kurulamadı.'
        ]);
        exit;
    }
}
