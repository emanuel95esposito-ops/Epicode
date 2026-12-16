// === Classi dei libri ===
export class Libro {
    #id;
    titolo;
    autore;
    anno;
    letto = false;
    constructor(_titolo, _autore, _anno) {
        this.#id = crypto.randomUUID();
        this.titolo = _titolo;
        this.autore = _autore;
        this.anno = _anno;
    }
    getId() {
        return this.#id;
    }
    segnaComeLetto() {
        this.letto = true;
    }
    formato() {
        return "cartaceo";
    }
    toJSON() {
        return {
            ...this,
            id: this.#id
        };
    }
    // In un metodo statico this e' il costruttore della classe su cui lo chiami:
    // qui dichiariamo che deve accettare anche il quarto argomento delle sottoclassi
    static fromJSON(dati) {
        const libro = new this(dati.titolo, dati.autore, dati.anno, dati.dimensioneMb ?? dati.durataMinuti);
        if (dati.id) {
            libro.#id = dati.id;
        }
        libro.letto = dati.letto === true;
        return libro;
    }
    static daStringa(s) {
        // split puo' restituire meno di tre pezzi: i valori di scorta evitano undefined
        const [titolo = "", autore = "", anno = "0"] = s.split("|");
        return new Libro(titolo, autore, Number(anno));
    }
}
export class LibroDigitale extends Libro {
    dimensioneMb;
    constructor(_titolo, _autore, _anno, _dimensioneMb = 0) {
        super(_titolo, _autore, _anno);
        this.dimensioneMb = _dimensioneMb;
    }
    formato() {
        return `digitale (${this.dimensioneMb} MB)`;
    }
}
export class LibroAudio extends Libro {
    durataMinuti;
    constructor(_titolo, _autore, _anno, _durataMinuti = 0) {
        super(_titolo, _autore, _anno);
        this.durataMinuti = _durataMinuti;
    }
    formato() {
        return `audio (${this.durataMinuti} min)`;
    }
}
//# sourceMappingURL=classes.js.map