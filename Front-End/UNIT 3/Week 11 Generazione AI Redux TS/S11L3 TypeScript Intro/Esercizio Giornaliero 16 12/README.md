# Mini-libreria — conversione in TypeScript

Esercizio della **Week 11 — Giorno III di EPICODE**: conversione in TypeScript di un
progetto JavaScript già esistente.

Il progetto di partenza è la **Mini-libreria** sviluppata nella Week 7 (`S7L1 - OOP`,
esercizio giornaliero) e portata avanti nei giorni successivi con JSON, API REST e
fetch: classi ed ereditarietà, persistenza in `localStorage`, ricerca su Open Library
e autenticazione su DummyJSON. Qui il comportamento non cambia: cambia il fatto che
ogni valore ha un tipo e il compilatore lo verifica.

## La traccia

> Ripassa i fondamenti di TS modificando un'applicazione JavaScript.
>
> - Recupera uno degli esercizi o il progetto settimanale della Week 7
> - Crea una copia della cartella e installa TypeScript (`npm i -D typescript`, `npx tsc --init`)
> - Crea lo scaffolding (`assets/js` e `assets/ts`)
> - Copia in `assets/ts` i file `.js`, rinominali in `.ts`, verifica gli errori e fai il refactoring
> - Avvia la compilazione con l'opzione `-w`
> - Esegui l'applicazione con Live Server e verifica il corretto funzionamento

**Scelta rispetto alla traccia:** i percorsi di compilazione stanno in `tsconfig.json`
(`rootDir` e `outDir`) invece che nei parametri da riga di comando. Il risultato è lo
stesso, ma `npx tsc -w` funziona senza dover riscrivere i percorsi ogni volta.

## Funzionalità

- **Tre classi con ereditarietà:** `Libro`, `LibroDigitale` (formato e dimensione in MB)
  e `LibroAudio` (durata in minuti), con `formato()` sovrascritto in ciascuna.
- **Aggiunta da form:** il campo dimensione o durata compare in base al formato scelto.
- **Segna come letto e rimuovi:** gestiti con *event delegation* su un unico listener.
- **Filtri e ordinamento:** tutti / letti / da leggere, per titolo o per anno.
- **Persistenza:** l'archivio viene salvato in `localStorage` e ricaricato all'avvio,
  ricostruendo le istanze delle classi con `fromJSON()`.
- **Ricerca su Open Library:** con *debounce*, aggiunta del libro trovato all'archivio
  e scheda dei dettagli dell'opera. L'ultima ricerca viene ricordata.
- **Esportazione JSON:** generata con `Blob` e `URL.createObjectURL()`.
- **Area riservata:** login su DummyJSON, token in `localStorage`, profilo utente e
  logout. Alla scadenza del token l'applicazione torna da sola al form di accesso.
- **Niente `innerHTML`:** il DOM è costruito con `createElement()`, `textContent` e
  `replaceChildren()`.

## Tecnologie utilizzate

- TypeScript 7.0.2
- JavaScript ES2022 (moduli nativi)
- HTML5 e Bootstrap 5.3.9
- DOM API, Fetch API, localStorage
- Open Library API e DummyJSON

## Struttura del progetto

```text
Esercizio Giornaliero 16 12/
├── index.html
├── tsconfig.json
├── package.json
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── ts/                  ← sorgente
│   │   ├── script.ts
│   │   ├── import/
│   │   │   ├── classes.ts
│   │   │   ├── functions.ts
│   │   │   ├── render.ts
│   │   │   └── tipi.ts
│   │   └── auth/
│   │       └── auth.ts
│   └── js/                  ← generato da tsc, non va modificato a mano
└── README.md
```

## Compilazione

Dalla cartella del progetto:

```bash
npm install          # installa TypeScript
npx tsc              # compila una volta
npx tsc -w           # ricompila a ogni salvataggio
npx tsc --noEmit     # controlla i tipi senza generare nulla
```

La pagina si apre con Live Server e carica `assets/js/script.js` come modulo.

## Che cosa è stato tipizzato

Il file nuovo è `tipi.ts`, che raccoglie i tipi condivisi fra i moduli:

- **Unioni di letterali** per i valori che possono assumere solo poche forme:
  `Filtro` (`"tutti" | "letti" | "da-leggere"`), `Ordinamento`, `Formato`. Un refuso
  in un filtro adesso è un errore di compilazione, non un comportamento silenzioso.
- **Interfacce per i dati esterni:** `OpenLibraryDoc` e `RicercaOpenLibrary` descrivono
  solo i campi effettivamente usati della risposta di Open Library; `Utente` e
  `RispostaLogin` (che la estende con il token) quelli di DummyJSON.

Due funzioni sono state rese **generiche**:

- `getJSON<T>(url, opzioni?): Promise<T>` — chi chiama dichiara la forma attesa della
  risposta, e da lì in poi i campi sono controllati.
- `creaElemento<K extends keyof HTMLElementTagNameMap>(tag, ...)` — il tipo di ritorno
  segue il nome del tag, quindi `.disabled` su un bottone o `.src` su un'immagine
  funzionano senza conversioni.

La classe **`HttpError extends Error`** sostituisce la proprietà `status` appiccicata
a mano a un errore generico: ora nel `catch` basta `err instanceof HttpError` perché
TypeScript garantisca che `status` esista.

Il `tsconfig.json` tiene attive `strict` e **`noUncheckedIndexedAccess`**, che segnala
gli accessi per indice a un array come potenzialmente `undefined`.

## Il percorso

Gli errori sono stati risolti un file alla volta, partendo da quelli più in basso
nella catena degli import:

| Dopo aver tipizzato | Errori rimasti |
| --- | --- |
| *(solo `tsconfig` e import corretti)* | 185 |
| `classes.ts` | 167 |
| `functions.ts` e `tipi.ts` | 156 |
| `render.ts` | 44 |
| `auth.ts` | 27 |
| `script.ts` | 0 |

Il salto più grosso è `render.ts`: tipizzare le costanti del DOM ha risolto da solo 31
errori in `script.ts` e 26 in `auth.ts`, senza toccarli. I tipi si propagano
all'indietro lungo gli import, quindi conviene partire dai moduli di base.

## Prova dell'area riservata

L'autenticazione usa l'anagrafica di prova di DummyJSON, non un account reale. Per
accedere: utente `emilys`, password `emilyspass`.

## Obiettivo didattico

Ripassare i fondamenti di TypeScript — inferenza, tipi personalizzati, interfacce,
generics, `unknown` nel `catch`, modalità `strict` — applicandoli a un'applicazione
già funzionante, dove i tipi servono a documentare scelte prese mesi prima.

---

**EPICODE — Week 11 | Front-End Development**