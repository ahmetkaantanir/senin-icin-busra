param([int]$Port = 8000)
$ErrorActionPreference = 'Stop'
$projectRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$listener = [Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Output "Local: http://localhost:$Port/"
$mimeTypes = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.svg'='image/svg+xml'; '.json'='application/json; charset=utf-8'; '.txt'='text/plain; charset=utf-8' }
try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    try {
      $relativePath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath).TrimStart('/')
      # Exercise GitHub Pages project subpaths with the exact same source.
      if ($relativePath.StartsWith('senin-icin-busra/')) { $relativePath = $relativePath.Substring(17) }
      if ([string]::IsNullOrEmpty($relativePath)) { $relativePath = 'index.html' }
      $target = [IO.Path]::GetFullPath((Join-Path $projectRoot $relativePath))
      $inside = $target.StartsWith($projectRoot + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)
      if (!$inside -or $relativePath.StartsWith('.') -or !(Test-Path -LiteralPath $target -PathType Leaf)) { $context.Response.StatusCode = 404; $bytes = [Text.Encoding]::UTF8.GetBytes('Not found') }
      else { $ext = [IO.Path]::GetExtension($target); $context.Response.ContentType = $mimeTypes[$ext]; if (!$context.Response.ContentType) { $context.Response.ContentType = 'application/octet-stream' }; $bytes = [IO.File]::ReadAllBytes($target) }
      $context.Response.ContentLength64 = $bytes.Length
      $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } catch { $context.Response.StatusCode = 500 }
    finally { $context.Response.Close() }
  }
} finally { $listener.Stop(); $listener.Close() }
