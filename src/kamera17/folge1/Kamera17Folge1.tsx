import React from "react";
import {AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {SCHRIFT, MONO, Schriften, clamp, ein, zufall} from "../../stil";
import {Geraeusch} from "../../bausteine/Welt";
import WORTE from "./erzaehler.json";

/**
 * KAMERA 17 – Folge 1: „Die Frau nach Mitternacht“
 * Skript: serie/kamera17-folge1.md · Bilder/Stimmen: public/kamera17/folge1
 *
 * Die Erzaehlerstimme wird in 4 Stuecke geteilt; dazwischen Platz fuer Dialoge und die drei Schlaege.
 * QUELL-Zeit (in der Erzaehler-Datei) → VIDEO-Zeit: + Versatz
 */
const P = (n: string) => `kamera17/folge1/${n}`;
const BILD = (n: string) => P(`bilder/${n}.jpg`);
const ROT = "#FF2A2A";

const STUECKE: [number, number, number][] = [
  // [Quelle von, Quelle bis, Versatz]
  [0, 42.9, 0],
  [42.94, 58.75, 2.46], // Platz fuer Daniel
  [58.76, 64.7, 7.04], // Platz fuer die Frau (Lautsprecher)
  [64.86, 70.8, 11.34], // Platz fuer die drei Schlaege
];
const video = (q: number) => {
  let v = 0;
  for (const [a, , vv] of STUECKE) if (q >= a - 0.005) v = vv;
  return q + v;
};

// wichtige Zeitpunkte (Video-Sekunden)
const T = {
  daniel: 43.0,
  naeher: video(45.98),
  zurueck: video(48.02),
  hebt: video(52.82),
  schaut: video(55.06),
  frau1: 61.8,
  aus: video(60.5),
  stille: video(61.2),
  schlaege: [72.0, 73.3, 74.6],
  spiegel: video(64.86),
  steht: video(69.26),
  frau2: 83.0,
  schwarz: 84.8,
};
export const K17F1_DAUER = 89;

type Szene = {
  von: number;
  bis: number;
  bild?: string;
  z: [number, number];
  o: string; // Zoom-Mittelpunkt
  cctv?: boolean;
  glitchEnde?: boolean;
  sprung?: {bei: number; z: number; o: string}; // ploetzlich naeher
};

const SZENEN: Szene[] = [
  {von: 0, bis: 5.9, bild: "blick", z: [1.5, 1.75], o: "50% 33%", cctv: true, glitchEnde: true},
  {von: 5.9, bis: 14.3, bild: "mall", z: [1.0, 1.18], o: "50% 60%"},
  {von: 14.3, bis: 24.6, bild: "daniel_kaffee", z: [1.0, 1.12], o: "60% 45%"},
  {von: 24.6, bis: 31.5, bild: "monitor", z: [1.0, 1.6], o: "48% 48%"},
  {von: 31.5, bis: 37.7, bild: "cctv_frau", z: [1.0, 1.03], o: "50% 50%", cctv: true},
  {von: 37.7, bis: 45.3, bild: "daniel_nah", z: [1.0, 1.12], o: "45% 40%"},
  {von: 45.3, bis: 54.6, bild: "cctv_glitch", z: [1.0, 1.02], o: "50% 50%", cctv: true, sprung: {bei: T.naeher, z: 1.9, o: "50% 45%"}},
  {von: 54.6, bis: 57.4, bild: "cctv_frau", z: [2.0, 2.2], o: "50% 40%", cctv: true},
  {von: 57.4, bis: 61.6, bild: "blick", z: [1.3, 1.6], o: "50% 33%", cctv: true},
  {von: 61.6, bis: 65.8, bild: "daniel_lautsprecher", z: [1.0, 1.15], o: "55% 30%"},
  {von: 65.8, bis: T.aus, bild: "monitor", z: [1.7, 1.9], o: "48% 46%", glitchEnde: true},
  {von: T.aus, bis: T.stille + 0.9, z: [1, 1], o: "50% 50%"},
  {von: T.stille + 0.9, bis: 76.1, bild: "daniel_nah", z: [1.25, 1.4], o: "45% 32%"},
  {von: 76.1, bis: T.schwarz, bild: "spiegelung", z: [1.0, 1.25], o: "55% 42%"},
];

/** Ueberwachungskamera-Look: s/w, Rauschen, Zeilen, Vignette */
const CctvLook: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{background: "repeating-linear-gradient(rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 2px, transparent 4px)", mixBlendMode: "overlay"}} />
      <svg width={1080} height={1920} style={{position: "absolute", inset: 0, opacity: 0.22, mixBlendMode: "overlay"}}>
        <filter id="rausch">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves={2} seed={frame % 30} />
        </filter>
        <rect width="100%" height="100%" filter="url(#rausch)" />
      </svg>
      <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%)"}} />
    </>
  );
};

