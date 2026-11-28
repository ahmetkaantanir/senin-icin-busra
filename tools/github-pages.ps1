param([ValidateSet('Inspect','Create','Enable','Secure','Status')][string]$Action = 'Inspect')
$ErrorActionPreference = 'Stop'
$owner = 'ahmetkaantanir'
$repo = 'senin-icin-busra'
$env:GIT_TERMINAL_PROMPT = '0'
$env:GCM_INTERACTIVE = 'Never'
# Retrieve the authorized account credential directly into process memory.
# Never print, persist, or pass the password through command arguments.
$request = "protocol=https`nhost=github.com`nusername=$owner`n`n"
$credentialOutput = $request | & git -c credential.interactive=never credential fill
if ($LASTEXITCODE -ne 0) { throw 'GitHub credential is unavailable. Sign in with Git Credential Manager.' }
$credential = @{}
foreach ($line in $credentialOutput) { $parts = $line -split '=',2; if ($parts.Count -eq 2) { $credential[$parts[0]] = $parts[1] } }
if (!$credential['password']) { throw 'GitHub credential is unavailable.' }
$headers = @{ Authorization = 'Bearer ' + $credential['password']; Accept = 'application/vnd.github+json'; 'X-GitHub-Api-Version' = '2022-11-28'; 'User-Agent' = 'Senin-Icin-Busra-Pages-Setup' }
$credentialOutput = $null
$credential.Clear()
function Api([string]$Method,[string]$Path,$Body = $null) {
  $arguments = @{ Method=$Method; Uri=('https://api.github.com' + $Path); Headers=$headers; ErrorAction='Stop' }
  if ($null -ne $Body) { $arguments.ContentType='application/json'; $arguments.Body=[Text.Encoding]::UTF8.GetBytes(($Body | ConvertTo-Json -Depth 8)) }
  Invoke-RestMethod @arguments
}
try {
  $profile = Api 'GET' '/user'
  if ($profile.login -ne $owner) { throw 'The authenticated GitHub account does not match the project owner.' }
  $repository = $null
  try { $repository = Api 'GET' "/repos/$owner/$repo" }
  catch { if ([int]$_.Exception.Response.StatusCode -ne 404) { throw } }
  if ($Action -eq 'Inspect') { @{login=$profile.login;exists=($null -ne $repository);url=$repository.html_url;size=$repository.size;defaultBranch=$repository.default_branch} | ConvertTo-Json -Compress; return }
  if ($Action -eq 'Create') {
    if ($null -ne $repository) { throw 'The repository already exists. Inspect its contents before changing it.' }
    $created = Api 'POST' '/user/repos' @{name=$repo;description='Senin Icin Busra - interaktif romantik hikaye';private=$false;auto_init=$false;has_issues=$false;has_wiki=$false;has_projects=$false}
    @{created=$true;url=$created.html_url;private=$created.private} | ConvertTo-Json -Compress; return
  }
  if ($null -eq $repository) { throw 'Create the repository and push the source before enabling Pages.' }
  if ($Action -eq 'Enable') {
    $pages = $null
    try { $pages = Api 'GET' "/repos/$owner/$repo/pages" }
    catch { if ([int]$_.Exception.Response.StatusCode -ne 404) { throw } }
    if (!$pages) { $pages = Api 'POST' "/repos/$owner/$repo/pages" @{source=@{branch='main';path='/'};build_type='legacy'} }
    @{url=$pages.html_url;status=$pages.status;source=$pages.source;httpsEnforced=$pages.https_enforced} | ConvertTo-Json -Depth 4 -Compress; return
  }
  if ($Action -eq 'Secure') {
    $null = Api 'PUT' "/repos/$owner/$repo/pages" @{https_enforced=$true}
  }
  $pages = Api 'GET' "/repos/$owner/$repo/pages"
  $build = Api 'GET' "/repos/$owner/$repo/pages/builds/latest"
  @{url=$pages.html_url;status=$pages.status;buildStatus=$build.status;commit=$build.commit;error=$build.error.message;httpsEnforced=$pages.https_enforced} | ConvertTo-Json -Compress
} catch {
  $code = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { 0 }
  # Only print the status and a generic explanation; exceptions may contain request details.
  Write-Error "GitHub operation '$Action' failed (HTTP $code). Check account authorization and repository permissions."
} finally { $headers.Clear() }
