import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r20.zeitstempel.json";

/** Rezept #20 – Yaki Onigiri, knusprige japanische Reis-Dreiecke (serie/rezepte.md) */
export const R20: RezeptDaten = {
  id: "r20",
  nummer: 20,
  titel: "Yaki Onigiri",
  zeit: "15 MIN",
  zutaten: ["300 g gekochter Sushireis", "2 EL Sojasoße", "1 TL Butter", "1 EL neutrales Öl", "1 TL Sesam", "1 Frühlingszwiebel"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Yaki",
  schritte: [
    {bild: "b3.jpg", wort: "mit nassen", text: "Reis mit nassen Händen zu 4 Dreiecken formen – fest drücken", fokus: "50% 55%"},
    {bild: "b4.jpg", wort: "In etwas", text: "In etwas Öl von beiden Seiten goldbraun braten", timer: "2 × 4 MIN", fokus: "45% 45%", ton: "zischen"},
    {bild: "b5.jpg", wort: "Zwei Esslöffel", text: "2 EL Sojasoße + 1 TL Butter verrühren & bestreichen", fokus: "62% 45%", zoom: [1.5, 1.65]},
    {bild: "b5.jpg", wort: "Jetzt der", text: "Nochmal kurz in die Pfanne, bis die Soße karamellisiert", fokus: "42% 45%", zoom: [1.3, 1.45], ton: "zischen"},
  ],
  finaleAb: "Sesam und",
};
