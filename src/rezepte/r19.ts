import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r19.zeitstempel.json";

/** Rezept #19 – Chana Masala, indisches Kichererbsen-Curry (serie/rezepte.md) */
export const R19: RezeptDaten = {
  id: "r19",
  nummer: 19,
  titel: "Chana Masala",
  zeit: "15 MIN",
  zutaten: ["1 Dose Kichererbsen", "200 ml passierte Tomaten", "1 Zwiebel", "2 Knoblauchzehen", "2 TL Garam Masala", "1 Handvoll Babyspinat"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Und es",
  schritte: [
    {bild: "b3.jpg", wort: "Eine Zwiebel", text: "Zwiebel + Knoblauch hacken, in Öl goldbraun braten", timer: "5 MIN", fokus: "40% 62%", zoom: [1.5, 1.65], ton: "zischen"},
    {bild: "b3.jpg", wort: "Zwei Teelöffel", text: "2 TL Garam Masala – 30 Sek. mitrösten", fokus: "52% 45%", zoom: [1.7, 1.85]},
    {bild: "b4.jpg", wort: "Passierte", text: "Passierte Tomaten + Kichererbsen rein, köcheln", timer: "5 MIN", fokus: "50% 48%"},
    {bild: "b5.jpg", wort: "Jetzt der", text: "Spinat ganz am Ende unterheben", fokus: "50% 45%"},
  ],
  finaleAb: "Mit Reis",
};
