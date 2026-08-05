<?php
// Smart Auto-Apply Update Script Phase 2
// Cari file .zip yang PALING BARU diupload di folder public_html
$zipFiles = glob(__DIR__ . '/*.zip');

if (empty($zipFiles)) {
    die("<h1 style='font-family:sans-serif;color:red;'>❌ Error: Tidak ditemukan file .zip update di folder public_html!</h1>");
}

// Urutkan berdasarkan filemtime terbaru
usort($zipFiles, function($a, $b) {
    return filemtime($b) - filemtime($a);
});

$latestZip = $zipFiles[0];
$zipFileName = basename($latestZip);
$zipFileTime = date('d M Y - H:i:s T', filemtime($latestZip));

$zip = new ZipArchive;
if ($zip->open($latestZip) === TRUE) {
    for ($i = 0; $i < $zip->numFiles; $i++) {
        $filename = $zip->getNameIndex($i);
        
        // Skip directories
        if (substr($filename, -1) == '/') continue;

        $targetPath = __DIR__ . '/' . $filename;
        $targetDir = dirname($targetPath);

        if (!is_dir($targetDir)) {
            @mkdir($targetDir, 0755, true);
        }

        // Hapus file lama jika ada agar ter-overwrite 100%
        if (file_exists($targetPath)) {
            @chmod($targetPath, 0777);
            @unlink($targetPath);
        }

        // Copy file dari zip
        copy('zip://' . $latestZip . '#' . $filename, $targetPath);
    }
    $zip->close();

    // Pastikan folder build/assets dan public/build/assets tersinkronisasi 100%
    if (is_dir(__DIR__ . '/public/build/assets')) {
        if (!is_dir(__DIR__ . '/build/assets')) @mkdir(__DIR__ . '/build/assets', 0755, true);
        foreach (glob(__DIR__ . '/public/build/assets/*.*') as $asset) {
            @copy($asset, __DIR__ . '/build/assets/' . basename($asset));
        }
    }
    if (file_exists(__DIR__ . '/public/build/manifest.json')) {
        @copy(__DIR__ . '/public/build/manifest.json', __DIR__ . '/build/manifest.json');
    }

    // Pastikan sw.js tercopy ke root public_html
    if (file_exists(__DIR__ . '/public/sw.js')) {
        @chmod(__DIR__ . '/sw.js', 0777);
        @unlink(__DIR__ . '/sw.js');
        @copy(__DIR__ . '/public/sw.js', __DIR__ . '/sw.js');
    }

    echo "<div style='font-family: Arial, sans-serif; padding: 30px; background: #0f172a; color: #fff; text-align: center; border-radius: 16px; border: 1px solid #334155; max-width: 600px; margin: 40px auto;'>";
    echo "<h1 style='color: #34d399; font-size: 24px; margin-top: 0;'>✅ BERHASIL MENG-UPDATE PHASE 2!</h1>";
    echo "<p style='color: #cbd5e1; font-size: 14px;'>File Zip Terbaca: <strong style='color:#38bdf8;'>{$zipFileName}</strong> ({$zipFileTime})</p>";
    echo "<p style='color: #cbd5e1; font-size: 14px; line-height: 1.6;'>Seluruh file aset JS, CSS, controller, dan Service Worker PWA telah dipaksa ter-overwrite 100%.</p>";
    echo "<p style='color: #34d399; font-weight: bold; font-size: 13px;'>Waktu Eksekusi Update: " . date('d M Y - H:i:s T') . "</p>";
    echo "</div>";
} else {
    echo "<h1>❌ GAGAL! Gagal membuka file zip update.</h1>";
}
