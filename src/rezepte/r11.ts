import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r11.zeitstempel.json";

/** Rezept #11 – Pad Kra Pao (serie/rezepte.md) */
export const R11: RezeptDaten = {
  id: "r11",
  nummer: 11,
  titel: "Pad Kra Pao",
  zeit: "15 MIN",
  zutaten: ["250 g Hähnchenbrust", "3 Knoblauchzehen", "1 rote Chili", "2 EL Austernsauce", "1 Handvoll Basilikum", "1 Ei (+ Reis)"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "essen sollen",
  schritte: [
    {bild: "b3.jpg", wort: "Hähnchenbrust ganz", text: "Hähnchen klein hacken, Knoblauch & Chili schneiden", fokus: "50% 50%"},
    {bild: "b4.jpg", wort: "Etwas Öl", text: "Knoblauch & Chili in heißem Öl anbraten", timer: "30 SEK", fokus: "40% 72%", zoom: [1.5, 1.65], ton: "zischen"},
    {bild: "b4.jpg", wort: "Hähnchen dazu", text: "Hähnchen braten + 2 EL Austernsauce", timer: "3 MIN", fokus: "50% 60%"},
    {bild: "b4.jpg", wort: "Jetzt der", text: "Der Trick: Basilikum erst ganz am Ende", fokus: "55% 40%", zoom: [1.35, 1.5]},
    {bild: "b5.jpg", wort: "Mit Reis", text: "Mit Reis & knusprigem Spiegelei servieren", fokus: "50% 45%", ton: "zischen"},
  ],
  finaleAb: "Speichere",
};
