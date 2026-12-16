import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r21.zeitstempel.json";

/** Rezept #21 – Lomo Saltado, peruanische Steak-Pommes-Pfanne (serie/rezepte.md) */
export const R21: RezeptDaten = {
  id: "r21",
  nummer: 21,
  titel: "Lomo Saltado",
  zeit: "15 MIN",
  zutaten: ["300 g TK-Pommes", "250 g Rinderhüftsteak", "1 rote Zwiebel", "2 Tomaten", "2 EL Sojasauce", "1 EL Essig"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Lomo",
  schritte: [
    {bild: "b2.jpg", wort: "TK-Pommes", text: "TK-Pommes in den Ofen oder Airfryer", fokus: "30% 30%", zoom: [1.8, 1.95]},
    {bild: "b3.jpg", wort: "250 Gramm", text: "Steak in Streifen – in sehr heißer Pfanne scharf anbraten", timer: "2 MIN", fokus: "50% 50%", ton: "zischen"},
    {bild: "b4.jpg", wort: "Eine rote", text: "Rote Zwiebel & Tomaten dazu – nur 1 Minute", fokus: "45% 50%", zoom: [1.3, 1.45]},
    {bild: "b4.jpg", wort: "Zwei Esslöffel", text: "2 EL Sojasauce + 1 EL Essig drüber", fokus: "62% 55%", zoom: [1.6, 1.75]},
    {bild: "b5.jpg", wort: "Jetzt der", text: "Pommes erst ganz am Ende unterheben", fokus: "50% 50%"},
  ],
  finaleAb: "Speichere",
};
