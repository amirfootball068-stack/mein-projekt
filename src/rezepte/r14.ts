import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r14.zeitstempel.json";

/** Rezept #14 – Chilaquiles (serie/rezepte.md) */
export const R14: RezeptDaten = {
  id: "r14",
  nummer: 14,
  titel: "Chilaquiles",
  zeit: "10 MIN",
  zutaten: ["2 Handvoll Tortilla-Chips", "200 ml Salsa (Glas)", "1 Ei", "40 g Feta", "½ rote Zwiebel", "etwas Koriander"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Gemacht aus",
  schritte: [
    {bild: "b3.jpg", wort: "200 Milliliter", text: "Salsa in der Pfanne heiß machen", fokus: "40% 70%", zoom: [1.5, 1.65]},
    {bild: "b3.jpg", wort: "Zwei Handvoll", text: "Chips rein & durchschwenken", timer: "1 MIN", fokus: "50% 48%"},
    {bild: "b4.jpg", wort: "Daneben", text: "Daneben ein Spiegelei braten", fokus: "55% 45%", ton: "zischen"},
    {bild: "b5.jpg", wort: "Jetzt alles", text: "Ei drauf, Feta, Zwiebeln & Koriander", fokus: "50% 50%"},
  ],
  finaleAb: "Würzig",
};
