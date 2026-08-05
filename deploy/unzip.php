<?php
// Auto Unzip Script for InfinityFree
$zipFile = 'production.zip';

if (!file_exists($zipFile)) {
    die("Error: File $zipFile tidak ditemukan di folder htdocs!");
}

$zip = new ZipArchive;
$res = $zip->open($zipFile);

if ($res === TRUE) {
    $zip->extractTo(__DIR__);
    $zip->close();
    echo "<h1>✅ BERHASIL! Semua file berhasil di-extract ke htdocs.</h1>";
    echo "<p>Silakan hapus file <b>unzip.php</b> dan <b>production.zip</b> demi keamanan.</p>";
} else {
    echo "<h1>❌ GAGAL! Gagal membuka file zip. Code: " . $res . "</h1>";
}
