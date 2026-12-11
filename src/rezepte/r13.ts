import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r13.zeitstempel.json";

/** Rezept #13 – Lachs-Reis-Bowl mit Nori (serie/rezepte.md) */
export const R13: RezeptDaten = {
  id: "r13",
  nummer: 13,
  titel: "Lachs-Reis-Bowl",
  zeit: "15 MIN",
  zutaten: ["1 Lachsfilet", "1 Schüssel gekochter Reis", "1 EL Sojasauce", "1 EL Mayonnaise", "1 TL Sriracha", "4 Nori-Blätter"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Mit Reis",
  schritte: [
    {bild: "b3.jpg", wort: "Ein Lachsfilet", text: "Lachs in etwas Öl braten", timer: "4 MIN / SEITE", fokus: "50% 50%", ton: "zischen"},
    {bild: "b4.jpg", wort: "Den Lachs", text: "Mit der Gabel auf den Reis zerpflücken", fokus: "50% 50%"},
    {bild: "b5.jpg", wort: "Ein Esslöffel", text: "Sojasauce, dann Mayo & Sriracha in Linien", fokus: "50% 50%"},
    {bild: "b1.jpg", wort: "Jetzt der", text: "Der Trick: mit Nori wie kleine Tacos essen", fokus: "78% 62%", zoom: [1.7, 1.85]},
  ],
  finaleAb: "Cremig",
};
