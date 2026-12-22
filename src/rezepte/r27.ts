import type {RezeptDaten} from "./Rezept";
import type {Zeitstempel} from "../bausteine/zeit";
import ZS from "./r27.zeitstempel.json";

/** Rezept #27 – Elote-Maissalat, mexikanischer Röstmais (serie/rezepte.md) */
export const R27: RezeptDaten = {
  id: "r27",
  nummer: 27,
  titel: "Elote-Maissalat",
  zeit: "10 MIN",
  zutaten: ["1 Dose Mais (300 g)", "2 EL Mayonnaise", "50 g Feta", "1 Limette", "1 TL Chiliflocken", "½ Bund Koriander"],
  zeitstempel: ZS as Zeitstempel,
  hookBild: "b1.jpg",
  zutatenBild: "b2.jpg",
  zutatenAb: "Elote",
  schritte: [
    {bild: "b3.jpg", wort: "Jetzt der", text: "Mais ohne Öl in eine sehr heiße Pfanne – NICHT umrühren", timer: "5 MIN", fokus: "50% 50%", ton: "zischen"},
    {bild: "b3.jpg", wort: "So bekommt", text: "So bekommt der Mais schwarze Röststellen", fokus: "50% 50%", zoom: [1.8, 1.95]},
    {bild: "b4.jpg", wort: "Schüssel", text: "In eine Schüssel: 2 EL Mayo, Limettensaft & Chiliflocken", fokus: "48% 50%"},
    {bild: "b5.jpg", wort: "50 Gramm", text: "50 g Feta drüberbröseln & Koriander drauf", fokus: "50% 48%"},
  ],
  finaleAb: "Rauchig",
};
