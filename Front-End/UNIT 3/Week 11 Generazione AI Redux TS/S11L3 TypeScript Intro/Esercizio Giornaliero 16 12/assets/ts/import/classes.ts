// === Classi dei libri ===

// La forma di un libro salvato in localStorage o esportato in JSON:
// l'id puo' mancare (libro nuovo) e i due campi delle sottoclassi sono opzionali
export interface LibroJSON {
    id?: string;
    titolo: string;
    autore: string;
    anno: number;
    letto?: boolean;
    dimensioneMb?: number;
    durataMinuti?: number;
}

export class Libro {
    #id: string;
    titolo: string;
    autore: string;
    anno: number;
    letto = false;

    constructor(_titolo: string, _autore: string, _anno: number) {
        this.#id = crypto.randomUUID();
        this.titolo = _titolo;
        this.autore = _autore;
        this.anno = _anno;
    }

    getId(): string {
        return this.#id;
    }

    segnaComeLetto(): void {
        this.letto = true;
    }

    formato(): string {
        return "cartaceo";
    }

    toJSON(): LibroJSON {
        return {
            ...this,
            id: this.#id
        };
    }

    // In un metodo statico this e' il costruttore della classe su cui lo chiami:
    // qui dichiariamo che deve accettare anche il quarto argomento delle sottoclassi
    static fromJSON(
        this: new (titolo: string, autore: string, anno: number, extra?: number) => Libro,
        dati: LibroJSON
    ): Libro {
        const libro = new this(
            dati.titolo,
            dati.autore,
            dati.anno,
            dati.dimensioneMb ?? dati.durataMinuti
        );

        if (dati.id) {
            libro.#id = dati.id;
        }

        libro.letto = dati.letto === true;

        return libro;
    }

    static daStringa(s: string): Libro {
        // split puo' restituire meno di tre pezzi: i valori di scorta evitano undefined
        const [titolo = "", autore = "", anno = "0"] = s.split("|");

        return new Libro(titolo, autore, Number(anno));
    }
}

export class LibroDigitale extends Libro {
    dimensioneMb: number;

    constructor(_titolo: string, _autore: string, _anno: number, _dimensioneMb: number = 0) {
        super(_titolo, _autore, _anno);
        this.dimensioneMb = _dimensioneMb;
    }

    formato(): string {
        return `digitale (${this.dimensioneMb} MB)`;
    }
}


export class LibroAudio extends Libro {
    durataMinuti: number;

    constructor(_titolo: string, _autore: string, _anno: number, _durataMinuti: number = 0) {
        super(_titolo, _autore, _anno);
        this.durataMinuti = _durataMinuti;
    }

    formato(): string {
        return `audio (${this.durataMinuti} min)`;
    }
}