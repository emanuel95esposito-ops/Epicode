# EpiBooks — componenti a funzione

Copia di `Week 9 Generazione AI React Intro/EpiBooks`, fatta per l'esercizio
della Settimana 10, Giorno 2. Il punto di partenza e' identico all'originale,
a componenti a classe: da qui i componenti vengono convertiti in funzioni con
gli hook, senza cambiare nessuna funzionalita'.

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
come prop `selected` e la cambia chiamando `onBookSelect`, `CommentArea` la
riceve come `asin` e ricarica le recensioni in `componentDidUpdate`.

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