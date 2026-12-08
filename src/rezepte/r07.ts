import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r07.zeitstempel.json";

/** Rezept #7 – Japanisches Tamago-Sando (serie/rezepte.md) */
export const R07: RezeptDaten = {
  id: "r07",
  nummer: 7,
  titel: "Tamago-Sando",
  zeit: "12 MIN",
  zutaten: ["3 Eier", "2 Scheiben weiches Toastbrot", "2 EL Mayonnaise", "1 Prise Zucker", "Salz & Pfeffer"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Und in",
  schritte: [
    {bild: "b2.jpg", wort: "Zwei Eier", text: "2 Eier hart, 1 Ei weich kochen", timer: "10 / 6½ MIN", fokus: "22% 30%", zoom: [1.7, 1.9], ton: "tropfen"},
    {bild: "b3.jpg", wort: "Die zwei", text: "Harte Eier zerdrücken + Mayo, Zucker, Salz, Pfeffer", fokus: "50% 50%"},
    {bild: "b4.jpg", wort: "Jetzt der", text: "Der Trick: weiches Ei in die Mitte", fokus: "50% 50%"},
    {bild: "b5.jpg", wort: "Zuklappen", text: "Zuklappen, Rinde ab, durch die Mitte schneiden", fokus: "50% 50%"},
  ],
  finaleAb: "Cremig",
};
