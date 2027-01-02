# Corsie di pubblicazione (02/01/2027, richiesta di Carmine: «quando dico pubblica, massimo 2-3 minuti»)

Prima ogni push ricostruiva e ricaricava tutto il sito (oltre 115.000 file), e un push nuovo annullava quello in corso: da 35 a 70 minuti, a volte due ore.
Ora ogni push su `main` passa dallo smistatore (`piano.mjs`), che confronta i file cambiati con ciò che è online e sceglie la corsia.

| Corsia | Quando | Che cosa fa |
|---|---|---|
| `niente` | note, test, strumenti | nulla |
| `programma` | `worker/`, dati letti dal Worker, file di `public/` | aggiorna il Worker e i file, senza toccare le pagine |
| `pagine` | contenuti, viste, componenti | rifà solo le pagine toccate, in ordine di importanza |
| `completa` | più di 200 contenuti nuovi insieme (una lingua, una materia) | esce tutto insieme a fine ricostruzione |

Ordine quando le pagine sono troppe (`MASSIMO_PAGINE`, funzione `importanza`): prima i contenuti modificati, poi home, prezzi, account e prenotazioni, pagine delle materie, sblocco e simulazioni, capitoli, pagine singole; italiano, inglese, altre lingue. Il resto lo fa `completa.yml`, avviata da sola; ogni notte ce n'è comunque una, che aggiorna anche ricerca, mappa del sito e indici.

## Come funziona
- **Elenco dei file online.** Cloudflare chiede a ogni versione l'elenco completo «percorso → impronta». Lo conserviamo: l'ultima ricostruzione completa è l'artefatto `stato-completo`, le modifiche veloci successive sono in `refs/corsie/stato` (`stato.mjs`). Una corsia cambia solo le sue voci e carica solo i suoi file (`cloudflare.mjs`). Se cambia solo il Worker si usa `keep_assets`.
- **File persi.** Dopo un caricamento grande Cloudflare può perdere una parte dei file senza segnalarlo. `caricaFile` ripete il controllo finché non ne manca nessuno, e non pubblica se non ci riesce. Se una corsia veloce non ha un file richiesto, lo prende dall'artefatto `sito-completo` dell'ultima ricostruzione.
- **Niente annullamenti.** Chi è partito finisce; in attesa resta l'ultimo push, che comprende i precedenti. `refs/corsie/lucchetto` evita che due pubblicazioni scrivano insieme (un blocco più vecchio di 10 minuti si toglie da solo).
- **Mai tornare indietro.** Ogni voce porta la posizione del commit in `main`: una ricostruzione completa, che dura di più, non sovrascrive pagine o programma più recenti.
- **Pagine riservate.** Il pacchetto di `wrangler deploy --dry-run --outfile` non contiene le impostazioni `assets`: senza `run_worker_first` le pagine escono senza controllo degli acquisti. È successo il 02/01/2027 alla prima attivazione, per un minuto e mezzo. Ora la versione si carica senza attivarla, si legge da Cloudflare (`raw_run_worker_first` vero, `serve_directly` falso) e solo allora va online (`pubblica` in `cloudflare.mjs`); dopo l'uscita si aprono come ospite tre schede a pagamento e, se una si legge, torna la versione precedente. **Non togliere questi controlli.** `prova-cloudflare.mjs` ricrea l'errore e verifica che venga rifiutato.
- **Controllo.** Dopo ogni uscita si aprono home, accesso, Analisi 1 e le prime pagine rifatte; se una risponde con un errore del server torna online la versione precedente e il workflow risulta fallito.
- **Archivio della teoria** (`src/lib/deposito-voci.mjs`): per conoscere gli indirizzi dei teoremi si rendeva tutta la teoria in cinque lingue a ogni build, oltre 7 minuti. Ora si rende solo quella cambiata.

## Per chi pubblica
- Push o merge su `main`, poi si aspetta il workflow **Pubblica il sito**: quando è verde la modifica è online. Se ha avviato **Ricostruzione completa**, le pagine meno importanti arrivano con quella.
- I rami `build-pezzi/…` costruiscono tutto senza pubblicare. Servono solo per modifiche alla build o a tutte le pagine: per testi, Worker, PDF e singole viste non occorrono.
- Le note in `CLAUDE.md` non fanno partire nessuna costruzione.
- Nuova `migrations` in `wrangler.jsonc`: le corsie si fermano con un messaggio; va pubblicata una volta con `npx wrangler deploy` e poi serve una ricostruzione completa.
- Una pubblicazione fatta per altre strade (wrangler a mano, pannello) viene riconosciuta: la corsia si ferma e avvia la ricostruzione completa.
- Dopo un ritorno indietro, l'avvio a mano di **Pubblica il sito** rimette online l'ultimo sito conosciuto con il programma di `main`, senza ricostruire le pagine.
- Prova del motore su un Worker temporaneo, senza toccare il sito: `node scripts/corsie/prova-cloudflare.mjs` (servono le chiavi, quindi da GitHub Actions). `confronta.mjs` confronta le pagine di una corsia con quelle di una ricostruzione completa.
