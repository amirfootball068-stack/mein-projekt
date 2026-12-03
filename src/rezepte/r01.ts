import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r01.zeitstempel.json";

/** Rezept #1 – Gochujang-Butter-Nudeln (serie/rezepte.md) */
export const R01: RezeptDaten = {
  id: "r01",
  nummer: 1,
  titel: "Gochujang-Butter-Nudeln",
  zeit: "10 MIN",
  zutaten: ["1 Portion Ramen-Nudeln", "1 EL Butter", "2 Knoblauchzehen", "1 EL Gochujang", "1 TL Honig", "1 Frühlingszwiebel"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "10 Minuten",
  schritte: [
    {bild: "b2.jpg", wort: "Ramen-Nudeln", text: "Nudeln kochen – etwas Nudelwasser aufheben", timer: "3 MIN", fokus: "48% 22%", zoom: [1.6, 1.8], ton: "tropfen"},
    {bild: "b3.jpg", wort: "Butter", text: "Butter + Knoblauch anbraten", timer: "1 MIN", fokus: "45% 50%", ton: "zischen"},
    {bild: "b4.jpg", wort: "Jetzt das", text: "Das Geheimnis: Gochujang + Honig", fokus: "45% 50%"},
    {bild: "b5.jpg", wort: "Nudeln rein", text: "Nudeln rein & schwenken", fokus: "45% 48%", ton: "zischen"},
  ],
  finaleAb: "Scharf",
};
