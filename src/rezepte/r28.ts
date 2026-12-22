import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r28.zeitstempel.json";

/** Rezept #28 – Mapo Tofu, scharfer Sichuan-Tofu (serie/rezepte.md) */
export const R28: RezeptDaten = {
  id: "r28",
  nummer: 28,
  titel: "Mapo Tofu",
  zeit: "15 MIN",
  zutaten: ["400 g Seidentofu", "150 g Rinderhack", "2 EL Chili-Bohnenpaste", "2 Knoblauchzehen", "200 ml Wasser", "2 Frühlingszwiebeln"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Mapo",
  schritte: [
    {bild: "b3.jpg", wort: "Hack in", text: "150 g Hack krümelig braten", fokus: "40% 45%", zoom: [1.4, 1.55], ton: "zischen"},
    {bild: "b3.jpg", wort: "Zwei Knoblauchzehen", text: "Knoblauch + 2 EL Chili-Bohnenpaste – rösten, bis das Öl rot wird", fokus: "55% 45%", zoom: [1.7, 1.85]},
    {bild: "b4.jpg", wort: "200 Milliliter", text: "200 ml Wasser dazu", fokus: "62% 60%", zoom: [1.5, 1.65]},
    {bild: "b4.jpg", wort: "Jetzt der", text: "Seidentofu vorsichtig rein – nur schwenken, nicht rühren", timer: "5 MIN", fokus: "45% 50%"},
    {bild: "b5.jpg", wort: "Fünf Minuten", text: "Frühlingszwiebeln drüber – mit Reis essen", fokus: "50% 48%", zoom: [1.3, 1.45]},
  ],
  finaleAb: "Speicher",
};
