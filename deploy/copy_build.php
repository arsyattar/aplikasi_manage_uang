<?php
// Copy build folder to public/build for Laravel Vite manifest
function copyDir($src, $dst) {
    @mkdir($dst, 0755, true);
    $dir = opendir($src);
    while (($file = readdir($dir))) {
        if ($file != '.' && $file != '..') {
            if (is_dir($src . '/' . $file)) {
                copyDir($src . '/' . $file, $dst . '/' . $file);
            } else {
                copy($src . '/' . $file, $dst . '/' . $file);
            }
        }
    }
    closedir($dir);
}

if (file_exists(__DIR__ . '/build')) {
    copyDir(__DIR__ . '/build', __DIR__ . '/public/build');
    echo "<h1>✅ BERHASIL MEMPERBAIKI VITE MANIFEST!</h1>";
} else {
    echo "<h1>Folder build tidak ditemukan di root public_html</h1>";
}
