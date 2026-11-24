# Servidor local mínimo para probar el sitio académico de HYPE DISTRICT.
# Uso (desde la raíz del repositorio):  powershell -ExecutionPolicy Bypass -File web/servir.ps1
# Luego abre http://localhost:8080/web/
# Sirve la raíz del repo porque la página de Ayuda lee las políticas de docs/politicas/.

param([int]$Puerto = 8080)

$raiz = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$tipos = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'; '.md' = 'text/markdown; charset=utf-8'; '.svg' = 'image/svg+xml'
  '.png' = 'image/png'; '.woff2' = 'font/woff2'; '.ico' = 'image/x-icon'
}

$servidor = [System.Net.HttpListener]::new()
$servidor.Prefixes.Add("http://localhost:$Puerto/")
$servidor.Start()
Write-Host "HYPE DISTRICT en http://localhost:$Puerto/web/  (Ctrl+C para detener)"

try {
  while ($servidor.IsListening) {
    $ctx = $servidor.GetContext()
    $ruta = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
    if ($ruta -eq '' ) { $ruta = 'web/' }
    if ($ruta.EndsWith('/')) { $ruta += 'index.html' }
    $archivo = [System.IO.Path]::GetFullPath((Join-Path $raiz $ruta))
    $res = $ctx.Response
    if ($archivo.StartsWith($raiz) -and (Test-Path $archivo -PathType Leaf)) {
      $bytes = [System.IO.File]::ReadAllBytes($archivo)
      $ext = [System.IO.Path]::GetExtension($archivo).ToLower()
      $res.ContentType = if ($tipos.ContainsKey($ext)) { $tipos[$ext] } else { 'application/octet-stream' }
      $res.ContentLength64 = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $res.StatusCode = 404
      $msg = [System.Text.Encoding]::UTF8.GetBytes('404 - no encontrado')
      $res.OutputStream.Write($msg, 0, $msg.Length)
    }
    $res.Close()
  }
} finally {
  $servidor.Stop()
}
