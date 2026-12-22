import React from "react";
import {Composition} from "remotion";
import {Testbild} from "./testbild/Testbild";
import {EinProzent, DAUER as BSP_DAUER} from "./beispiel/EinProzent";
import {MeinVideo, MEIN_VIDEO_DAUER} from "./video/MeinVideo";
import {Profilbild} from "./profilbild/Profilbild";
import {Folge1, FOLGE1_DAUER} from "./serie/folge1/Folge1";
import {GtaVideo1, GTA1_DAUER} from "./gta/video1/GtaVideo1";
import {GtaVideo2, GTA2_DAUER} from "./gta/video2/GtaVideo2";
import {Kamera17Folge1, K17F1_DAUER} from "./kamera17/folge1/Kamera17Folge1";
import {Kamera17Titelbild} from "./kamera17/folge1/Titelbild";
import {Kamera17Folge2, K17F2_DAUER} from "./kamera17/folge2/Kamera17Folge2";
import {Rezept, rezeptDauer} from "./rezepte/Rezept";
import {R01} from "./rezepte/r01";
import {R02} from "./rezepte/r02";
import {R03} from "./rezepte/r03";
import {R04} from "./rezepte/r04";
import {R05} from "./rezepte/r05";
import {R06} from "./rezepte/r06";
import {R07} from "./rezepte/r07";
import {R08} from "./rezepte/r08";
import {R09} from "./rezepte/r09";
import {R10} from "./rezepte/r10";
import {R11} from "./rezepte/r11";
import {R12} from "./rezepte/r12";
import {R13} from "./rezepte/r13";
import {R14} from "./rezepte/r14";
import {R15} from "./rezepte/r15";
import {R16} from "./rezepte/r16";
import {R17} from "./rezepte/r17";
import {R18} from "./rezepte/r18";
import {R19} from "./rezepte/r19";
import {R20} from "./rezepte/r20";
import {R21} from "./rezepte/r21";
import {R22} from "./rezepte/r22";
import {R23} from "./rezepte/r23";
import {R24} from "./rezepte/r24";
import {R25} from "./rezepte/r25";
import {R26} from "./rezepte/r26";
import {R27} from "./rezepte/r27";
import {R28} from "./rezepte/r28";

const FPS = 30;
const hochkant = {width: 1080, height: 1920, fps: FPS};

