import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r09.zeitstempel.json";

/** Rezept #9 – Okonomiyaki (serie/rezepte.md) */
export const R09: RezeptDaten = {
  id: "r09",
  nummer: 9,
  titel: "Okonomiyaki",
  zeit: "15 MIN",
  zutaten: ["200 g Weißkohl", "2 Eier", "4 EL Mehl", "2 Frühlingszwiebeln", "2 EL Mayonnaise", "2 EL Okonomiyaki- oder BBQ-Sauce"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Und es",
  schritte: [
    {bild: "b3.jpg", wort: "200 Gramm", text: "Kohl fein schneiden + Eier, Mehl & Frühlingszwiebeln mischen", fokus: "50% 50%"},
    {bild: "b4.jpg", wort: "Die Masse", text: "In heißes Öl & zu einem dicken Pfannkuchen drücken", fokus: "50% 50%", ton: "zischen"},
    {bild: "b4.jpg", wort: "Fünf Minuten", text: "Braten, wenden, nochmal braten", timer: "5 + 5 MIN", fokus: "48% 50%", zoom: [1.35, 1.5]},
    {bild: "b5.jpg", wort: "Jetzt das", text: "Das Beste: Sauce drauf & Mayo in Linien", fokus: "45% 50%"},
  ],
  finaleAb: "Knusprig",
};
