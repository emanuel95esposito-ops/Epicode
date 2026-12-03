# EpiBooks

Esercizio progressivo della Settimana 9 del percorso Front-End EPICODE,
iniziato al Giorno 2.

Negozio di libri online in React: il catalogo viene generato dinamicamente
da un file JSON, con ricerca per titolo, filtro per prezzo massimo e tre
criteri di ordinamento. Cliccando una copertina si apre una modale con le
recensioni del libro, lette da un'API remota, che si possono aggiungere ed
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
5. Oltre alla traccia: le recensioni si aprono in una modale per libro, invece
che in una sezione sotto la griglia.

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
│   ├── BookList.jsx        filtri, ordinamenti e griglia delle copertine
│   ├── CommentArea.jsx     recensioni del libro aperto: GET, POST e DELETE
│   └── SingleBook.jsx      la card e la modale con le sue recensioni
├── data/
│   ├── api.js              URL dell'API e header di autorizzazione
│   └── fantasy.json        150 libri: asin, title, img, price, category
├── App.jsx
└── main.jsx
```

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