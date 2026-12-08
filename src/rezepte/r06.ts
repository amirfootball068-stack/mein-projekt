import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r06.zeitstempel.json";

/** Rezept #6 – Knusprige Reispapier-Dumplings (serie/rezepte.md) */
export const R06: RezeptDaten = {
  id: "r06",
  nummer: 6,
  titel: "Reispapier-Dumplings",
  zeit: "15 MIN",
  zutaten: ["6 Blätter Reispapier", "200 g Hackfleisch (oder Tofu)", "2 Frühlingszwiebeln", "2 EL Sojasauce", "1 TL Sesamöl", "2 EL Öl zum Braten"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Unten knusprig",
  schritte: [
    {bild: "b3.jpg", wort: "Hackfleisch mit", text: "Hack, Frühlingszwiebeln, Soja & Sesamöl mischen", fokus: "50% 45%"},
    {bild: "b4.jpg", wort: "Reispapier kurz", text: "Reispapier kurz einweichen & zu Päckchen falten", fokus: "50% 50%"},
    {bild: "b5.jpg", wort: "Jetzt der", text: "Naht nach unten in heißes Öl", timer: "4 MIN / SEITE", fokus: "50% 50%", ton: "zischen"},
    {bild: "b1.jpg", wort: "In Sojasauce", text: "In Sojasauce dippen", fokus: "70% 33%", zoom: [1.6, 1.8]},
  ],
  finaleAb: "Knusprig, saftig",
};