/** Einblendung wie auf einem Ueberwachungsmonitor */
const Osd: React.FC<{zeit: string; rot?: string}> = ({zeit, rot}) => {
  const frame = useCurrentFrame();
  const rec = Math.floor(frame / 15) % 2 === 0;
  return (
    <div style={{position: "absolute", left: 60, top: 170, right: 60, fontFamily: MONO, fontSize: 40, color: "#E8E8E8", textShadow: "0 0 6px rgba(0,0,0,0.9)", display: "flex", justifyContent: "space-between"}}>
      <span>CAM 17</span>
      <span>
        {rec ? <span style={{color: ROT}}>● </span> : "  "}
        {rot ?? "REC"}
      </span>
      <span style={{position: "absolute", top: 56, left: 0}}>{zeit}</span>
    </div>
  );
};

const zeitText = (sek: number) => {
  const s = Math.max(0, Math.floor(sek));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
};
const BASIS = 2 * 3600 + 13 * 60; // 02:13:00

/** Uhrzeit auf Kamera 17 je nach Video-Sekunde */
const kameraUhr = (t: number) => {
  if (t < 6) return BASIS + 7 + t;
  if (t < 31.5) return BASIS + 41 + (t - 24.6);
  if (t < 37.7) return BASIS + 41 + interpolate(t, [31.5, 37.2], [0, 11 * 60 - 41], clamp); // Zeitraffer bis 02:24
  if (t < T.zurueck) return BASIS + 11 * 60 + 10 + (t - 45.3);
  if (t < T.zurueck + 1.6) return BASIS + 11 * 60 + 10 + (T.zurueck - 45.3) - (t - T.zurueck) * 40; // Rueckspulen
  return BASIS + 11 * 60 + 14 + (t - 45.3);
};

const Bild: React.FC<{s: Szene; t: number}> = ({s, t}) => {
  const frame = useCurrentFrame();
  if (!s.bild) return <AbsoluteFill style={{background: "#000"}} />;
  const p = interpolate(t, [s.von, s.bis], [0, 1], clamp);
  let z = s.z[0] + (s.z[1] - s.z[0]) * p;
  let o = s.o;
  let stoerung = 0;
  if (s.sprung && t >= s.sprung.bei) {
    z = s.sprung.z + 0.04 * (t - s.sprung.bei);
    o = s.sprung.o;
  }
  if (s.sprung) stoerung = Math.max(stoerung, 1 - Math.min(1, Math.abs(t - s.sprung.bei) / 0.25));
  if (s.glitchEnde) stoerung = Math.max(stoerung, interpolate(t, [s.bis - 0.6, s.bis], [0, 1], clamp));
  stoerung = Math.max(stoerung, 1 - Math.min(1, (t - s.von) / 0.15)); // kurzer Schnitt-Ruck
  const versatz = stoerung * 30 * Math.sin(frame * 9);
  const filter = s.cctv ? "grayscale(1) contrast(1.25) brightness(1.05)" : "contrast(1.05) saturate(0.85)";
  return (
    <AbsoluteFill style={{overflow: "hidden", background: "#000"}}>
      <div style={{position: "absolute", inset: 0, transform: `translateX(${versatz}px) scale(${z})`, transformOrigin: o, filter}}>
        <Img src={staticFile(BILD(s.bild))} style={{width: "100%", height: "100%", objectFit: "cover"}} />
      </div>
      {stoerung > 0.05
        ? [0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{position: "absolute", left: 0, right: 0, top: `${zufall(frame * 3 + i) * 100}%`, height: 8 + zufall(frame + i * 7) * 90, background: "rgba(255,255,255,0.35)", opacity: stoerung, mixBlendMode: "difference", transform: `translateX(${(zufall(frame + i) - 0.5) * 200}px)`}}
            />
          ))
        : null}
      {s.cctv ? <CctvLook /> : null}
    </AbsoluteFill>
  );
};

