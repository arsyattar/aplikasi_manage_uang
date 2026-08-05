<?php
// Fix All File & Folder Permissions Recursively
function fixPerms($dir) {
    $files = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($dir, RecursiveDirectoryIterator::SKIP_DOTS),
        RecursiveIteratorIterator::SELF_FIRST
    );

    $countFiles = 0;
    $countDirs = 0;

    foreach ($files as $fileinfo) {
        if ($fileinfo->isDir()) {
            chmod($fileinfo->getRealPath(), 0755);
            $countDirs++;
        } else {
            chmod($fileinfo->getRealPath(), 0644);
            $countFiles++;
        }
    }
    echo "<h1>✅ BERHASIL MENGUBAH PERMISSION!</h1>";
    echo "<p>Diubah: $countDirs Folder (0755) & $countFiles File (0644)</p>";
}

fixPerms(__DIR__);
