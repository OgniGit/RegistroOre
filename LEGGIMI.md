# Registro ore - PWA

File:
- index.html              l'app
- manifest.webmanifest    dati di installazione (nome, icone, colori)
- sw.js                   service worker: fa aprire l'app anche senza rete
- icons/                  icone dell'app
- .nojekyll               (facoltativo) dice a GitHub Pages di non elaborare i file

## Pubblicazione su GitHub Pages
1. Su GitHub crea un repository (con un account gratuito di solito serve pubblico:
   nel repository c'e' solo il codice, non i tuoi dati). Esempio di nome: registro-ore
2. Add file -> Upload files, trascina tutti i file e la cartella icons e conferma (Commit).
3. Settings -> Pages -> Build and deployment -> Source: "Deploy from a branch",
   Branch: main, cartella "/ (root)" -> Save.
4. Dopo circa un minuto l'app e' su  https://TUO-UTENTE.github.io/registro-ore/
5. Apri quell'indirizzo dal telefono e INSTALLA l'app PRIMA di inserire i dati:
   - Android (Chrome): menu a tre puntini -> Installa app
   - iPhone/iPad (Safari): Condividi -> Aggiungi alla schermata Home
   - Computer (Chrome/Edge): icona di installazione nella barra degli indirizzi

## Dati
Restano solo sul dispositivo (localStorage), non vengono inviati a nessuno.
Fai backup regolari dalla scheda "Dati e backup" (l'app te lo ricorda).

## Aggiornare l'app
Sostituisci i file nel repository (Add file -> Upload files). L'app installata
prende la nuova versione al successivo avvio con la rete. I dati non vengono toccati.
Se cambi le icone o aggiungi file, cambia anche CACHE ('registro-ore-app-v1' -> v2) in sw.js.

## Attenzione
- Non cambiare nome utente GitHub, nome del repository o dominio dopo l'installazione:
  l'indirizzo cambia e l'app installata non si apre piu' (e su iPhone riparte vuota).
- Tutti i repository dello stesso utente GitHub condividono lo stesso "sito"
  (utente.github.io): per questo le chiavi dei dati hanno un nome specifico.
