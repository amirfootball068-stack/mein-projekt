import React from "react";
import {AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {SCHRIFT, MONO, Schriften, clamp, ein, zufall} from "../../stil";
import {Geraeusch} from "../../bausteine/Welt";
import WORTE from "./erzaehler.json";

/**
 * KAMERA 17 – Folge 2: „Die Aufnahme“
 * Skript: serie/kamera17-folge2.md · Bilder/Stimmen: public/kamera17/folge2
 * Erzaehlerstimme in 3 Stuecke geteilt; dazwischen Daniel und Kessler.
 */
const P = (n: string) => `kamera17/folge2/${n}`;
const BILD = (n: number) => P(`bilder/b${String(n).padStart(2, "0")}.jpg`);
const ROT = "#FF2A2A";

const STUECKE: [number, number, number][] = [
  // [Quelle von, Quelle bis, Versatz]
  [0, 27.2, 0],
  [27.46, 33.1, 4.54], // davor: Daniel
  [33.32, 56.61, 10.08], // davor: Kessler
];
const video = (q: number) => {
  let v = 0;
  for (const [a, , vv] of STUECKE) if (q >= a - 0.005) v = vv;
  return q + v;
};

const T = {
  daniel: 27.7,
  kessler: 38.3,
  uhrzeit: video(51.7),
  live: video(55.62),
  schwarz: 67.2,
};
export const K17F2_DAUER = 71;

type Szene = {von: number; bis: number; bild?: number; z: [number, number]; o: string; cctv?: boolean; glitchEnde?: boolean};

const SZENEN: Szene[] = [
  {von: 0, bis: 7.3, bild: 1, z: [1.12, 1.0], o: "50% 35%", glitchEnde: true},
  {von: 7.3, bis: 13.5, bild: 2, z: [1.0, 1.15], o: "80% 55%"},
  {von: 13.5, bis: 16.7, bild: 3, z: [1.0, 1.12], o: "50% 45%"},
  {von: 16.7, bis: 24.4, bild: 4, z: [1.0, 1.2], o: "45% 40%"},
  {von: 24.4, bis: 27.5, bild: 5, z: [1.0, 1.08], o: "50% 50%"},
  {von: 27.5, bis: 32.0, bild: 6, z: [1.0, 1.1], o: "55% 40%"},
  {von: 32.0, bis: 37.9, bild: 7, z: [1.0, 1.25], o: "50% 45%"},
  {von: 37.9, bis: 43.4, bild: 8, z: [1.0, 1.15], o: "50% 40%"},
  {von: 43.4, bis: 50.24, bild: 9, z: [1.0, 1.2], o: "52% 35%", glitchEnde: true},
  {von: 50.24, bis: 55.58, bild: 10, z: [1.0, 1.12], o: "45% 40%"},
  {von: 55.58, bis: 60.54, bild: 11, z: [1.0, 1.08], o: "60% 45%", cctv: true},
  {von: 60.54, bis: T.schwarz, bild: 12, z: [1.0, 1.4], o: "68% 32%", cctv: true},
];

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

const Osd: React.FC<{cam: string; zeit: string; rechts?: string; rot?: boolean}> = ({cam, zeit, rechts, rot}) => {
  const frame = useCurrentFrame();
  const blink = Math.floor(frame / 15) % 2 === 0;
  return (
    <div style={{position: "absolute", left: 60, top: 170, right: 60, fontFamily: MONO, fontSize: 40, color: "#E8E8E8", textShadow: "0 0 6px rgba(0,0,0,0.9)", display: "flex", justifyContent: "space-between"}}>
      <span>{cam}</span>
      <span style={{color: rot ? ROT : undefined}}>
        {blink ? <span style={{color: ROT}}>● </span> : "  "}
        {rechts ?? "REC"}
      </span>
      <span style={{position: "absolute", top: 56, left: 0, color: rot ? ROT : undefined, fontSize: rot ? 52 : 40}}>{zeit}</span>
    </div>
  );
};
const zeitText = (s: number) => {
  s = Math.max(0, Math.floor(s));
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((x) => String(x).padStart(2, "0")).join(":");
};

const Bild: React.FC<{s: Szene; t: number}> = ({s, t}) => {
  const frame = useCurrentFrame();
  if (!s.bild) return <AbsoluteFill style={{background: "#000"}} />;
  const p = interpolate(t, [s.von, s.bis], [0, 1], clamp);
  const z = s.z[0] + (s.z[1] - s.z[0]) * p;
  let stoerung = 1 - Math.min(1, (t - s.von) / 0.15);
  if (s.glitchEnde) stoerung = Math.max(stoerung, interpolate(t, [s.bis - 0.5, s.bis], [0, 1], clamp));
  if (s.bild === 12) stoerung = Math.max(stoerung, 1 - Math.min(1, Math.abs(t - T.live) / 0.3));
  const versatz = stoerung * 30 * Math.sin(frame * 9);
  const filter = s.cctv ? "grayscale(1) contrast(1.25) brightness(1.05)" : "contrast(1.05) saturate(0.85)";
  return (
    <AbsoluteFill style={{overflow: "hidden", background: "#000"}}>
      <div style={{position: "absolute", inset: 0, transform: `translateX(${versatz}px) scale(${z})`, transformOrigin: s.o, filter}}>
        <Img src={staticFile(BILD(s.bild))} style={{width: "100%", height: "100%", objectFit: "cover"}} />
      </div>
      {stoerung > 0.05
        ? [0, 1, 2, 3].map((i) => (
            <div key={i} style={{position: "absolute", left: 0, right: 0, top: `${zufall(frame * 3 + i) * 100}%`, height: 8 + zufall(frame + i * 7) * 90, background: "rgba(255,255,255,0.35)", opacity: stoerung, mixBlendMode: "difference", transform: `translateX(${(zufall(frame + i) - 0.5) * 200}px)`}} />
          ))
        : null}
      {s.cctv ? <CctvLook /> : null}
    </AbsoluteFill>
  );
};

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

type W = {wort: string; von: number; bis: number};
const WOERTER: W[] = (WORTE as W[]).map((w) => ({wort: w.wort, von: video(w.von), bis: video(w.bis)}));
const ROT_WOERTER = ["niemand", "offen", "raum", "nichts", "staub", "hinter", "live", "fußspuren"];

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
  const rot = ROT_WOERTER.includes(text.toLowerCase());
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: 1920 * 0.72, transform: `translateY(-50%) scale(${0.9 + 0.1 * pop})`, textAlign: "center", fontFamily: SCHRIFT, fontWeight: 700, fontSize: 92, textTransform: "uppercase", color: rot ? ROT : "#F2F2F2", textShadow: "0 4px 24px rgba(0,0,0,0.95), 0 0 3px #000", opacity: pop}}>
      {text}
    </div>
  );
};

