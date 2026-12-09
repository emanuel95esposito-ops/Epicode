# EpiBooks — componenti a funzione

Copia di `Week 9 Generazione AI React Intro/EpiBooks`, fatta per l'esercizio
della Settimana 10, Giorno 2. Il punto di partenza era identico all'originale,
a componenti a classe; qui sono stati convertiti tutti in componenti a funzione
con gli hook, senza cambiare nessuna funzionalita'. L'originale a classi resta
in `Week 9`, per poter confrontare i due approcci riga per riga.

Negozio di libri online in React: il catalogo viene generato dinamicamente
da un file JSON, con ricerca per titolo, filtro per prezzo massimo e tre
criteri di ordinamento. Selezionando una copertina, le sue recensioni compaiono
nella colonna a fianco, lette da un'API remota: si possono aggiungere ed
eliminare.

## Traccia

### Giorno 2 — JSX dinamico

1. Creare una nuova app chiamata EpiBooks
2. Installare `bootstrap` e `react-bootstrap`
3. Componenti statici per Navbar, Footer e sezione di benvenuto
4. Componente che genera la griglia di copertine con `.map()` su un file JSON
5. Tre ordinamenti tramite button: Titolo, Prezzo ascendente, Prezzo discendente

### Giorno 3 — Input controllati

1. Creare componenti come funzioni e classi
2. Lavorare con le props
3. Implementare filtri in tempo reale (ricerca e filtro prezzi)
4. Utilizzo dello state

### Giorno 4 — Data fetching

1. Aggiungere all'interfaccia nuove sezioni per leggere e scrivere una recensione
2. Recuperare le recensioni dei libri selezionati con una chiamata GET
3. Implementare una chiamata POST per salvare nuove recensioni (e verificare il
   token di autorizzazione)
4. EXTRA: permettere all'utente di eliminare una recensione e migliorare la UX
5. Oltre alla traccia: le recensioni si aprivano in una modale per libro; dal
   Giorno 1 della Settimana 10 stanno in una colonna sempre visibile.

### Settimana 10, Giorno 1 — Aggiornamento dei componenti

1. Lasciare sempre visibile la sezione delle recensioni
2. Usare l'id del libro selezionato per recuperare dinamicamente le nuove
   recensioni tramite `componentDidUpdate`
3. Usare l'id per continuare a salvare correttamente le nuove recensioni

### Settimana 10, Giorno 2 — React Hooks

1. Convertire ogni componente classe in un componente a funzione
2. Utilizzare i React Hooks per mantenere intatte le funzionalita' correnti
   dell'applicazione

## Stack

- React 19
- Vite 8
- Bootstrap 5.3 + React Bootstrap 2.10

## Struttura

```
src/
├── components/
│   ├── fixedComponents/    componenti statici, sempre uguali
│   │   ├── Footer.jsx
│   │   ├── Navigation.jsx
│   │   └── Welcome.jsx
│   ├── BookList.css
│   ├── BookList.jsx        filtri, ordinamenti, griglia e colonna recensioni
│   ├── CommentArea.jsx     recensioni del libro selezionato: GET, POST e DELETE
│   └── SingleBook.jsx      la card di un libro, senza stato proprio
├── data/
│   ├── api.js              URL dell'API e header di autorizzazione
│   └── fantasy.json        150 libri: asin, title, img, price, category
├── App.jsx
└── main.jsx
```

La selezione del libro vive nello stato di `BookList`: `SingleBook` la riceve
come prop `selected` e la cambia chiamando `setSelectedAsin`, `CommentArea` la
riceve come `asin` e ricarica le recensioni quando cambia.

## Hook usati

- `useState`, dieci volte: quattro in `BookList` (ordinamento, ricerca, prezzo
  massimo, libro selezionato) e sei in `CommentArea` (recensioni, caricamento,
  errore di lettura, nuova recensione, invio in corso, errore di invio). Una
  chiamata per valore e non un oggetto unico, perche' il setter degli hook
  rimpiazza lo stato invece di unirlo come faceva `setState`.
- `useEffect`, una volta sola, in `CommentArea`, con dipendenza `[asin]`. Da
  solo sostituisce i tre metodi del ciclo di vita della versione a classi:
  parte al montaggio e a ogni cambio di libro (`componentDidMount` e
  `componentDidUpdate`), e la funzione che restituisce annulla la richiesta
  ancora in corso (`componentWillUnmount`).
- `key={selectedAsin}` su `CommentArea` non e' un hook, ma fa un lavoro che
  altrimenti richiederebbe dello stato: cambiando chiave React ricostruisce il
  componente da zero, quindi al cambio di libro il form riparte vuoto.

I valori che si ricavano da altri non stanno nello stato e si calcolano a ogni
render: l'elenco filtrato, quello ordinato, il bordo della card selezionata e
l'avviso del token mancante.

## Configurazione

Le recensioni arrivano dall'API del corso, che richiede un token personale.
Copia `.env.example` in `.env` e incolla il tuo token:

```
VITE_API_TOKEN=il-tuo-token
```

`.env` è escluso dal versionamento: il token non va mai committato. Vite legge
il file solo all'avvio, quindi dopo averlo modificato riavvia `npm run dev`.

## Avvio

```bash
npm install
npm run dev
```