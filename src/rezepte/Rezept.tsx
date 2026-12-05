import React from "react";
import {AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {SCHRIFT, Schriften, clamp, ein} from "../stil";
import {Geraeusch} from "../bausteine/Welt";
import {woerterVon, Zeitstempel} from "../bausteine/zeit";

/**
 * VORLAGE „Schnell & Einfach“ (loeffelweise) – ein Rezept = eine Daten-Datei (z. B. r01.ts).
 * Ablauf: Hook (fertiges Gericht + Titel) → Zutatenliste → Schritte (Bild + Schritt-Karte + Timer) → Finale „Speichern“.
 * Alle Zeiten kommen aus den Wort-Zeitstempeln der Stimme.
 */

export type Schritt = {
  bild: string; // Dateiname in public/rezepte/<id>/
  wort: string; // Wortfolge, bei der der Schritt beginnt
  text: string; // kurzer Text auf der Schritt-Karte
  timer?: string; // z. B. "3 MIN"
  fokus?: string; // Zoom-Mittelpunkt, z. B. "50% 30%"
  zoom?: [number, number];
  ton?: string; // Geraeusch aus dem Sound-Paket
};

export type RezeptDaten = {
  id: string; // Ordner, z. B. "r01"
  nummer: number;
  titel: string;
  zeit: string; // "10 MIN"
  zutaten: string[];
  zeitstempel: Zeitstempel;
  hookBild: string;
  zutatenBild: string;
  zutatenAb: string; // Wort, ab dem die Zutatenliste kommt
  schritte: Schritt[];
  finaleAb: string; // Wort, ab dem das Finale kommt
  orange?: string;
  label?: string; // z. B. "🥣 BOWL-SONNTAG"
};

const CREME = "#FFF8EE";
const DUNKEL = "#1B1410";

export const rezeptDauer = (d: RezeptDaten) => d.zeitstempel.dauer + 1.2;

type Szene = {von: number; bis: number; bild: string; zoom: [number, number]; fokus: string};

const KenBurns: React.FC<{s: Szene; t: number; ordner: string}> = ({s, t, ordner}) => {
  const p = interpolate(t, [s.von, s.bis], [0, 1], clamp);
  const z = s.zoom[0] + (s.zoom[1] - s.zoom[0]) * p;
  const blitz = 1 - Math.min(1, (t - s.von) / 0.18);
  return (
    <AbsoluteFill style={{overflow: "hidden", background: DUNKEL}}>
      <div style={{position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: s.fokus, filter: `brightness(${1 + 0.35 * blitz}) saturate(1.08) contrast(1.04)`}}>
        <Img src={staticFile(`rezepte/${ordner}/${s.bild}`)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
      </div>
    </AbsoluteFill>
  );
};

/** Wort-fuer-Wort-Untertitel */
const Untertitel: React.FC<{t: number; z: Zeitstempel; orange: string}> = ({t, z, orange}) => {
  const w = z.woerter;
  let i = -1;
  for (let k = 0; k < w.length; k++) if (w[k].von <= t) i = k;
  if (i < 0) return null;
  const x = w[i];
  const naechstes = i + 1 < w.length ? w[i + 1].von : Infinity;
  const ende = naechstes - x.bis > 0.4 ? x.bis + 0.3 : naechstes;
  if (t >= ende) return null;
  const text = x.wort.replace(/[.,!?;:…]$/g, "");
  const zahl = /\d/.test(text);
  const pop = ein(t, x.von, 0.1);
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: 1920 * 0.74, transform: `translateY(-50%) scale(${0.85 + 0.15 * pop})`, textAlign: "center", fontFamily: SCHRIFT, fontWeight: 700, fontSize: 96, textTransform: "uppercase", color: zahl ? orange : "#FFFFFF", WebkitTextStroke: "4px rgba(0,0,0,0.55)", paintOrder: "stroke fill", textShadow: "0 6px 26px rgba(0,0,0,0.8)", opacity: pop}}>
      {text}
    </div>
  );
};

