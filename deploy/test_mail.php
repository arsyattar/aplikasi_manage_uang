<?php
// Diagnostic Mail Tester for Rumahweb cPanel
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Mail;

$to = $_GET['email'] ?? 'arsyattar93@gmail.com';

echo "<div style='font-family: Arial; padding: 20px; background: #0f172a; color: #fff; border-radius: 12px;'>";
echo "<h2>🔍 Testing OTP Email Delivery to: <span style='color:#38bdf8;'>$to</span></h2>";

$sentSmtp = false;
try {
    Mail::send([], [], function ($message) use ($to) {
        $message->to($to)
            ->from('no-reply@tokagehake.my.id', 'MoneyManager')
            ->subject('Test OTP MoneyManager - ' . rand(100000, 999999))
            ->html('<h3 style="color:#34d399;">Tes Kode OTP MoneyManager berhasil terkirim via Laravel Mail!</h3>');
    });
    echo "<h3 style='color:#34d399;'>✅ BERHASIL! Email SMTP terkirim tanpa error.</h3>";
    $sentSmtp = true;
} catch (\Throwable $e) {
    echo "<h3 style='color:#f43f5e;'>❌ GAGAL SMTP: " . htmlspecialchars($e->getMessage()) . "</h3>";
}

if (!$sentSmtp) {
    echo "<h4>Mencoba Fallback Native cPanel Mail...</h4>";
    $headers = "MIME-Version: 1.0\r\nContent-type:text/html;charset=UTF-8\r\nFrom: MoneyManager <no-reply@tokagehake.my.id>\r\nReply-To: no-reply@tokagehake.my.id\r\n";
    $sent = @mail($to, 'Test Native Mail MoneyManager', '<h3 style="color:#34d399;">Tes Native Mail cPanel berhasil!</h3>', $headers);
    if ($sent) {
        echo "<h3 style='color:#34d399;'>✅ BERHASIL Native cPanel Mail!</h3>";
    } else {
        echo "<h3 style='color:#f43f5e;'>❌ GAGAL Native Mail juga.</h3>";
    }
}

echo "</div>";
