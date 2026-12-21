import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r26.zeitstempel.json";

/** Rezept #26 – Paneer Tikka aus der Pfanne (serie/rezepte.md) */
export const R26: RezeptDaten = {
  id: "r26",
  nummer: 26,
  titel: "Paneer Tikka",
  zeit: "15 MIN",
  zutaten: ["250 g Paneer", "150 g Naturjoghurt", "2 EL Tikka-Masala-Paste", "1 rote Paprika", "1 rote Zwiebel", "1 Limette"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Paneer-Tikka",
  schritte: [
    {bild: "b3.jpg", wort: "Würfel", text: "Paneer in Würfel schneiden", fokus: "50% 50%", zoom: [1.6, 1.75]},
    {bild: "b3.jpg", wort: "150 Gramm", text: "Joghurt + 2 EL Tikka-Paste – Paneer darin wenden", fokus: "45% 55%"},
    {bild: "b4.jpg", wort: "Paprika", text: "Paprika & Zwiebel abwechselnd mit dem Käse aufspießen", fokus: "50% 50%"},
    {bild: "b5.jpg", wort: "Jetzt der", text: "Heiße Pfanne, wenig Öl – bis die Ränder schwarz werden", timer: "2 MIN / SEITE", fokus: "48% 45%", ton: "zischen"},
  ],
  finaleAb: "Limette",
};
