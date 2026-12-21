import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r24.zeitstempel.json";

/** Rezept #24 – Knusprige Gnocchi mit Pesto Rosso & Burrata (serie/rezepte.md) */
export const R24: RezeptDaten = {
  id: "r24",
  nummer: 24,
  titel: "Knusprige Gnocchi",
  zeit: "12 MIN",
  zutaten: ["500 g Gnocchi", "2 EL Olivenöl", "200 g Kirschtomaten", "3 EL Pesto Rosso", "1 Burrata", "Basilikum"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Brat",
  schritte: [
    {bild: "b3.jpg", wort: "direkt aus", text: "Gnocchi direkt aus der Packung in Olivenöl braten", timer: "8 MIN", fokus: "45% 50%", ton: "zischen"},
    {bild: "b4.jpg", wort: "200 Gramm", text: "Kirschtomaten halbieren & 2 Min mitbraten", fokus: "35% 68%", zoom: [1.5, 1.65]},
    {bild: "b4.jpg", wort: "Drei Esslöffel", text: "3 EL Pesto Rosso unterrühren", fokus: "55% 50%"},
    {bild: "b5.jpg", wort: "Jetzt der", text: "Ganze Burrata in die Mitte – erst am Tisch aufreißen", fokus: "50% 50%"},
  ],
  finaleAb: "Basilikum",
};