/** Filmkorn ueber alles */
const Korn: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <svg width={1080} height={1920} style={{position: "absolute", inset: 0, opacity: 0.12, mixBlendMode: "overlay"}}>
        <filter id="korn">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={frame % 50} />
        </filter>
        <rect width="100%" height="100%" filter="url(#korn)" />
      </svg>
      <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.6) 100%)"}} />
    </>
  );
};

// ---------- Untertitel ----------
type W = {wort: string; von: number; bis: number};
const WOERTER: W[] = (WORTE as W[]).map((w) => ({wort: w.wort, von: video(w.von), bis: video(w.bis)}));
const ROT_WOERTER = ["17", "frau", "näher", "kamera", "sie", "niemand", "schritt"];

const Untertitel: React.FC<{t: number}> = ({t}) => {
  let i = -1;
  for (let k = 0; k < WOERTER.length; k++) if (WOERTER[k].von <= t) i = k;
  if (i < 0) return null;
  const x = WOERTER[i];
  const naechstes = i + 1 < WOERTER.length ? WOERTER[i + 1].von : Infinity;
  const ende = naechstes - x.bis > 0.4 ? x.bis + 0.3 : naechstes;
  if (t >= ende) return null;
  const text = x.wort.replace(/[.,!?;:…]$/g, "");
  const pop = ein(t, x.von, 0.1);
  const rot = ROT_WOERTER.includes(text.toLowerCase().replace(/[.,]/g, ""));
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: 1920 * 0.72, transform: `translateY(-50%) scale(${0.9 + 0.1 * pop})`, textAlign: "center", fontFamily: SCHRIFT, fontWeight: 700, fontSize: 92, textTransform: "uppercase", color: rot ? ROT : "#F2F2F2", textShadow: "0 4px 24px rgba(0,0,0,0.95), 0 0 3px #000", opacity: pop}}>
      {text}
    </div>
  );
};

/** gesprochener Dialog als ganze Zeile (kursiv, in Anfuehrungszeichen) */
const Dialog: React.FC<{t: number; von: number; bis: number; text: string; farbe?: string}> = ({t, von, bis, text, farbe}) => {
  if (t < von || t > bis) return null;
  const o = ein(t, von, 0.2) * (1 - ein(t, bis - 0.3, 0.3));
  return (
    <div style={{position: "absolute", left: 70, right: 70, top: 1920 * 0.72, transform: "translateY(-50%)", textAlign: "center", fontFamily: SCHRIFT, fontWeight: 600, fontStyle: "italic", fontSize: 66, lineHeight: 1.2, color: farbe ?? "#FFFFFF", textShadow: "0 4px 24px rgba(0,0,0,0.95)", opacity: o}}>
      „{text}“
    </div>
  );
};

