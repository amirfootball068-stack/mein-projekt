import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r08.zeitstempel.json";

/** Rezept #8 – Tortilla-Lahmacun (serie/rezepte.md) */
export const R08: RezeptDaten = {
  id: "r08",
  nummer: 8,
  titel: "Tortilla-Lahmacun",
  zeit: "15 MIN",
  zutaten: ["2 Weizentortillas", "150 g Hackfleisch", "1 kleine Zwiebel", "1 EL Tomatenmark", "1 TL Pul Biber", "etwas Petersilie"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Der Trick",
  schritte: [
    {bild: "b3.jpg", wort: "Eine kleine", text: "Zwiebel fein hacken + Hack, Tomatenmark & Pul Biber verkneten", fokus: "50% 50%"},
    {bild: "b4.jpg", wort: "Die Masse", text: "Hauchdünn auf die Tortillas – bis an den Rand", fokus: "50% 50%"},
    {bild: "b5.jpg", wort: "Bei 200", text: "Ab in den Ofen, bis der Rand knusprig ist", timer: "10 MIN · 200 °C", fokus: "50% 50%"},
    {bild: "b1.jpg", wort: "Petersilie drauf", text: "Petersilie drauf & einrollen", fokus: "70% 58%", zoom: [1.5, 1.7]},
  ],
  finaleAb: "Würzig",
};
