param(
    [string]$BaseUrl = "http://localhost:8080",
    [string]$AdminEmail,
    [string]$AdminPassword
)

$ErrorActionPreference = 'Stop'

function Read-Required([string]$Prompt) {
    $value = Read-Host $Prompt
    if ([string]::IsNullOrWhiteSpace($value)) { throw "$Prompt is required." }
    return $value
}

function Read-Secret([string]$Prompt) {
    $secure = Read-Host $Prompt -AsSecureString
    $pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    try {
        return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer)
    } finally {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer)
    }
}

function Invoke-Api([string]$Method, [string]$Uri, [object]$Body = $null, [string]$Token = $null) {
    $headers = @{}
    if ($Token) { $headers.Authorization = "Bearer $Token" }
    $params = @{ Method = $Method; Uri = $Uri; Headers = $headers; ContentType = 'application/json' }
    if ($null -ne $Body) { $params.Body = ($Body | ConvertTo-Json -Depth 10) }
    return Invoke-RestMethod @params
}

if (-not $AdminEmail) { $AdminEmail = Read-Required 'Admin email' }
if (-not $AdminPassword) { $AdminPassword = Read-Secret 'Admin password' }

Write-Host "SentinelAI demo seed - synthetic defensive data only" -ForegroundColor Cyan
Write-Host "API: $BaseUrl"

$login = Invoke-Api POST "$BaseUrl/api/v1/auth/login" @{ email = $AdminEmail; password = $AdminPassword }
$token = $login.accessToken
if (-not $token) { throw 'Login succeeded without an access token.' }

$asset = Invoke-Api POST "$BaseUrl/api/v1/assets" @{
    name = 'Demo Production Web Server'; hostname = 'demo-web-01'; ipAddress = '10.10.20.15'; environment = 'demo'; active = $true
} $token

$app = Invoke-Api POST "$BaseUrl/api/v1/applications" @{
    name = 'Sentinel Demo API'; version = '1.0.0'; environment = 'demo'; assetId = $asset.id; active = $true
} $token

$source = Invoke-Api POST "$BaseUrl/api/v1/event-sources" @{
    name = 'Demo Authentication Logs'; type = 'AUTHENTICATION'; applicationId = $app.id; active = $true
} $token

$base = [DateTime]::UtcNow.AddMinutes(-30)
for ($i = 0; $i -lt 25; $i++) {
    $eventTime = $base.AddMinutes($i)
    $event = @{
        eventSourceId = $source.id
        eventType = 'login_success'
        severity = 'INFO'
        timestamp = $eventTime.ToString('o')
        sourceIp = "10.10.1.$(($i % 20) + 10)"
        username = "demo-user-$($i % 5)"
        message = 'Normal successful authentication for demo baseline.'
        metadata = (@{ result = 'success'; demo = $true; sequence = $i } | ConvertTo-Json -Compress)
    }
    Invoke-Api POST "$BaseUrl/api/v1/events" $event $token | Out-Null
}

Write-Host 'Baseline events created: 25' -ForegroundColor Green

$train = Invoke-Api POST "$BaseUrl/api/v1/detections/ai/train" @{ sampleSize = 25 } $token
Write-Host "AI model trained: $($train.modelVersion), samples=$($train.samples)" -ForegroundColor Green

# Five failed logins from one source deliberately trigger AUTH_BRUTE_FORCE.
for ($i = 0; $i -lt 5; $i++) {
    $failed = @{
        eventSourceId = $source.id
        eventType = 'login_failed'
        severity = 'HIGH'
        timestamp = [DateTime]::UtcNow.AddSeconds($i).ToString('o')
        sourceIp = '203.0.113.77'
        username = 'admin'
        message = 'Failed authentication attempt against privileged account.'
        metadata = (@{ result = 'failure'; demo = $true; sequence = $i } | ConvertTo-Json -Compress)
    }
    Invoke-Api POST "$BaseUrl/api/v1/events" $failed $token | Out-Null
}
Write-Host 'Brute-force trigger events created: 5' -ForegroundColor Yellow

# Critical privilege event deliberately matches PRIVILEGE_ESCALATION and creates the incident path.
$suspicious = @{
    eventSourceId = $source.id
    eventType = 'privilege_escalation'
    severity = 'CRITICAL'
    timestamp = [DateTime]::UtcNow.ToString('o')
    sourceIp = '203.0.113.77'
    username = 'admin'
    message = 'User added to administrator group after repeated failed authentication attempts.'
    metadata = (@{ failedAttempts = 5; privileged = $true; unusualSource = $true; demo = $true } | ConvertTo-Json -Compress)
}
$incidentEvent = Invoke-Api POST "$BaseUrl/api/v1/events" $suspicious $token
Write-Host "Suspicious event created: $($incidentEvent.id)" -ForegroundColor Yellow

$rules = Invoke-Api GET "$BaseUrl/api/v1/detections/rules/event/$($incidentEvent.id)?page=0&size=10" $null $token
if (-not $rules.content -or $rules.content.Count -lt 1) {
    throw 'Expected at least one deterministic rule detection for the synthetic critical event.'
}

$ai = Invoke-Api GET "$BaseUrl/api/v1/detections/ai/event/$($incidentEvent.id)" $null $token
if ($ai.status -ne 'SCORED' -or $null -eq $ai.anomalyScore) {
    throw "Expected a completed AI anomaly score; received status '$($ai.status)'."
}

$risk = Invoke-Api GET "$BaseUrl/api/v1/risk-scores/event/$($incidentEvent.id)" $null $token
if ($risk.level -ne 'CRITICAL' -or $risk.score -lt 75) {
    throw "Expected a CRITICAL risk score of at least 75; received $($risk.level) / $($risk.score)."
}

$alerts = Invoke-Api GET "$BaseUrl/api/v1/alerts?page=0&size=10" $null $token
$alert = $alerts.content | Where-Object { $_.eventId -eq $incidentEvent.id } | Select-Object -First 1
if (-not $alert) { throw 'No alert was generated for the synthetic critical event.' }
if (-not $alert.incidentId) { throw 'The critical alert did not create its expected incident.' }

Write-Host "Rule detections: $($rules.content.Count)" -ForegroundColor Green
Write-Host "AI model: $($ai.modelVersion), anomaly score=$($ai.anomalyScore), status=$($ai.status)" -ForegroundColor Green
Write-Host "Risk: $($risk.level), score=$($risk.score), AI available=$($risk.aiAvailable)" -ForegroundColor Green
Write-Host "Alert: $($alert.id), risk=$($alert.riskLevel), status=$($alert.status)" -ForegroundColor Yellow
Write-Host "Incident auto-created: $($alert.incidentId)" -ForegroundColor Magenta

Write-Host ''
Write-Host 'Demo seed and pipeline assertions completed. All generated records are synthetic.' -ForegroundColor Green
Write-Host "Dashboard: http://localhost:3000"
