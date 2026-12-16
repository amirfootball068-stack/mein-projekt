import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r23.zeitstempel.json";

/** Rezept #23 – Kefta-Tajine, marokkanische Hackbällchen mit Ei (serie/rezepte.md) */
export const R23: RezeptDaten = {
  id: "r23",
  nummer: 23,
  titel: "Kefta-Tajine",
  zeit: "15 MIN",
  zutaten: ["300 g Rinder- oder Lammhack", "1 TL Kreuzkümmel", "1 TL Paprikapulver", "400 g stückige Tomaten", "2 Eier", "1 Bund Petersilie"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Kefta",
  schritte: [
    {bild: "b3.jpg", wort: "Kreuzkümmel", text: "Hack + Kreuzkümmel, Paprika, Salz & Petersilie – kleine Bällchen rollen", fokus: "50% 45%"},
    {bild: "b4.jpg", wort: "In der", text: "Rundum anbraten", timer: "4 MIN", fokus: "40% 50%", zoom: [1.6, 1.75], ton: "zischen"},
    {bild: "b4.jpg", wort: "Eine Dose", text: "Stückige Tomaten + Gewürze dazu, köcheln", timer: "5 MIN", fokus: "48% 50%"},
    {bild: "b5.jpg", wort: "Jetzt der", text: "2 Mulden, 2 Eier rein – mit Deckel stocken lassen", timer: "4 MIN", fokus: "50% 55%"},
  ],
  finaleAb: "Das Eigelb",
};