const Pille: React.FC<{children: React.ReactNode; farbe: string; text?: string; gross?: boolean}> = ({children, farbe, text, gross}) => (
  <span style={{display: "inline-block", padding: gross ? "14px 34px" : "10px 26px", borderRadius: 999, background: farbe, color: text ?? DUNKEL, fontFamily: SCHRIFT, fontWeight: 700, fontSize: gross ? 52 : 40, letterSpacing: 1, boxShadow: "0 8px 28px rgba(0,0,0,0.3)"}}>{children}</span>
);

export const Rezept: React.FC<{daten: RezeptDaten}> = ({daten: d}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const {wort} = woerterVon(d.zeitstempel);
  const ORANGE = d.orange ?? "#FF7A1A";
  const DAUER = rezeptDauer(d);

  const zutatenAb = wort(d.zutatenAb);
  const schrittAb = d.schritte.map((s) => wort(s.wort));
  const finaleAb = wort(d.finaleAb);

  const szenen: Szene[] = [
    {von: 0, bis: zutatenAb, bild: d.hookBild, zoom: [1.12, 1.0], fokus: "55% 45%"},
    {von: zutatenAb, bis: schrittAb[0], bild: d.zutatenBild, zoom: [1.0, 1.06], fokus: "50% 45%"},
    ...d.schritte.map((s, i) => ({von: schrittAb[i], bis: i + 1 < schrittAb.length ? schrittAb[i + 1] : finaleAb, bild: s.bild, zoom: s.zoom ?? ([1.0, 1.12] as [number, number]), fokus: s.fokus ?? "50% 50%"})),
    {von: finaleAb, bis: DAUER, bild: d.hookBild, zoom: [1.0, 1.15], fokus: "60% 40%"},
  ];

  // aktueller Schritt
  let si = -1;
  for (let i = 0; i < schrittAb.length; i++) if (t >= schrittAb[i] && t < finaleAb) si = i;

  const hookO = 1 - ein(t, zutatenAb - 0.25, 0.25);
  const zutatenO = t >= zutatenAb && t < schrittAb[0] ? ein(t, zutatenAb, 0.2) * (1 - ein(t, schrittAb[0] - 0.2, 0.2)) : 0;
  const zutatenTakt = Math.max(0.08, Math.min(0.35, (schrittAb[0] - zutatenAb - 0.5) / d.zutaten.length));
  const finaleO = t >= finaleAb ? ein(t, finaleAb + 0.4, 0.4) : 0;

  return (
    <AbsoluteFill style={{background: DUNKEL}}>
      <Schriften />
      {szenen.map((s, i) => (
        <Sequence key={i} from={f(s.von)} durationInFrames={Math.max(1, f(s.bis) - f(s.von))}>
          <KenBurns s={s} t={t} ordner={d.id} />
        </Sequence>
      ))}
      {/* Verlauf oben + unten fuer Lesbarkeit */}
      <AbsoluteFill style={{background: "linear-gradient(rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.55) 100%)"}} />

      {/* Marke oben */}
      <div style={{position: "absolute", top: 120, left: 0, right: 0, textAlign: "center", fontFamily: SCHRIFT, fontWeight: 600, fontSize: 34, letterSpacing: 8, color: CREME, opacity: 0.9}}>
        {d.label ? <span style={{display: "inline-block", padding: "8px 24px", borderRadius: 999, background: ORANGE, color: "#FFFFFF", fontWeight: 700, letterSpacing: 6}}>{d.label}</span> : <>LOEFFELWEISE · REZEPT #{d.nummer}</>}
      </div>

      {/* Hook: Titel + Zeit/Zutaten */}
      {hookO > 0 ? (
        <div style={{position: "absolute", top: 230, left: 50, right: 50, textAlign: "center", opacity: hookO}}>
          <div style={{fontFamily: SCHRIFT, fontWeight: 700, fontSize: 104, lineHeight: 1.02, color: "#FFFFFF", textShadow: "0 8px 30px rgba(0,0,0,0.75), 0 0 4px rgba(0,0,0,0.5)", transform: `scale(${0.9 + 0.1 * ein(t, 0, 0.3)})`}}>{d.titel.toUpperCase()}</div>
          <div style={{marginTop: 28, display: "flex", gap: 20, justifyContent: "center", opacity: ein(t, 0.3, 0.3)}}>
            <Pille farbe={ORANGE} gross>⏱ {d.zeit}</Pille>
            <Pille farbe={CREME} gross>{d.zutaten.length} ZUTATEN</Pille>
          </div>
        </div>
      ) : null}

      {/* Zutatenliste */}
      {zutatenO > 0 ? (
        <div style={{position: "absolute", top: 230, left: 70, right: 70, opacity: zutatenO}}>
          <div style={{background: "rgba(255,248,238,0.94)", borderRadius: 36, padding: "36px 44px", boxShadow: "0 16px 50px rgba(0,0,0,0.35)"}}>
            <div style={{fontFamily: SCHRIFT, fontWeight: 700, fontSize: 44, color: ORANGE, letterSpacing: 4, marginBottom: 14}}>DU BRAUCHST</div>
            {d.zutaten.map((z, i) => {
              const o = ein(t, zutatenAb + 0.15 + i * zutatenTakt, 0.18);
              return (
                <div key={i} style={{fontFamily: SCHRIFT, fontWeight: 600, fontSize: 46, color: DUNKEL, lineHeight: 1.45, opacity: o, transform: `translateX(${(1 - o) * -30}px)`}}>
                  <span style={{color: ORANGE}}>✓ </span>
                  {z}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Schritt-Karte */}
      {si >= 0 ? (
        <div key={si} style={{position: "absolute", top: 230, left: 60, right: 60, textAlign: "center", opacity: ein(t, schrittAb[si], 0.2)}}>
          <Pille farbe={ORANGE}>SCHRITT {si + 1}/{d.schritte.length}</Pille>
          <div style={{marginTop: 20, display: "inline-block", padding: "18px 30px", borderRadius: 28, background: "rgba(27,20,16,0.78)", fontFamily: SCHRIFT, fontWeight: 700, fontSize: 64, lineHeight: 1.12, color: "#FFFFFF"}}>{d.schritte[si].text}</div>
          {d.schritte[si].timer ? (
            <div style={{marginTop: 22}}>
              <Pille farbe={CREME}>⏱ {d.schritte[si].timer}</Pille>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Finale */}
      {finaleO > 0 ? (
        <div style={{position: "absolute", top: 240, left: 60, right: 60, textAlign: "center", opacity: finaleO}}>
          <div style={{fontFamily: SCHRIFT, fontWeight: 700, fontSize: 96, color: "#FFFFFF", textShadow: "0 8px 30px rgba(0,0,0,0.75), 0 0 4px rgba(0,0,0,0.5)"}}>FERTIG! 🔥</div>
          <div style={{marginTop: 26, transform: `scale(${1 + 0.06 * Math.sin(t * 6)})`}}>
            <Pille farbe={ORANGE} gross>🔖 SPEICHERN</Pille>
          </div>
          <div style={{marginTop: 22, display: "inline-block", padding: "12px 26px", borderRadius: 20, background: "rgba(27,20,16,0.7)", fontFamily: SCHRIFT, fontWeight: 600, fontSize: 42, color: CREME}}>Morgen kommt das nächste Rezept</div>
        </div>
      ) : null}

      <Untertitel t={t} z={d.zeitstempel} orange={ORANGE} />

      {/* Ton */}
      <Audio src={staticFile(d.zeitstempel.datei)} />
      <Geraeusch name="whoosh_kurz" bei={0} lautstaerke={0.3} />
      <Geraeusch name="whoosh_kurz" bei={zutatenAb - 0.1} lautstaerke={0.25} />
      {d.zutaten.map((_, i) => (
        <Geraeusch key={`z${i}`} name="plopp" bei={zutatenAb + 0.15 + i * zutatenTakt} lautstaerke={0.18} />
      ))}
      {d.schritte.map((s, i) => (
        <React.Fragment key={`s${i}`}>
          <Geraeusch name="whoosh_kurz" bei={schrittAb[i] - 0.1} lautstaerke={0.22} />
          {s.ton ? <Geraeusch name={s.ton} bei={schrittAb[i] + 0.2} lautstaerke={0.22} /> : null}
        </React.Fragment>
      ))}
      <Geraeusch name="ding" bei={finaleAb + 0.4} lautstaerke={0.25} />
    </AbsoluteFill>
  );
};
