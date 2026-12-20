# Romeo and Juliet: Live the Story — escape room 3D didattica (inglese B1)

Verona rinascimentale esplorabile in Three.js, ora organizzata come **escape room per studiare**:
**11 stanze in ordine cronologico**, collegate da porte numerate con titolo. In ogni stanza lo
studente esplora con il joystick, legge il testo B1 e la lettura collegata, sposta l'oggetto
luminoso nell'anello dorato e risponde al mini-quiz: solo allora la **porta della stanza
successiva si apre** (animazione + luce verde). Nessun timer e nessuna punizione; pulsante
**Hint** in ogni stanza, mappa delle stanze in alto (✓ completata, 🔒 bloccata), inventario
degli oggetti raccolti e possibilità di tornare sempre nelle stanze già sbloccate.

Scenografie dettagliate: palazzi in pietra/mattoni con finestre ad arco e persiane, tetti di
tegole, torre campanaria, fontana, piazza a ciottoli, ingresso di Casa Capuleti, ballo con
colonne/candele/lampadario, giardino con balcone ed edera, cella e giardino delle erbe di
Frate Lorenzo, camera di Giulietta con letto a baldacchino, strada del duello, porta della
città, tomba dei Capuleti e giardino della pace con statue. Texture procedurali, luci e ombre
morbide, cielo al tramonto con luna e stelle. Personaggi in abiti rinascimentali: Romeo,
Giulietta, Mercuzio, Tebaldo, Paride, Frate Lorenzo, Nutrice, Principe e i due lord.

**Nota sul realismo:** massimo realismo pratico per Three.js nel browser scolastico senza
installazioni; personaggi stilizzati (non attori fotorealistici) e Verona evocativa, non una
scansione reale. Le morti sono trattate in modo didattico e sobrio, senza gore.

## Come aprirlo

Serve un piccolo server locale (i moduli JavaScript non partono bene da `file://` in tutti i browser):

```bash
cd romeo-juliet-3d
python3 -m http.server 8000
# poi apri http://localhost:8000
```

Oppure carica la cartella su GitHub Pages e condividi il link con la classe.

## Le tre modalità

- **Explore freely** — esplora le stanze sbloccate con la guida-studente in terza persona;
  clicca una porta aperta (o la mappa in alto) per passare alla stanza successiva/precedente.
- **Guided story** — la guida cammina tra le stanze in ordine cronologico
  (Prev / Next / Pause / Exit); Next resta bloccato finché la stanza corrente non è completata.
- **2D accessible path** — stesse 11 stanze senza 3D: schede bloccate finché la stanza
  precedente non è completata, attività oggetto a click, hint, letture e quiz;
  accessibile da tastiera e screen reader, focus visibile, `prefers-reduced-motion`.

Link diretti: `?mode=guided`, `?mode=2d`, `?mode=free&room=4`
(stanze da 1 a 11; il link diretto sblocca fino a quella stanza, utile per l'insegnante).

## Controlli

- **Muoversi:** joystick virtuale grande in basso a sinistra (dito o mouse, direzione
  libera, risposta immediata e velocità proporzionale; rilascia per fermarti). La camera
  resta vicina e bassa dietro la guida, che si vede grande in basso al centro-sinistra,
  vicino al joystick. Su desktop alternativa W A S D. Niente frecce touch.
- **Poche etichette:** nomi di personaggi, oggetti, porte e stanze compaiono solo quando
  la guida è vicina; in alto restano solo “Room X / 11” e la mappa compatta delle stanze.
- **Camera:** trascina lo sfondo per orbitare, rotella o pinch per zoom.
- **Stanze:** avvicinati al cartello e premi **E**, clicca il cartello, la porta o la mappa.
- **Leggere:** clicca i cartelli in legno o il pulsante “Read” nel pannello.
- **Enigmi:** trascina l'oggetto luminoso nell'anello dorato, poi rispondi al quiz.
  Se sei bloccato, usa **💡 Hint**: nessun punteggio perso.

## Le 11 stanze cronologiche

| # | Stanza | Parola | Enigma / oggetto |
|---|--------|--------|------------------|
| 1 | Verona Square — la faida | **feud** | stendardo della pace → fontana |
| 2 | Capulet House — l'invito | **invitation** | biglietto d'invito → porta Capuleti |
| 3 | The Ball — amore a prima vista | **mask** | maschera dorata → Romeo |
| 4 | The Balcony — “What's in a name?” | **balcony** | rosa rossa → sotto il balcone |
| 5 | Friar Laurence's Cell — matrimonio segreto | **friar** | anello nuziale → Frate |
| 6 | The Street Duel | **duel** | spada caduta → anello della pace |
| 7 | Exile to Mantua | **exile** | chiave → porta della città (si apre) |
| 8 | Juliet's Room — Paride | **pressure** | anello di Paride → cofanetto |
| 9 | The Friar's Plan | **letter** | lettera → palo del messaggero |
| 10 | The Tomb — pozione e finale | **potion** | candela → porta della tomba (si apre) |
| 11 | Epilogue — Peace, Too Late | **peace** | ramo d'ulivo → tra le statue |

Ogni stanza ha: testo B1 in 5 frasi semplici, citazione breve originale di Shakespeare con
significato in B1, vocabolario (3 parole), lettura collegata, enigma con oggetto, hint e
mini-quiz a 3 opzioni con feedback gentile. Oggetto + quiz completati = porta successiva aperta,
parola-badge e oggetto in inventario. Indicatore “Room X of 11” sempre visibile.

## Pubblicazione su GitHub Pages

1. Repository pubblico (es. `romeo-juliet-3d`).
2. Carica **tutto il contenuto** di questa cartella nella root
   (index.html, app.css, app.js, assets/, README.md, preview.png).
3. Settings → Pages → *Deploy from a branch*, branch `main`, cartella `/(root)`.
4. Dopo un minuto: `https://<utente>.github.io/romeo-juliet-3d/`.

Three.js è incluso localmente in `assets/lib/` (licenza MIT): nessuna CDN.

## Struttura

```
index.html   schermata iniziale, HUD, mappa stanze, pannello, lettore, percorso 2D
app.css      stile rinascimentale, responsive, accessibilità
app.js       contenuti B1 + mondo 3D Three.js + porte/enigmi/interazioni
assets/lib/  three.module.js locale + licenza
preview.png  anteprima
```