const Dialog: React.FC<{t: number; von: number; bis: number; text: string; wer: string}> = ({t, von, bis, text, wer}) => {
  if (t < von || t > bis) return null;
  const o = ein(t, von, 0.2) * (1 - ein(t, bis - 0.3, 0.3));
  return (
    <div style={{position: "absolute", left: 70, right: 70, top: 1920 * 0.7, transform: "translateY(-50%)", textAlign: "center", opacity: o}}>
      <div style={{fontFamily: MONO, fontSize: 30, letterSpacing: 6, color: "#BBBBBB", marginBottom: 12}}>{wer}</div>
      <div style={{fontFamily: SCHRIFT, fontWeight: 600, fontStyle: "italic", fontSize: 64, lineHeight: 1.2, color: "#FFFFFF", textShadow: "0 4px 24px rgba(0,0,0,0.95)"}}>„{text}“</div>
    </div>
  );
};

export const Kamera17Folge2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);

  const imDialog = (t >= T.daniel && t < T.daniel + 4.0) || (t >= T.kessler && t < T.kessler + 4.8);
  const folge3 = t >= T.schwarz + 0.6;

  let osd: React.ReactNode = null;
  if (t >= 32.0 && t < 37.9) osd = <Osd cam="CAM 17" zeit={zeitText(2 * 3600 + 13 * 60 + (t - 32) * 2)} rechts="PLAYBACK" />;
  if (t >= 50.24 && t < 55.58) osd = <Osd cam="CAM 01" zeit={zeitText(2 * 3600 + 24 * 60 - (t - 50.24) * 60)} rechts="◄◄ REWIND" />;
  if (t >= 55.58 && t < T.uhrzeit) osd = <Osd cam="CAM 01" zeit={zeitText(2 * 3600 + 24 * 60 + 13 + (t - 55.58))} rechts="PLAYBACK" />;
  if (t >= T.uhrzeit && t < T.schwarz) osd = <Osd cam="CAM 01" zeit={zeitText(6 * 3600 + 14 * 60 + 7 + (t - T.uhrzeit))} rechts="LIVE" rot />;

  return (
    <AbsoluteFill style={{background: "#000"}}>
      <Schriften />
      {SZENEN.map((s, i) => (
        <Sequence key={i} from={f(s.von)} durationInFrames={Math.max(1, f(s.bis) - f(s.von))}>
          <Bild s={s} t={t} />
        </Sequence>
      ))}
      <Korn />
      {osd}

      {t < T.schwarz && !imDialog ? <Untertitel t={t} /> : null}
      <Dialog t={t} von={T.daniel} bis={T.daniel + 4.0} wer="DANIEL" text="Sie stand da. Elf Minuten lang. Schauen Sie selbst." />
      <Dialog t={t} von={T.kessler} bis={T.kessler + 4.8} wer="KESSLER" text="Daniel … Kamera 17 ist seit drei Jahren abgeschaltet." />

      {folge3 ? (
        <AbsoluteFill style={{justifyContent: "center", alignItems: "center", flexDirection: "column", opacity: ein(t, T.schwarz + 0.6, 0.6)}}>
          <div style={{fontFamily: MONO, fontSize: 54, letterSpacing: 14, color: "#E8E8E8"}}>KAMERA 17</div>
          <div style={{fontFamily: SCHRIFT, fontWeight: 700, fontSize: 96, color: ROT, marginTop: 20}}>FOLGE 3</div>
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
        <Audio src={staticFile(P("daniel.mp3"))} volume={0.9} />
      </Sequence>
      <Sequence from={f(T.kessler)}>
        <Audio src={staticFile(P("kessler.mp3"))} volume={0.95} />
      </Sequence>

      <Geraeusch name="bass_drop" bei={0} lautstaerke={0.45} />
      <Geraeusch name="herzschlag" bei={0.6} lautstaerke={0.3} />
      <Geraeusch name="flackern" bei={6.8} lautstaerke={0.4} />
      <Geraeusch name="klack_tief" bei={video(9.4)} lautstaerke={0.4} />
      <Geraeusch name="schritt" bei={13.7} lautstaerke={0.35} />
      <Geraeusch name="schritt" bei={14.4} lautstaerke={0.3} />
      <Geraeusch name="tropfen" bei={video(17.94)} lautstaerke={0.45} />
      <Geraeusch name="glocke" bei={24.5} lautstaerke={0.12} />
      <Geraeusch name="ding_tief" bei={T.kessler + 3.6} lautstaerke={0.35} />
      <Geraeusch name="flackern" bei={49.8} lautstaerke={0.4} />
      <Geraeusch name="whoosh_rueckwaerts" bei={50.3} lautstaerke={0.35} />
      <Geraeusch name="herzschlag" bei={55.7} lautstaerke={0.35} />
      <Geraeusch name="spannung" bei={T.uhrzeit} lautstaerke={0.3} />
      <Geraeusch name="bass_drop" bei={T.live} lautstaerke={0.5} />
      <Geraeusch name="flackern" bei={T.schwarz - 0.4} lautstaerke={0.45} />
    </AbsoluteFill>
  );
};
