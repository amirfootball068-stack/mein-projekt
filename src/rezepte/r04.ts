import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r04.zeitstempel.json";

/** Rezept #4 – Churro-Toast mit Schokodip (serie/rezepte.md) */
export const R04: RezeptDaten = {
  id: "r04",
  nummer: 4,
  titel: "Churro-Toast",
  zeit: "10 MIN",
  zutaten: ["4 Scheiben Toastbrot", "2 EL Butter", "3 EL Zucker", "1 TL Zimt", "50 g Zartbitterschokolade"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "schmeckt",
  schritte: [
    {bild: "b3.jpg", wort: "Toast in", text: "Toast in dicke Streifen schneiden", fokus: "45% 50%"},
    {bild: "b4.jpg", wort: "Butter in", text: "In Butter rundum goldbraun braten", timer: "3–4 MIN", fokus: "48% 50%", ton: "zischen"},
    {bild: "b5.jpg", wort: "Zucker und", text: "In Zimtzucker wälzen", fokus: "50% 50%"},
    {bild: "b1.jpg", wort: "Jetzt der", text: "Schokolade schmelzen & eintunken", fokus: "70% 45%", zoom: [1.4, 1.55]},
  ],
  finaleAb: "Knusprig",
};
