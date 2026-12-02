# EpiBooks

Esercizio progressivo della Settimana 9 del percorso Front-End EPICODE,
iniziato al Giorno 2.

Negozio di libri online in React: il catalogo viene generato dinamicamente
da un file JSON, con ricerca per titolo, filtro per prezzo massimo e tre
criteri di ordinamento.

## Traccia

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
│   ├── BookList.jsx        filtri, ordinamenti e griglia (componente a classe con state)
│   └── SingleBook.jsx      la singola card, riceve il libro via props
├── data/
│   └── fantasy.json        150 libri: asin, title, img, price, category
├── App.jsx
└── main.jsx

```

## Avvio

```bash
npm install
npm run dev
```