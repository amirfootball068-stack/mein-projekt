import {RezeptDaten} from "./Rezept";
import {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r02.zeitstempel.json";

/** Rezept #2 – Çılbır, türkische Joghurt-Eier mit Chilibutter (serie/rezepte.md) */
export const R02: RezeptDaten = {
  id: "r02",
  nummer: 2,
  titel: "Türkische Joghurt-Eier",
  zeit: "10 MIN",
  zutaten: ["2 Eier", "200 g griechischer Joghurt", "1 Knoblauchzehe", "2 EL Butter", "1 TL Pul Biber (Chiliflocken)", "etwas Dill"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Türkische",
  schritte: [
    {bild: "b3.jpg", wort: "Joghurt mit", text: "Joghurt + Knoblauch + Salz – auf den Teller streichen", fokus: "50% 50%"},
    {bild: "b4.jpg", wort: "Zwei Eier", text: "Eier pochieren – Wasser nur leicht sieden", timer: "3 MIN", fokus: "45% 48%", ton: "tropfen"},
    {bild: "b5.jpg", wort: "Jetzt das", text: "Das Geheimnis: Chilibutter", fokus: "45% 50%", ton: "zischen"},
    {bild: "b1.jpg", wort: "Eier auf", text: "Eier drauf, Chilibutter drüber, Dill", fokus: "45% 48%", zoom: [1.5, 1.65]},
  ],
  finaleAb: "Warm",
};
