import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r22.zeitstempel.json";

/** Rezept #22 – Kimchi-Käse-Toastie mit Käsekruste (serie/rezepte.md) */
export const R22: RezeptDaten = {
  id: "r22",
  nummer: 22,
  titel: "Kimchi-Käse-Toastie",
  zeit: "10 MIN",
  zutaten: ["4 Scheiben Toastbrot", "100 g Kimchi", "2 Scheiben Cheddar", "50 g geriebener Mozzarella", "1 EL Butter", "1 Frühlingszwiebel"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Kimchi",
  schritte: [
    {bild: "b3.jpg", wort: "Kimchi kleinschneiden", text: "Kimchi klein schneiden & gut ausdrücken", fokus: "85% 32%", zoom: [1.8, 1.95]},
    {bild: "b3.jpg", wort: "Toastbrot außen", text: "Butter außen – innen Cheddar, Kimchi & Frühlingszwiebel", fokus: "45% 48%"},
    {bild: "b4.jpg", wort: "In der", text: "Bei mittlerer Hitze braten", timer: "3 MIN / SEITE", fokus: "50% 45%", ton: "zischen"},
    {bild: "b5.jpg", wort: "Jetzt der", text: "Mozzarella rund um den Toast streuen = Käsekruste", fokus: "45% 45%", zoom: [1.4, 1.55]},
  ],
  finaleAb: "Scharf",
};