export const Root: React.FC = () => (
  <>
    {/* Dein Video */}
    <Composition id="MeinVideo" component={MeinVideo} durationInFrames={Math.ceil(MEIN_VIDEO_DAUER * FPS)} {...hochkant} />
    {/* GTA-Account, Video 1 */}
    <Composition id="GtaVideo1" component={GtaVideo1} durationInFrames={Math.ceil(GTA1_DAUER * FPS)} {...hochkant} />
    <Composition id="Kamera17Titelbild1" component={Kamera17Titelbild} durationInFrames={1} {...hochkant} defaultProps={{folge: 1, untertitel: "Die Frau nach Mitternacht"}} />
    {/* loeffelweise – Schnell & Einfach */}
    <Composition id="Rezept01" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R01) * 30)} {...hochkant} defaultProps={{daten: R01}} />
    <Composition id="Rezept02" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R02) * 30)} {...hochkant} defaultProps={{daten: R02}} />
    <Composition id="Rezept03" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R03) * 30)} {...hochkant} defaultProps={{daten: R03}} />
    <Composition id="Rezept04" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R04) * 30)} {...hochkant} defaultProps={{daten: R04}} />
    <Composition id="Rezept05" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R05) * 30)} {...hochkant} defaultProps={{daten: R05}} />
    <Composition id="Rezept06" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R06) * 30)} {...hochkant} defaultProps={{daten: R06}} />
    <Composition id="Rezept07" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R07) * 30)} {...hochkant} defaultProps={{daten: R07}} />
    <Composition id="Rezept08" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R08) * 30)} {...hochkant} defaultProps={{daten: R08}} />
    <Composition id="Rezept09" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R09) * 30)} {...hochkant} defaultProps={{daten: R09}} />
    <Composition id="Rezept10" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R10) * 30)} {...hochkant} defaultProps={{daten: R10}} />
    <Composition id="Rezept11" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R11) * 30)} {...hochkant} defaultProps={{daten: R11}} />
    <Composition id="Rezept12" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R12) * 30)} {...hochkant} defaultProps={{daten: R12}} />
    <Composition id="Rezept13" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R13) * 30)} {...hochkant} defaultProps={{daten: R13}} />
    <Composition id="Rezept14" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R14) * 30)} {...hochkant} defaultProps={{daten: R14}} />
    <Composition id="Rezept15" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R15) * 30)} {...hochkant} defaultProps={{daten: R15}} />
    <Composition id="Rezept16" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R16) * 30)} {...hochkant} defaultProps={{daten: R16}} />
    <Composition id="Rezept17" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R17) * 30)} {...hochkant} defaultProps={{daten: R17}} />
    <Composition id="Rezept18" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R18) * 30)} {...hochkant} defaultProps={{daten: R18}} />
    <Composition id="Rezept19" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R19) * 30)} {...hochkant} defaultProps={{daten: R19}} />
    <Composition id="Rezept20" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R20) * 30)} {...hochkant} defaultProps={{daten: R20}} />
    <Composition id="Rezept21" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R21) * 30)} {...hochkant} defaultProps={{daten: R21}} />
    <Composition id="Rezept22" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R22) * 30)} {...hochkant} defaultProps={{daten: R22}} />
    <Composition id="Rezept23" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R23) * 30)} {...hochkant} defaultProps={{daten: R23}} />
    <Composition id="Rezept24" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R24) * 30)} {...hochkant} defaultProps={{daten: R24}} />
    <Composition id="Rezept25" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R25) * 30)} {...hochkant} defaultProps={{daten: R25}} />
    <Composition id="Rezept26" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R26) * 30)} {...hochkant} defaultProps={{daten: R26}} />
    <Composition id="Rezept27" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R27) * 30)} {...hochkant} defaultProps={{daten: R27}} />
    <Composition id="Rezept28" component={Rezept} durationInFrames={Math.ceil(rezeptDauer(R28) * 30)} {...hochkant} defaultProps={{daten: R28}} />
    <Composition id="Kamera17Folge2" component={Kamera17Folge2} durationInFrames={Math.ceil(K17F2_DAUER * 30)} {...hochkant} />
    <Composition id="Kamera17Titelbild2" component={Kamera17Titelbild} durationInFrames={1} {...hochkant} defaultProps={{folge: 2, untertitel: "Die Aufnahme", bild: "kamera17/folge2/bilder/b12.jpg"}} />
    <Composition id="Kamera17Folge1" component={Kamera17Folge1} durationInFrames={Math.ceil(K17F1_DAUER * 30)} {...hochkant} />
    <Composition id="GtaVideo2" component={GtaVideo2} durationInFrames={Math.ceil(GTA2_DAUER * FPS)} {...hochkant} />
    {/* Serie „Die perfekte Açaí-Bowl“ (Instagram Reels) */}
    <Composition id="Folge1" component={Folge1} durationInFrames={Math.ceil(FOLGE1_DAUER * FPS)} {...hochkant} />
    {/* Profilbild fuer TikTok (quadratisch) */}
    <Composition id="Profilbild" component={Profilbild} durationInFrames={1} width={1080} height={1080} fps={FPS} />
    {/* Testbild: zeigt, ob alles eingerichtet ist */}
    <Composition id="Testbild" component={Testbild} durationInFrames={5 * FPS} {...hochkant} />
    {/* Beispielvideo aus dem Kurs */}
    <Composition
      id="EinProzent"
      component={EinProzent}
      durationInFrames={Math.round(BSP_DAUER * FPS)}
      {...hochkant}
      defaultProps={{ton: true, fassung: "final" as const}}
    />
  </>
);
