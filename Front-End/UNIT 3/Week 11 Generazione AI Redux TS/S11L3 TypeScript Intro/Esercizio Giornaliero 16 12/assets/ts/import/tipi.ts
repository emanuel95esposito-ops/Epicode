// === Tipi condivisi fra i moduli ===

// I tre bottoni dei filtri e le due voci del menu a tendina
export type Filtro = "tutti" | "letti" | "da-leggere";
export type Ordinamento = "titolo" | "anno";
export type Formato = "cartaceo" | "digitale" | "audio";

// Un risultato di Open Library: del JSON ci servono solo questi campi
export interface OpenLibraryDoc {
    key: string;
    title: string;
    author_name?: string[];
    first_publish_year?: number;
}

export interface RicercaOpenLibrary {
    docs: OpenLibraryDoc[];
}