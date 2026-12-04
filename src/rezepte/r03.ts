import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r03.zeitstempel.json";

/** Rezept #3 – Halloumi-Fries mit Granatapfel & Honig (serie/rezepte.md) */
export const R03: RezeptDaten = {
  id: "r03",
  nummer: 3,
  titel: "Halloumi-Fries",
  zeit: "12 MIN",
  zutaten: ["250 g Halloumi", "2 EL Speisestärke", "Öl zum Braten", "2 EL Honig", "3 EL Granatapfelkerne", "ein paar Minzblätter"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "innen",
  schritte: [
    {bild: "b3.jpg", wort: "Halloumi", text: "Halloumi in dicke Stäbchen schneiden", fokus: "45% 50%"},
    {bild: "b4.jpg", wort: "In Speisestärke", text: "In Speisestärke wenden – extra knusprig", fokus: "50% 50%"},
    {bild: "b5.jpg", wort: "Fingerbreit", text: "Fingerbreit Öl – rundum goldbraun braten", timer: "2–3 MIN", fokus: "48% 52%", ton: "zischen"},
    {bild: "b1.jpg", wort: "Jetzt der", text: "Der Trick: Honig, Granatapfel & Minze", fokus: "50% 48%", zoom: [1.45, 1.6]},
  ],
  finaleAb: "Salzig",
};
