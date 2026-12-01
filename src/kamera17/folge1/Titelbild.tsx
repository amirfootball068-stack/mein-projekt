import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {MONO, SCHRIFT, Schriften} from "../../stil";

/** Titelbild (Cover) fuer Folge 1 – wichtig: alles im mittleren 3:4-Bereich (Profil-Raster) */
const ROT = "#FF2A2A";
export const Kamera17Titelbild: React.FC<{folge: number; untertitel: string; bild?: string}> = ({folge, untertitel, bild}) => (
  <AbsoluteFill style={{background: "#000"}}>
    <Schriften />
    <AbsoluteFill style={{filter: "grayscale(1) contrast(1.3) brightness(0.95)"}}>
      <Img src={staticFile(bild ?? "kamera17/folge1/bilder/blick.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.35)", transformOrigin: "50% 30%"}} />
    </AbsoluteFill>
    <AbsoluteFill style={{background: "repeating-linear-gradient(rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 2px, transparent 4px)"}} />
    <AbsoluteFill style={{background: "linear-gradient(rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.85) 70%, rgba(0,0,0,0.95) 100%)"}} />
    {/* Kamera-Einblendung */}
    <div style={{position: "absolute", left: 70, right: 70, top: 300, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 44, color: "#E8E8E8"}}>
      <span>CAM 17 · 02:13:07</span>
      <span><span style={{color: ROT}}>●</span> REC</span>
    </div>
    {/* Titelblock im 3:4-Bereich (y ≈ 240 … 1680) */}
    <div style={{position: "absolute", left: 0, right: 0, top: 1110, textAlign: "center"}}>
      <div style={{fontFamily: MONO, fontSize: 64, letterSpacing: 22, color: "#F2F2F2", textShadow: "0 0 20px rgba(0,0,0,0.9)"}}>KAMERA 17</div>
      <div style={{display: "inline-block", marginTop: 26, padding: "10px 44px", background: ROT, fontFamily: SCHRIFT, fontWeight: 700, fontSize: 150, lineHeight: 1.05, color: "#000"}}>FOLGE {folge}</div>
      <div style={{marginTop: 34, fontFamily: SCHRIFT, fontWeight: 700, fontSize: 66, color: "#FFFFFF", textShadow: "0 4px 24px #000"}}>{untertitel}</div>
    </div>
  </AbsoluteFill>
);
