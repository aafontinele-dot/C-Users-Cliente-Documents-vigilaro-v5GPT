@echo off
echo ===============================================
echo      VIGILARO STRESS TEST (Monkey Test)
echo ===============================================
echo.
echo Este script vai simular milhares de toques aleatorios
echo no app para tentar encontrar falhas (crashes).
echo.
echo REQUISITOS:
echo 1. Emulador aberto OU Celular conectado USB
echo 2. APK do Vigilaro instalado (com.agnaldoaf.vigilarocare)
echo 3. Android SDK (adb) configurado no PATH
echo.
pause

echo.
echo [1/3] Limpando logs antigos...
adb logcat -c

echo.
echo [2/3] Iniciando o Monkey Test (5000 eventos)...
echo Pressione CTRL+C para cancelar a qualquer momento.
echo.
adb shell monkey -p com.agnaldoaf.vigilarocare -v 5000 --throttle 100 --pct-touch 50 --pct-motion 20 --pct-nav 20 --pct-majornav 10 --ignore-crashes --ignore-timeouts --monitor-native-crashes > monkey_results.txt

echo.
echo [3/3] Salvando logs de erro...
adb logcat -d *:E > crash_logs.txt

echo.
echo ===============================================
echo               TESTE FINALIZADO
echo ===============================================
echo.
echo Resultados salvos em:
echo - monkey_results.txt (Relatorio do teste)
echo - crash_logs.txt (Erros encontrados)
echo.
pause
