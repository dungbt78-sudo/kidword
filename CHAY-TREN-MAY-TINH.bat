@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Dua Xe Toan Hoc - may chu
echo.
echo  ===== DUA XE TOAN HOC =====
echo  Tren dien thoai (cung mang Wi-Fi voi may tinh), mo mot trong cac dia chi sau:
powershell -NoProfile -Command "Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | ForEach-Object { '     http://' + $_.IPAddress + ':8000' }"
echo.
echo  Tren chinh may tinh nay: http://localhost:8000
echo  Neu Windows hoi tuong lua (Firewall), hay chon "Allow" cho mang Private.
echo  Dong cua so nay de tat may chu.
echo.
python --version >nul 2>&1 && (python -m http.server 8000 --bind 0.0.0.0 & goto :eof)
py --version >nul 2>&1 && (py -m http.server 8000 --bind 0.0.0.0 & goto :eof)
node --version >nul 2>&1 && (npx --yes http-server -p 8000 -a 0.0.0.0 -c-1 & goto :eof)
echo  KHONG TIM THAY Python hoac Node.js tren may.
echo  Hay cai Python tai https://www.python.org/downloads/ (nho tick "Add python.exe to PATH"), roi chay lai file nay.
pause
