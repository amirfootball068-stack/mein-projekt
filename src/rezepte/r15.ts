import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r15.zeitstempel.json";

/** Rezept #15 – Gambas al Ajillo (serie/rezepte.md) */
export const R15: RezeptDaten = {
  id: "r15",
  nummer: 15,
  titel: "Gambas al Ajillo",
  zeit: "10 MIN",
  zutaten: ["200 g rohe Garnelen", "4 Knoblauchzehen", "100 ml Olivenöl", "1 rote Chili", "etwas Petersilie", "Baguette"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Und zu",
  schritte: [
    {bild: "b3.jpg", wort: "100 Milliliter", text: "Olivenöl, Knoblauch & Chili in die Pfanne", fokus: "50% 50%"},
    {bild: "b3.jpg", wort: "Ganz sanft", text: "Sanft erhitzen, bis der Knoblauch goldgelb ist", fokus: "50% 45%", zoom: [1.45, 1.6], ton: "zischen"},
    {bild: "b4.jpg", wort: "Jetzt 200", text: "Garnelen rein, bis sie rosa sind", timer: "2 MIN / SEITE", fokus: "50% 50%"},
    {bild: "b5.jpg", wort: "Petersilie drüber", text: "Petersilie drüber & salzen", fokus: "50% 48%"},
    {bild: "b1.jpg", wort: "Und das", text: "Das Beste: Öl mit Baguette auftunken", fokus: "72% 38%", zoom: [1.6, 1.75]},
  ],
  finaleAb: "Speichere",
};
