import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r10.zeitstempel.json";

/** Rezept #10 – Korean Corn Cheese (serie/rezepte.md) */
export const R10: RezeptDaten = {
  id: "r10",
  nummer: 10,
  titel: "Korean Corn Cheese",
  zeit: "10 MIN",
  zutaten: ["1 Dose Mais (285 g)", "1 EL Butter", "2 EL Mayonnaise", "1 TL Zucker", "100 g geriebener Mozzarella", "1 Frühlingszwiebel"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Mais, Käse",
  schritte: [
    {bild: "b3.jpg", wort: "Butter in", text: "Butter schmelzen & Mais anbraten", timer: "2 MIN", fokus: "50% 45%", ton: "zischen"},
    {bild: "b4.jpg", wort: "2 Esslöffel", text: "Mayo + Zucker unterrühren", fokus: "45% 76%", zoom: [1.8, 1.95]},
    {bild: "b4.jpg", wort: "Jetzt der", text: "Mozzarella drüber, Deckel drauf", timer: "3 MIN", fokus: "50% 50%"},
    {bild: "b5.jpg", wort: "Frühlingszwiebeln drüber", text: "Frühlingszwiebeln drüber & direkt löffeln", fokus: "50% 45%"},
  ],
  finaleAb: "Cremig",
};
