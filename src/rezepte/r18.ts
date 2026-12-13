import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r18.zeitstempel.json";

/** Rezept #18 – Manakish, libanesisches Za'atar-Fladenbrot (serie/rezepte.md) */
export const R18: RezeptDaten = {
  id: "r18",
  nummer: 18,
  titel: "Manakish",
  zeit: "12 MIN",
  zutaten: ["2 Pita-Fladenbrote", "2 EL Za'atar", "3 EL Olivenöl", "50 g Feta", "1 Tomate", "Frische Minze"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Manakish",
  schritte: [
    {bild: "b3.jpg", wort: "Olivenöl", text: "Za'atar + Olivenöl zur grünen Paste verrühren", fokus: "50% 50%"},
    {bild: "b4.jpg", wort: "Die Paste", text: "Paste dick auf die Pita streichen – bis zum Rand", fokus: "50% 48%"},
    {bild: "b5.jpg", wort: "Feta drüber", text: "Feta drüber & ab in den Ofen: 200 °C", timer: "8 MIN", fokus: "48% 68%", zoom: [1.5, 1.65]},
    {bild: "b5.jpg", wort: "Jetzt der", text: "Tomate & Minze erst ganz zum Schluss drauf", fokus: "50% 30%", zoom: [1.45, 1.6]},
  ],
  finaleAb: "Knusprig",
};
