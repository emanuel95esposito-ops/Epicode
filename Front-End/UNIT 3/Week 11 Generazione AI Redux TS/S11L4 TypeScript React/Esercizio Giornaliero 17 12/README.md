# Spaceflight News — React con TypeScript

Esercizio della **Week 11 — Giorno IV di EPICODE**: un'applicazione React scritta
interamente in TypeScript, con una pagina di elenco e una di dettaglio che
leggono i dati dalla [Spaceflight News API](https://api.spaceflightnewsapi.net/v4/docs/)
indicata dal docente.

## La traccia

> Creare un'applicazione web in React utilizzando il linguaggio TypeScript.
>
> 1. Creazione di una pagina principale utilizzando componenti React in TS.
> 2. Creazione di una pagina dettaglio, in cui vengono recuperate e mostrate
>    informazioni dinamiche.

## Funzionalità

**Richieste dalla traccia**

- **Pagina principale:** elenco di articoli in card Bootstrap, con immagine,
  testata, anteprima del sommario e stato di caricamento.
- **Pagina di dettaglio:** l'articolo completo recuperato per `id` dall'URL, con
  data in italiano, autori, immagine e collegamento alla fonte originale.

**Extra**

- **Ricerca** con attesa di 400 ms dall'ultimo tasto, così non parte una
  richiesta per ogni carattere.
- **Filtro per testata:** le 42 testate disponibili arrivano da `/v4/info/`,
  non sono scritte a mano.
- **Ordinamento** per data di pubblicazione o di aggiornamento, crescente o
  decrescente.
- **Caricamento progressivo:** sei articoli alla volta, con il conteggio di
  quelli mostrati sul totale disponibile in archivio.
- **Preferiti con Redux Toolkit:** salvataggio e rimozione di un articolo, con
  contatore nella navbar e pagina dedicata.
- **Tema chiaro/scuro** gestito da un secondo slice Redux, applicato con
  l'attributo `data-bs-theme` di Bootstrap 5.3.
- **Navbar fissa** in cima durante lo scorrimento e **tasto «torna su»** che
  compare dopo 400 pixel.
- **Rotta jolly:** un indirizzo inesistente porta a una pagina 404 invece che a
  una schermata bianca; un `id` inesistente mostra «Articolo non trovato».
- **Badge** con il numero di lanci ed eventi collegati all'articolo.

## Tecnologie utilizzate

- React 19.3 con TypeScript 7.0.2
- Vite 8.4.3
- React Router 8.5 (pacchetto unico, senza `react-router-dom`)
- Redux Toolkit 2.16 e React Redux 9.3
- Bootstrap 5.3.9, React Bootstrap 2.10 e React Icons 5.7
- oxlint

## Struttura del progetto

```text
Esercizio Giornaliero 17 12/
├── index.html
├── src/
│   ├── main.tsx              ← Provider, BrowserRouter, CSS di Bootstrap
│   ├── App.tsx               ← le quattro rotte e l'applicazione del tema
│   ├── api.ts                ← HttpError, getJSON<T>, chiamate all'API
│   ├── types/
│   │   └── news.ts           ← i tipi dei dati dell'API
│   ├── redux/
│   │   ├── store.ts          ← store, RootState, AppDispatch
│   │   ├── hooks.ts          ← useAppSelector, useAppDispatch
│   │   ├── savedSlice.ts     ← slice dei preferiti
│   │   └── temaSlice.ts      ← slice del tema chiaro/scuro
│   └── components/
│       ├── ArticlesList.tsx  ← elenco, ricerca, filtri, carica altri
│       ├── ArticleDetail.tsx
│       ├── Favourites.tsx
│       ├── SaveButton.tsx
│       ├── NotFound.tsx
│       └── fixedComponents/
│           ├── CustomNavbar.tsx
│           └── BackToTop.tsx
└── README.md
```

## Comandi

```bash
npm install
npm run dev      # server di sviluppo
npm run build    # tsc -b e poi la build di produzione
npm run lint     # oxlint
```

Attenzione: `npm run dev` **non controlla i tipi**, li rimuove soltanto. Il
controllo vero lo fa `tsc -b` dentro `npm run build`, quindi un progetto che
gira nel browser può comunque avere errori di tipo.

## Dove sta TypeScript

- **I dati dell'API** sono descritti in `types/news.ts`: `News` e le sue parti
  annidate, `ArticlesResponse` per l'elenco impaginato, `ApiInfo` per l'elenco
  delle testate, e `SavedNews`, derivato da `News` con `Pick` perché nei
  preferiti bastano tre campi.
- **`Ordinamento`** è un'unione dei quattro letterali ammessi da `?ordering=`,
  copiati dallo schema OpenAPI dell'API: se cambiano, si corregge una riga e il
  compilatore segnala tutti i punti da sistemare.
- **`getJSON<T>`** è generica: chi chiama dichiara la forma della risposta.
  `getArticoli()` dichiara `ArticlesResponse` perché l'elenco è impaginato,
  `getArticolo(id)` dichiara `News` perché il singolo articolo arriva senza
  involucro.
- **`FiltriArticoli`** raccoglie i parametri della ricerca in un oggetto con
  tutti i campi facoltativi, invece di una fila di argomenti posizionali.
- **`HttpError`** porta con sé il codice HTTP, così il `catch` distingue il 404
  da un errore di rete.
- **Lo stato dei componenti** è tipizzato dove l'inferenza non arriva:
  `useState<News[]>([])`, `useState<News | null>(null)` — che obbliga a gestire
  il caso «dato non ancora arrivato» — e `useState<Ordinamento>(...)`.
- **Le props** hanno la loro interfaccia: `SaveButtonProps` con `articolo`
  obbligatorio e `size` opzionale, limitato a `'sm' | 'lg'`.
- **Redux** è tipizzato come mostrato a lezione: `RootState` e `AppDispatch`
  estratti dallo store con `ReturnType<typeof store.getState>`, gli hook
  pre-tipizzati con `withTypes`, e `PayloadAction<T>` nei reducer. Aggiungendo
  il secondo slice, quello del tema, `RootState` si è aggiornato da solo.

## Scelte da segnalare

- **Il caricamento progressivo rialza il tetto**, non accumula le pagine: ogni
  click aumenta `limit` di sei e rifà la richiesta. È la soluzione più semplice e
  non produce doppioni, ma riscarica anche gli articoli già mostrati. Con
  `offset` si eviterebbe, al prezzo di gestire l'accumulo insieme ai filtri.
- **Le risposte fuori ordine sono gestite** con una variabile `annullato` e la
  funzione di pulizia degli effetti: cambiando ricerca o lasciando la pagina, la
  risposta che arriva tardi non scrive più sullo stato.
- **Niente `innerHTML` né `dangerouslySetInnerHTML`:** i sommari degli articoli
  sono inseriti come testo.

## Nota sulla versione di Vite

`vite` è fissato alla **8.4.3** senza accento circonflesso, di proposito. La
8.4.4 porta `rolldown` 1.5.1, il cui binario nativo viene bloccato da Smart App
Control di Windows («Un criterio di controllo dell'applicazione ha bloccato il
file») e impedisce l'avvio del server di sviluppo. La 8.4.3 usa `rolldown` 1.4.0,
che invece parte.

## Obiettivo didattico

Portare TypeScript dentro React: tipizzare le props, lo stato, le risposte di
un'API esterna e lo store Redux, verificando che il compilatore intercetti gli
errori che in JavaScript si scoprono solo a pagina aperta.

---

**EPICODE — Week 11 | Front-End Development**
