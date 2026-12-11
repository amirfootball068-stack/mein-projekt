import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r12.zeitstempel.json";

/** Rezept #12 – Smash-Burger-Tacos (serie/rezepte.md) */
export const R12: RezeptDaten = {
  id: "r12",
  nummer: 12,
  titel: "Smash-Burger-Tacos",
  zeit: "12 MIN",
  zutaten: ["2 kleine Weizentortillas", "200 g Rinderhack", "2 Scheiben Cheddar", "1 Gewürzgurke", "2 EL Mayonnaise", "1 EL Ketchup"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Der virale",
  schritte: [
    {bild: "b3.jpg", wort: "200 Gramm", text: "Hack in 2 Kugeln – hauchdünn auf die Tortilla drücken", fokus: "50% 50%"},
    {bild: "b4.jpg", wort: "Jetzt der", text: "Der Trick: Fleischseite nach unten in die Pfanne", timer: "3 MIN", fokus: "50% 50%", ton: "zischen"},
    {bild: "b5.jpg", wort: "Umdrehen", text: "Umdrehen + Cheddar drauf", timer: "1 MIN", fokus: "50% 50%"},
    {bild: "b1.jpg", wort: "Mayo mit", text: "Mayo + Ketchup, Gurke, zuklappen", fokus: "62% 45%", zoom: [1.5, 1.65]},
  ],
  finaleAb: "Speicher",
};
