import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r16.zeitstempel.json";

/** Rezept #16 – BOWL-SONNTAG: Döner-Bowl (serie/rezepte.md) */
export const R16: RezeptDaten = {
  id: "r16",
  nummer: 16,
  label: "🥣 BOWL-SONNTAG",
  titel: "Döner-Bowl",
  zeit: "15 MIN",
  zutaten: ["250 g Hähnchenbrust", "1 EL Gyros-/Dönergewürz", "1 Schüssel gekochter Reis", "100 g Rotkohl", "1 Tomate", "3 EL Knoblauchsauce"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Alles vom",
  schritte: [
    {bild: "b3.jpg", wort: "250 Gramm", text: "Hähnchen in Streifen + Gyrosgewürz & Öl", fokus: "50% 50%"},
    {bild: "b4.jpg", wort: "In der", text: "Scharf anbraten, bis die Ränder knusprig sind", timer: "5 MIN", fokus: "50% 50%", ton: "zischen"},
    {bild: "b1.jpg", wort: "Reis in", text: "Reis, Rotkohl & Tomate in die Schale", fokus: "62% 38%", zoom: [1.6, 1.75]},
    {bild: "b5.jpg", wort: "Jetzt das", text: "Fleisch drauf & Knoblauchsauce drüber", fokus: "45% 50%"},
  ],
  finaleAb: "Wie vom",
};
