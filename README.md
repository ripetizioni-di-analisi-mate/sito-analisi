# App per il cellulare di ripetizionidianalisi.com

App Android (in seguito anche iPhone) fatta con Capacitor: dentro mostra il sito
`https://ripetizionidianalisi.com`, quindi ogni miglioria del sito arriva anche nell'app senza aggiornarla.

Questo ramo (`app-android`) contiene solo l'app. Il sito sta nel ramo `main` e non viene toccato.

## Che cosa aggiunge al sito
- Icona e schermata di avvio con il logo del sito (`assets/logo.svg`).
- I link verso altri siti (Stripe per il pagamento, WhatsApp, Instagram, Meet, Drive) si aprono fuori dall'app.
- Pagina «Connessione assente» quando manca la rete (`www/senza-rete.html`), con ritorno automatico.
- Scaricamento dei PDF nella cartella Download del telefono, con la sessione dello studente.
- Tasto Indietro del telefono = pagina precedente.
- Il sito riconosce l'app dalla sigla `RipetizioniDiAnalisiApp/1.0` in fondo allo user agent.

## File principali
- `capacitor.config.json`: nome, identificativo (`com.ripetizionidianalisi.app`, non si cambia più dopo la pubblicazione), indirizzo del sito.
- `android/app/src/main/java/com/ripetizionidianalisi/app/MainActivity.java`: margini, errori di rete, scaricamenti.
- `android/app/src/main/res/`: icona (`drawable/ic_launcher_foreground.xml`), colori e temi (`values/`).
- `.github/workflows/app-android.yml`: a ogni push compila l'app di prova, la apre in un telefono simulato
  e mette file e schermate nel ramo `app-android-prova`.

## Compilare
Da questa macchina non si compila (l'SDK di Android non è raggiungibile): lo fa GitHub Actions.
In locale, con Android Studio: `npm ci`, `npx cap sync android`, poi `cd android && ./gradlew assembleDebug`.

## Chiavi
`android/app/chiave-di-prova.keystore` firma solo le versioni di prova (password pubblica `android`).
La chiave di pubblicazione per il Play Store va creata a parte e tenuta nei segreti di GitHub, mai nel repository.
