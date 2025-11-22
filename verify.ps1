# verify.ps1
$env:Path += ";C:\Ruby33\bin"
Start-Process -FilePath "ruby" -ArgumentList "bin/rails server -p 3000" -WorkingDirectory "c:\Users\bjk-6\.gemini\antigravity\playground\scalar-cosmos\appointment_system" -WindowStyle Hidden

Start-Sleep -Seconds 10

Write-Host "Testing GET /doctors/available..."
$response = Invoke-RestMethod -Uri "http://localhost:3000/doctors/available" -Method Get
$response | ConvertTo-Json -Depth 2

Write-Host "`nTesting POST /appointments..."
$body = @{
    appointment = @{
        doctor_id = 1
        patient_name = "John Doe"
        appointment_time = "2025-11-22T10:00:00Z"
    }
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/appointments" -Method Post -Body $body -ContentType "application/json"
$response | ConvertTo-Json -Depth 2

Stop-Process -Name "ruby" -Force -ErrorAction SilentlyContinue
