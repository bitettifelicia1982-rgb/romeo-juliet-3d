# Romeo and Juliet: Live the Story — progetto 3D interattivo (inglese B1)

Mondo 3D esplorabile ambientato in una Verona rinascimentale stilizzata ma dettagliata:
palazzi in pietra e mattoni con finestre ad arco e persiane, tetti di tegole, torre campanaria,
fontana, piazza a ciottoli, ballo con colonne/candele/lampadario, giardino con balcone ed edera,
cella di Frate Lorenzo con libri ed erbe, porta della città e tomba dei Capuleti con statue e candele.
Texture procedurali (pietra, mattone, legno, marmo, tessuti), luci e ombre morbide, cielo al
tramonto con luna e stelle. Personaggi in abiti rinascimentali riconoscibili: Romeo, Giulietta,
Mercuzio, Tebaldo, Frate Lorenzo, Nutrice.

**Nota sul realismo:** è il massimo realismo pratico per un progetto Three.js che gira nel browser
della scuola senza installazioni: architettura e materiali sono curati e “fotografici” nelle
texture, ma i personaggi restano figure 3D stilizzate (non attori fotorealistici) e la città è una
Verona evocativa, non una scansione reale.

## Come aprirlo

Serve un piccolo server locale (i moduli JavaScript non partono bene da `file://` in tutti i browser):

```bash
cd romeo-juliet-3d
python3 -m http.server 8000
# poi apri http://localhost:8000
```

In alternativa carica la cartella su GitHub Pages (vedi sotto) e condividi il link con la classe.

## Le tre modalità

- **Explore freely** — esplora Verona con la guida-studente in terza persona.
- **Guided story** — la guida cammina da sola tra le 6 scene in ordine (Prev / Next / Pause / Exit).
- **2D accessible path** — stesse scene, letture, attività con gli oggetti e quiz senza 3D:
  accessibile da tastiera e screen reader, buon contrasto, focus visibile, rispetto di
  `prefers-reduced-motion`.

Link diretti: `?mode=guided`, `?mode=2d`, `?mode=free&scene=3` (scene da 1 a 6).

## Controlli

- **Muoversi:** joystick virtuale in basso a sinistra (trascina con dito o mouse in qualsiasi
  direzione; più sposti il pomello, più la guida cammina veloce; rilascia per fermarti).
  In alternativa su desktop restano i tasti W A S D.
- **Camera:** trascina lo sfondo (a destra) per orbitare, rotella o pinch per zoom
- **Scene:** clicca i cartelli luminosi numerati, oppure avvicinati e premi **E**
- **Leggere:** clicca i cartelli in legno (avviso del Principe, invito al ballo, parole di
  Giulietta, note del Frate, decreto di esilio, iscrizione della tomba) o il pulsante “Read” nel pannello
- **Spostare oggetti:** trascina con mouse/dito gli oggetti luminosi dentro l’anello dorato

## Le 6 scene e gli oggetti

| # | Scena | Parola | Oggetto da spostare |
|---|-------|--------|--------------------|
| 1 | Verona square — la faida | **feud** | stendardo della pace → fontana |
| 2 | Capulet ball — amore a prima vista | **mask** | maschera dorata → Romeo |
| 3 | The balcony — “What’s in a name?” | **balcony** | rosa rossa → sotto il balcone |
| 4 | Friar Laurence’s cell — matrimonio segreto | **friar** | lettera → palo del messaggero |
| 5 | Street duel / exile | **exile** | chiave → porta della città (si apre) |
| 6 | The tomb — pozione e finale tragico | **potion** | candela → porta della tomba (si apre) |

Ogni scena ha: testo B1 in 5 frasi semplici, citazione breve originale di Shakespeare con
significato in B1, vocabolario (3 parole), attività con l’oggetto, lettura collegata e mini-quiz
a 3 opzioni con feedback. Rispondendo bene si colleziona la parola-badge; contatore oggetti 0/6
sempre visibile in alto.

Il trattamento delle morti (Mercuzio, Tebaldo, Romeo, Giulietta) è didattico e sobrio:
nessuna scena cruenta, duello stilizzato con spade abbassate in posa teatrale.

## Pubblicazione futura su GitHub Pages

1. Crea un repository pubblico (es. `romeo-juliet-3d`).
2. Carica **tutto il contenuto** di questa cartella nella root del repository
   (index.html, app.css, app.js, assets/, README.md).
3. Settings → Pages → Source: *Deploy from a branch*, branch `main`, cartella `/(root)`.
4. Dopo un minuto il sito è su `https://<utente>.github.io/romeo-juliet-3d/`.

Three.js è incluso localmente in `assets/lib/` (con licenza MIT): nessuna CDN, funziona anche
con rete scolastica filtrata.

## Struttura

```
index.html   schermata iniziale, HUD, pannello scena, lettore, percorso 2D
app.css      stile rinascimentale, responsive, accessibilità
app.js       contenuti B1 + mondo 3D Three.js + interazioni
assets/lib/  three.module.js locale + licenza
preview.png  anteprima
```
