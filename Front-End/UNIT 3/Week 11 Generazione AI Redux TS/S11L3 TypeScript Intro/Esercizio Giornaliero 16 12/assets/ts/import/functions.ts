import { Libro, LibroDigitale, LibroAudio } from "./classes.js";
import type { LibroJSON } from "./classes.js";
import { mostraSpinner, nascondiSpinner, mostraErrore, renderRisultati } from "./render.js";
import type { Filtro, Ordinamento, RicercaOpenLibrary } from "./tipi.js";

// === Chiamate HTTP ===

// Error non ha un campo status: per portarsi dietro il codice HTTP serve una classe propria
export class HttpError extends Error {
    status: number;

    constructor(status: number) {
        super(`HTTP ${status}`);
        this.status = status;
    }
}

// Generic: chi chiama dichiara che forma ha la risposta, e la riceve gia' tipizzata
export async function getJSON<T>(url: string | URL, opzioni?: RequestInit): Promise<T> {
    const risposta = await fetch(url, opzioni);

    if (!risposta.ok) {
        throw new HttpError(risposta.status);
    }

    return risposta.json() as Promise<T>;
}

// === Stato e persistenza ===

const STORAGE_KEY = "libri";

export let libri: Libro[] = caricaLibri();
export let filtroAttivo: Filtro = "tutti";
export let ordinamentoAttivo: Ordinamento = "titolo";

export function setLibri(nuovi: Libro[]): void {
    libri = nuovi;
}

export function setFiltro(nuovo: Filtro): void {
    filtroAttivo = nuovo;
}

export function setOrdinamento(nuovo: Ordinamento): void {
    ordinamentoAttivo = nuovo;
}

export function salvaLibri(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(libri));
}

export function svuotaArchivio(): void {
    libri = [];
    localStorage.removeItem(STORAGE_KEY);
}

function caricaLibri(): Libro[] {
    const dati: LibroJSON[] = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");

    return dati.map((libro) => {
        if (libro.durataMinuti !== undefined) {
            return LibroAudio.fromJSON(libro);
        }

        if (libro.dimensioneMb !== undefined) {
            return LibroDigitale.fromJSON(libro);
        }

        return Libro.fromJSON(libro);
    });
}

// === Ricerca su Open Library ===

export const RICERCA_KEY = "ultimaRicercaOpenLibrary";

let controller: AbortController | undefined;
let timeoutId: number | undefined;

export function annullaRicerca(): void {
    clearTimeout(timeoutId);
    controller?.abort();
}

export function pianificaRicerca(query: string): void {
    timeoutId = setTimeout(() => {
        localStorage.setItem(RICERCA_KEY, query);
        cerca(query);
    }, 400);
}

export async function cerca(query: string): Promise<void> {
    controller?.abort();
    controller = new AbortController();

    const { signal } = controller;

    mostraSpinner();

    const url = new URL("https://openlibrary.org/search.json");

    url.searchParams.set("q", query);
    url.searchParams.set("limit", "10");

    try {
        const dati = await getJSON<RicercaOpenLibrary>(url, { signal });

        renderRisultati(dati.docs, libri);
    } catch (err) {
        // nel catch err e' unknown: va ristretto prima di leggerne le proprieta'
        if (err instanceof Error && err.name === "AbortError") return;

        const messaggio = err instanceof Error ? err.message : "errore sconosciuto";
        mostraErrore(`Errore durante la ricerca: ${messaggio}`);
    } finally {
        if (!signal.aborted) {
            nascondiSpinner();
        }
    }
}