export const Kamera17Folge1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);

  // kleine Erschuetterung bei jedem Schlag
  let ruck = 0;
  for (const s of T.schlaege) if (t >= s && t < s + 0.25) ruck = Math.max(ruck, 1 - (t - s) / 0.25);

  const zeigeOsd = (t < 5.9 || (t >= 24.6 && t < 37.7) || (t >= 45.3 && t < 61.6)) && t < 70;
  const signalLost = t >= T.aus && t < T.stille + 0.9;
  const folge2 = t >= T.schwarz + 0.6;

  return (
    <AbsoluteFill style={{background: "#000"}}>
      <Schriften />
      <AbsoluteFill style={{transform: `translate(${ruck * 10 * Math.sin(frame * 13)}px, ${ruck * 6 * Math.sin(frame * 11)}px)`}}>
        {SZENEN.map((s, i) => (
          <Sequence key={i} from={f(s.von)} durationInFrames={Math.max(1, f(s.bis) - f(s.von))}>
            <Bild s={s} t={t} />
          </Sequence>
        ))}
      </AbsoluteFill>
      <Korn />

      {zeigeOsd ? <Osd zeit={zeitText(kameraUhr(t))} rot={t >= T.zurueck && t < T.zurueck + 1.6 ? "◄◄ REWIND" : undefined} /> : null}
      {signalLost ? (
        <div style={{position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: MONO, fontSize: 64, letterSpacing: 6, color: ROT, opacity: Math.floor(frame / 12) % 2 ? 1 : 0.55}}>
          CAM 17<br />SIGNAL LOST
        </div>
      ) : null}

      {/* Untertitel */}
      {t < T.schwarz && !(t >= T.daniel && t < T.daniel + 2.2) && !(t >= T.frau1 && t < T.frau1 + 3.6) ? <Untertitel t={t} /> : null}
      <Dialog t={t} von={T.daniel} bis={T.daniel + 2.2} text="Wie bist du da reingekommen …?" />
      <Dialog t={t} von={T.frau1} bis={T.frau1 + 3.6} text="Daniel? … Ich weiß, dass du mich sehen kannst." farbe="#FF6B6B" />
      <Dialog t={t} von={T.frau2} bis={T.frau2 + 1.8} text="Dreh dich um, Daniel." farbe="#FF6B6B" />

      {folge2 ? (
        <AbsoluteFill style={{justifyContent: "center", alignItems: "center", flexDirection: "column", opacity: ein(t, T.schwarz + 0.6, 0.6)}}>
          <div style={{fontFamily: MONO, fontSize: 54, letterSpacing: 14, color: "#E8E8E8"}}>KAMERA 17</div>
          <div style={{fontFamily: SCHRIFT, fontWeight: 700, fontSize: 96, color: ROT, marginTop: 20}}>FOLGE 2</div>
        </AbsoluteFill>
      ) : null}

      {/* ---- Ton ---- */}
      <Audio src={staticFile(P("drone.wav"))} volume={0.55} />
      {STUECKE.map(([a, b, v], i) => (
        <Sequence key={`e${i}`} from={f(a + v)} durationInFrames={f(b - a) + 3}>
          <Audio src={staticFile(P("erzaehler.mp3"))} startFrom={f(a)} endAt={f(b) + 3} />
        </Sequence>
      ))}
      <Sequence from={f(T.daniel)}>
        <Audio src={staticFile(P("daniel.mp3"))} volume={0.85} />
      </Sequence>
      <Sequence from={f(T.frau1)}>
        <Audio src={staticFile(P("frau_satz1_lautsprecher.wav"))} />
      </Sequence>
      <Sequence from={f(T.frau2)}>
        <Audio src={staticFile(P("frau_satz2_fluester.wav"))} />
      </Sequence>

      <Geraeusch name="flackern" bei={4.9} lautstaerke={0.5} />
      <Geraeusch name="ding_tief" bei={27.4} lautstaerke={0.35} />
      <Geraeusch name="herzschlag" bei={28.5} lautstaerke={0.25} />
      <Geraeusch name="uhr_tickt" bei={31.6} lautstaerke={0.25} />
      <Geraeusch name="flackern" bei={T.naeher - 0.1} lautstaerke={0.5} />
      <Geraeusch name="whoosh_rueckwaerts" bei={T.zurueck} lautstaerke={0.35} />
      <Geraeusch name="spannung" bei={T.hebt} lautstaerke={0.3} />
      <Geraeusch name="flackern" bei={T.aus - 0.5} lautstaerke={0.45} />
      <Geraeusch name="licht_aus" bei={T.aus} lautstaerke={0.5} />
      <Geraeusch name="herzschlag" bei={T.stille + 1} lautstaerke={0.35} />
      {T.schlaege.map((s, i) => (
        <Geraeusch key={`k${i}`} name="klack_tief" bei={s} lautstaerke={0.85} />
      ))}
      <Geraeusch name="bass_drop" bei={T.steht} lautstaerke={0.4} />
    </AbsoluteFill>
  );
};
