import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r25.zeitstempel.json";

/** Rezept #25 – Mie Goreng, indonesische gebratene Nudeln mit Hähnchen (serie/rezepte.md) */
export const R25: RezeptDaten = {
  id: "r25",
  nummer: 25,
  titel: "Mie Goreng",
  zeit: "15 MIN",
  zutaten: ["200 g Mie-Nudeln", "200 g Hähnchenbrust", "2 Knoblauchzehen", "2 Pak Choi", "3 EL Kecap Manis", "1 EL Sojasauce"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Mie",
  schritte: [
    {bild: "b2.jpg", wort: "Mie-Nudeln", text: "Mie-Nudeln kochen & abgießen", timer: "3 MIN", fokus: "58% 25%", zoom: [1.8, 1.95]},
    {bild: "b3.jpg", wort: "Hähnchen", text: "Hähnchen + Knoblauch scharf anbraten", timer: "4 MIN", fokus: "48% 50%", ton: "zischen"},
    {bild: "b4.jpg", wort: "Pak", text: "Pak Choi halbieren & mitbraten – Nudeln dazu", fokus: "50% 50%"},
    {bild: "b5.jpg", wort: "Esslöffel Kecap", text: "3 EL Kecap Manis + 1 EL Sojasauce drüber", fokus: "55% 45%", zoom: [1.3, 1.45]},
    {bild: "b5.jpg", wort: "Jetzt der", text: "Höchste Hitze – bis die Nudeln karamellisieren", timer: "2 MIN", fokus: "48% 58%", zoom: [1.6, 1.75], ton: "zischen"},
  ],
  finaleAb: "Speichere",
};
