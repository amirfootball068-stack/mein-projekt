import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r05.zeitstempel.json";

/** Rezept #5 – BOWL-SONNTAG: Pitaya-Bowl (serie/rezepte.md) */
export const R05: RezeptDaten = {
  id: "r05",
  nummer: 5,
  label: "🥣 BOWL-SONNTAG",
  titel: "Pitaya-Bowl",
  zeit: "10 MIN",
  zutaten: ["150 g TK-Pitaya", "1 gefrorene Banane", "50 ml Kokosmilch", "1 Kiwi", "2 EL Granola", "1 EL Kokoschips"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Diese Farbe",
  schritte: [
    {bild: "b3.jpg", wort: "Gefrorene Pitaya", text: "Pitaya, Banane & Kokosmilch in den Mixer", fokus: "50% 50%"},
    {bild: "b3.jpg", wort: "Nur wenig", text: "Wenig Flüssigkeit – dick wie Eis", fokus: "45% 45%", zoom: [1.3, 1.45]},
    {bild: "b4.jpg", wort: "In die", text: "In die Schale streichen", fokus: "50% 50%"},
    {bild: "b5.jpg", wort: "Jetzt der", text: "Toppings in Reihen: Kiwi, Granola, Kokos", fokus: "50% 55%"},
  ],
  finaleAb: "Pink",
  orange: "#FF3D8B",
};
