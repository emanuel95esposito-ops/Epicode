# EpiBooks

Esercizio della Settimana 9, Giorno 2 del percorso Front-End EPICODE.

Negozio di libri online in React: il catalogo viene generato dinamicamente
da un file JSON, con tre criteri di ordinamento.

## Traccia

1. Creare una nuova app chiamata EpiBooks
2. Installare `bootstrap` e `react-bootstrap`
3. Componenti statici per Navbar, Footer e sezione di benvenuto
4. Componente che genera la griglia di copertine con `.map()` su un file JSON
5. Tre ordinamenti tramite button: Titolo, Prezzo ascendente, Prezzo discendente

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
│   └── BookList.jsx        griglia e ordinamenti (componente a classe con state)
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