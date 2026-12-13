import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r17.zeitstempel.json";

export const R17: RezeptDaten = {
  id: "r17",
  nummer: 17,
  titel: "Cacio e Pepe",
  zeit: "12 MIN",
  zutaten: ["200 g Spaghetti", "60 g Pecorino", "1 TL schwarzer Pfeffer", "1 EL Butter", "Salz"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b2.jpg",
  zutatenBild: "b3.jpg",
  zutatenAb: "Pasta aus",
  schritte: [
    {bild: "b5.jpg", wort: "Spaghetti in", text: "Spaghetti in wenig Salzwasser kochen – 1 Tasse Nudelwasser aufheben", timer: "9 MIN", fokus: "40% 45%"},
    {bild: "b4.jpg", wort: "Einen Teelöffel", text: "1 TL Pfeffer in der Pfanne kurz anrösten", fokus: "25% 45%", zoom: [1.6, 1.75], ton: "zischen"},
    {bild: "b4.jpg", wort: "60 Gramm", text: "Pecorino + Nudelwasser zur Paste verrühren", fokus: "75% 42%", zoom: [1.6, 1.75]},
    {bild: "b1.jpg", wort: "Jetzt der", text: "Pfanne vom Herd! Nudeln, Käsepaste & Butter – schnell schwenken", fokus: "50% 50%"},
  ],
  finaleAb: "Speichere",
};
