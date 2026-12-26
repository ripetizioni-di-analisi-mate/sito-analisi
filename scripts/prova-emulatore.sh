#!/usr/bin/env bash
# Installa l'app nel telefono simulato, la apre e salva le schermate dei momenti principali.
# Uso: bash scripts/prova-emulatore.sh <file.apk> <cartella delle schermate>
set -u
APK="$1"; USCITA="$2"; PACCHETTO=com.ripetizionidianalisi.app
mkdir -p "$USCITA"
scatta() { adb exec-out screencap -p > "$USCITA/$1.png"; echo "schermata: $1"; }

adb install -r "$APK" || exit 1

# Il telefono simulato appena acceso non ha ancora la rete: si aspetta che si colleghi.
sleep 45
# Niente finestre di sistema «non risponde» del telefono simulato sopra le schermate.
adb shell settings put global hide_error_dialogs 1
adb shell am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS > /dev/null 2>&1 || true
adb shell input keyevent KEYCODE_HOME; sleep 8
adb logcat -c
adb shell am start -W -n "$PACCHETTO/.MainActivity"
sleep 1; scatta 01-avvio
sleep 30; scatta 02-home
adb shell input swipe 540 1700 540 700 400; sleep 3; scatta 03-home-scorsa
adb shell input keyevent KEYCODE_MOVE_HOME; sleep 1

# Senza rete: deve comparire la pagina «Connessione assente».
adb shell am force-stop "$PACCHETTO"
adb shell svc wifi disable; adb shell svc data disable; sleep 4
adb shell am start -W -n "$PACCHETTO/.MainActivity"
sleep 10; scatta 04-senza-rete
adb shell input tap 540 1400; sleep 3; scatta 04b-riprova-senza-rete

# Torna la rete: la pagina richiesta deve ricaricarsi da sola.
adb shell svc wifi enable; adb shell svc data enable
sleep 30; scatta 05-rete-tornata

# Tema scuro del telefono: l'app resta chiara, con le icone della barra di stato leggibili.
adb shell cmd uimode night yes; sleep 4; scatta 06-telefono-in-tema-scuro
adb shell cmd uimode night no

adb shell dumpsys window | grep -E "mCurrentFocus" > "$USCITA/finestra.txt" || true
adb logcat -d -v brief | grep -E "Capacitor|RipetizioniApp|chromium|AndroidRuntime|$PACCHETTO" | tail -n 400 > "$USCITA/registro.txt" || true
echo "prova finita"
