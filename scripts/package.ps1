$ErrorActionPreference = 'Stop'
$root = (Get-Location).Path
foreach ($edition in 'Windows','Complete') {
  $zip = Join-Path $root "Museum-Edition02-$edition.zip"
  $list = @('dist','serve.mjs','启动博物馆.cmd','START.txt')
  if ($edition -eq 'Complete') { $list += @('src','scripts','public','docs','captures','review','tsconfig.json','index.html','package.json','package-lock.json','README.md') }
  $archive = [System.IO.Compression.ZipFile]::Open($zip,[System.IO.Compression.ZipArchiveMode]::Create,[Text.Encoding]::UTF8)
  try {
    foreach($item in $list){
      foreach($file in Get-ChildItem -LiteralPath $item -File -Recurse){
        $key = [IO.Path]::GetRelativePath($root,$file.FullName).Replace('\','/')
        $level = if($file.Extension -in '.jpg','.png','.mp4'){[IO.Compression.CompressionLevel]::NoCompression}else{[IO.Compression.CompressionLevel]::Fastest}
        [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive,$file.FullName,$key,$level)
      }
    }
  } finally { $archive.Dispose() }
  $r=[IO.Compression.ZipFile]::OpenRead($zip)
  try {
    foreach($entry in $r.Entries) {
      if ($entry.Length -ne (Get-Item -LiteralPath $entry.FullName).Length) { throw $entry.FullName }
      if($entry.FullName -match '(^dist/|\.mp4$|\.cmd$|^review/index.html$)'){
        $stream=$entry.Open()
        try { if((Get-FileHash -InputStream $stream).Hash -ne (Get-FileHash -LiteralPath $entry.FullName).Hash){throw $entry.FullName} } finally { $stream.Dispose() }
      }
    }
    Write-Output "$edition $($r.Entries.Count) entries"
  } finally { $r.Dispose() }
}
