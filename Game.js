import kaplay from "https://unpkg.com/kaplay@4000.0.0-alpha.27.1/dist/kaplay.mjs"
const kap = kaplay({
    canvas: document.getElementById("screen"),
    width: 1366,
    height: 768,
    loadingScreen: false
});

let assets = [];

async function addAssets() {
    const r = await fetch("data/assets.json");
    assets = await r.json();
    kap.loadFont("VCR", "assets/VCR.ttf");
    kap.loadShaderURL("lines", null, "assets/shaders/lines.frag");

    await Promise.all(
    assets.map((a) => {
        if (a.type === "sprite") return kap.loadSprite(a.name, a.src, a.options);
        if (a.type === "music") return kap.loadMusic(a.name, a.src);
        if (a.type === "sound") return kap.loadSound(a.name, a.src);
        if (a.type === "shader") return kap.loadShaderURL(a.name, null, a.src);
        if (a.type === "sheet") return kap.loadSpriteAtlas(a.src, a.data);
    })
  );
}
function getAsset(path) {
    for (let index = 0; index < assets.length; index++) {
        if (assets[index].src === path) {
            return assets[index].name;
        }
    }
        alert("Missing asset:" + path);
    return;
}

kap.load(addAssets());
kap.setBackground(0,0,0);
let inMenu = false;
kap.onLoad(() => {
    inMenu = true;
    renderMenu();
});
function rebindKey(str){
    rebinding=true;
    replacingmechanic=str;
}
document.addEventListener("keydown", (e) => {
    if (!rebinding) return;
    setKey(replacingmechanic,e.key);
    rebinding = false;
});
function renderCredits(){
    const backtext= kap.add([
    kap.text(`Back`, {size: 60, font: "VCR"}),
    kap.pos(25, 25),
    kap.color(255,255,255),
    kap.fixed(),
    kap.area(),
    kap.z(2),
    "credits",
    ]);
    const artisttext= kap.add([
    kap.text(`Artist & Minor Coding Help: Aloe`, {size: 50, font: "VCR"}),
    kap.pos(683, 100),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("center"),
    kap.area(),
    kap.z(2),
    "credits",
    ]);
    const designertext= kap.add([
    kap.text(`Designer/Coder: IGP`, {size: 50, font: "VCR"}),
    kap.pos(683, 160),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("center"),
    kap.area(),
    kap.z(2),
    "credits",
    ]);
    const soundfxtext= kap.add([
    kap.text(`Sound Effects: FNAF1,UCN`, {size: 50, font: "VCR"}),
    kap.pos(683, 220),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("center"),
    kap.area(),
    kap.z(2),
    "credits",
    ]);
    backtext.onClick(() => {
    inMenu=true
    inSettings=false;
    kap.destroyAll("credits")
    renderMenu()
    const sound= getAsset("assets/sfx/blip.wav");
    kap.play(sound);
    });
}
function renderSettings(){
    const keybindstext= kap.add([
    kap.text(`Keybinds:`, {size: 30, font: "VCR"}),
    kap.pos(1350, 50),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.z(2),
    "settings",
    ]);
    const leftdoortext= kap.add([
    kap.text(`Left Door:${getKey("leftdoor")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 100),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const middledoortext= kap.add([
    kap.text(`Middle Door:${getKey("middledoor")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 140),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const rightdoortext= kap.add([
    kap.text(`Right Door:${getKey("rightdoor")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 180),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const masktext= kap.add([
    kap.text(`Mask:${getKey("mask")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 220),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const flashlighttext= kap.add([
    kap.text(`Flashlight:${getKey("flashlight")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 260),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const camstext= kap.add([
    kap.text(`Open/Close Camera:${getKey("cams")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 300),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const cam1text= kap.add([
    kap.text(`Camera 1:${getKey("cam1")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 340),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const cam2text= kap.add([
    kap.text(`Camera 2:${getKey("cam2")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 380),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const cam3text= kap.add([
    kap.text(`Camera 3:${getKey("cam3")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 420),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const lolbitkey1text= kap.add([
    kap.text(`Lolbit Key 1:${getKey("lolbitkey1")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 460),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const lolbitkey2text= kap.add([
    kap.text(`Lolbit Key 2:${getKey("lolbitkey2")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 500),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const omctext= kap.add([
    kap.text(`Catch Fish:${getKey("omc")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 540),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const windingtext= kap.add([
    kap.text(`Wind Music Box:${getKey("winding")}`, {size: 30, font: "VCR"}),
    kap.pos(1350, 580),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    const keybindingtext= kap.add([
    kap.text(`Click and Press a Key To Rebind`, {size: 30, font: "VCR"}),
    kap.pos(1350, 620),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("right"),
    kap.z(2),
    "settings",
    ]);
    
    const backtext= kap.add([
    kap.text(`Back`, {size: 60, font: "VCR"}),
    kap.pos(25, 25),
    kap.color(255,255,255),
    kap.fixed(),
    kap.area(),
    kap.z(2),
    "settings",
    ]);
    backtext.onClick(() => {
    inMenu=true
    inSettings=false;
    kap.destroyAll("settings")
    renderMenu()
    const sound= getAsset("assets/sfx/blip.wav");
    kap.play(sound);
    });
    leftdoortext.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("leftdoor");
     });
    middledoortext.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("middledoor");
     });
    rightdoortext.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("rightdoor");
     });
    camstext.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("cams");
     });
    cam1text.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("cam1");
     });
    cam2text.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("cam2");
     });
    cam3text.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("cam3");
     });
    lolbitkey1text.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("lolbitkey1");
     });
    lolbitkey2text.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("lolbitkey2");
     });
    masktext.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("mask");
     });
    flashlighttext.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("flashlight");
     });
    omctext.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("omc");
     });
    windingtext.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        rebindKey("winding");
     });
}
async function rendernightStart(){
    if (nightnumber===0){
        nightnumber++;
    } 
    if (!challenges.aggressive){
        witheredfoxyWaitTimer=Math.floor(Math.random()*6)*1000+17000-(getAi("witheredfoxy")*500);
    }
    if (challenges.aggressive){
        witheredfoxyWaitTimer=Math.floor(Math.random()*3)*1000+15000-(getAi("witheredfoxy")*500);
    }
    if (!challenges.aggressive){
        bonnieWaitTimer=Math.floor(Math.random()*3)*1000+11000-(getAi("bonnie")*250);
    }
    if (challenges.aggressive){
        bonnieWaitTimer=Math.floor(Math.random()*3)*1000+9000-(getAi("bonnie")*250);
    }
    if (!challenges.aggressive){
        chicaWaitTimer=Math.floor(Math.random()*3)*1000+12000-(getAi("chica")*250);
    }
    if (challenges.aggressive){
        chicaWaitTimer=Math.floor(Math.random()*3)*1000+10000-(getAi("chica")*250);
    }
    if (!challenges.aggressive){
        goldenfreddyWaitTimer=Math.floor(Math.random()*6)*1000+10000-(getAi("goldenfreddy")*250);
      }
    if (challenges.aggressive){
        goldenfreddyWaitTimer=Math.floor(Math.random()*4)*1000+7000-(getAi("goldenfreddy")*250);
      }
    if (!challenges.aggressive){
        lolbitWaitTimer=Math.floor(Math.random()*11)*1000+30000-(getAi("lolbit")*500);
    }
    if (challenges.aggressive){
        lolbitWaitTimer=Math.floor(Math.random()*6)*1000+20000-(getAi("lolbit")*500);
    }
    if (!challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*4)*1000+7000-getAi("funtimefoxy")*100;
     }
    if (challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*3)*1000+6000-getAi("funtimefoxy")*100;
     }
    const nightnumbertext= kap.add([
    kap.text(`Night:${nightnumber}`, {size: 60, font: "VCR"}),
    kap.pos(683, 200),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(2),
    "nightstart",
    ]);
    await kap.wait(3);
    kap.destroyAll("nightstart");
    inGame=true;  
    playnight=true;
    const sound= getAsset("assets/sfx/ambience.wav");
    ambience=kap.play(sound, {loop: true});
    const sound2 = getAsset("assets/sfx/musicbox.wav");
    marionettesound=kap.play(sound2,{loop:true},{volume:0});
    marionettesound.volume=0;
    renderGame();
    renderPower();  
    renderTime();
}
async function rendercustomnightStart(){
     if (!challenges.aggressive){
        witheredfoxyWaitTimer=Math.floor(Math.random()*6)*1000+17000-(getAi("witheredfoxy")*500);
    }
    if (challenges.aggressive){
        witheredfoxyWaitTimer=Math.floor(Math.random()*3)*1000+15000-(getAi("witheredfoxy")*500);
    }
    if (!challenges.aggressive){
        bonnieWaitTimer=Math.floor(Math.random()*3)*1000+11000-(getAi("bonnie")*250);
    }
    if (challenges.aggressive){
        bonnieWaitTimer=Math.floor(Math.random()*3)*1000+9000-(getAi("bonnie")*250);
    }
    if (!challenges.aggressive){
        chicaWaitTimer=Math.floor(Math.random()*3)*1000+12000-(getAi("chica")*250);
    }
    if (challenges.aggressive){
        chicaWaitTimer=Math.floor(Math.random()*3)*1000+10000-(getAi("chica")*250);
    }
    if (!challenges.aggressive){
        goldenfreddyWaitTimer=Math.floor(Math.random()*6)*1000+10000-(getAi("goldenfreddy")*250);
      }
    if (challenges.aggressive){
        goldenfreddyWaitTimer=Math.floor(Math.random()*4)*1000+7000-(getAi("goldenfreddy")*250);
      }
    if (!challenges.aggressive){
        lolbitWaitTimer=Math.floor(Math.random()*11)*1000+30000-(getAi("lolbit")*500);
    }
    if (challenges.aggressive){
        lolbitWaitTimer=Math.floor(Math.random()*6)*1000+20000-(getAi("lolbit")*500);
    }
    if (!challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*4)*1000+7000-getAi("funtimefoxy")*100;
     }
    if (challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*3)*1000+6000-getAi("funtimefoxy")*100;
     }
    const customnighttext= kap.add([
    kap.text(`Custom Night`, {size: 60, font: "VCR"}),
    kap.pos(683, 200),
    kap.color(255,255,255),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(2),
    "nightstart",
    ]);
    await kap.wait(3);
    kap.destroyAll("nightstart");
    inGame=true;
    playcustom=true
    const sound= getAsset("assets/sfx/ambience.wav");
    ambience=kap.play(sound,{loop: true});
    const sound2 = getAsset("assets/sfx/musicbox.wav");
    marionettesound=kap.play(sound2,{loop:true},{volume:0});
    marionettesound.volume=0;
    renderGame();
    renderPower();  
    renderTime();
}
function rendernightWin(){
    kap.destroyAll("game");
    inGame=false;
    ambience.stop();
    leftdoor = null;
    rightdoor = null;
    middledoor = null;
    office = null;
    ta = null;
    cam=null;
    mask=null;
    flashlight=null;
    tablecam=null;
    wf=null;
    bonnie=null;
    chica=null;
    usageBars=null;
    marionette=null;
    gf=null;
    foxy=null;
    lb=null;
    ftf=null
    const nightwinnerText = kap.add([
        kap.text("6AM", {size: 80, font: "VCR"}),
        kap.pos(683, 300),
        kap.color(255,255,255),
        kap.anchor("center"),
        kap.fixed(),
        kap.z(6),
        "win",
        ]);
    nightnumber++;
    const sound= getAsset("assets/sfx/nightwinner.wav")
    nightsound=kap.play(sound);
    nightsound.onEnd(()=>{
         poweredout=false;
         flashCounter=0;
         power=100;
         seconds=0;
         minutes=0;
         powerDrain=0;
         state.cam=0;
         state.mask=false;
         state.flashlight=false;
         state.leftdoor=false;
         state.middledoor=false;
         state.rightdoor=false;
         foxyKillTimer=0;
         foxyTimer=10000;
         freddyTimer=0;
         witheredfoxyTimer=0;
         witheredfoxy=false;
         lolbitisPlaying=false;
         lolbitTimer=0;
         windingTimer=0;
         musicBox=100;
         musicBoxTimer=0;
         goldenfreddy=false;
         goldenfreddySpawnTimer=0;
         goldenfreddyTimer=0;
         bonnieTimer=0;
         chicaTimer=0;
         funtimefoxyTimer=0;
         setPosition("foxy",1);
         setPosition("bonnie",1);
         setPosition("chica",1);
         setPosition("marionette",2);
         setPosition("freddy",0);
         setPosition("funtimefoxy",1);
        kap.destroyAll("win");
        if (nightnumber<6){
        rendernightStart();
        }
    });
}
let customnight=null;
let customstars=null;
function renderCustomNightBackground(){
    const customnightSrc = getAsset("assets/customnightMenu.png");
    if (!customnight) {
        customnight = kap.add([
        kap.sprite(customnightSrc),
        kap.pos(0,0),
        kap.fixed(),
        kap.opacity(1),
        kap.z(2),
        "customnightBackground",
        ]);
   }
    const customstarsSrc = getAsset("assets/challengeWin.png");
    if (!customstars) {
        customstars = kap.add([
        kap.sprite(customstarsSrc),
        kap.pos(736,643),
        kap.fixed(),
        kap.scale(1.5),
        kap.opacity(0.8),
        kap.z(3),
        "customnightBackground",
        ]);
    }
}
function renderCustomNight(){
    const setall0= kap.add([
    kap.text("Set All 0", {size: 32, font: "VCR"}),
    kap.pos(1140, 35),
    kap.color(94,92,92),
    kap.fixed(),
    kap.z(2),
    kap.area(),
    "customnight",
    ]); 
    const setall20= kap.add([
    kap.text("Set All 20", {size: 30, font: "VCR"}),
    kap.pos(1140, 130),
    kap.color(94,92,92),
    kap.fixed(),
    kap.z(2),
    kap.area(),
    "customnight",
    ]); 
    const hardmodetext= kap.add([
    kap.text(`Hardmode:${hardmodestring}`, {size: 30, font: "VCR"}),
    kap.pos(90, 80),
    kap.color(94,92,92),
    kap.fixed(),
    kap.z(2),
    kap.area(),
    "customnight",
    ]);
    const longnightstext= kap.add([
    kap.text(`Long Nights:${longnightsstring}`, {size: 27, font: "VCR"}),
    kap.pos(440, 80),
    kap.color(94,92,92),
    kap.fixed(),
    kap.z(2),
    kap.area(),
    "customnight",
    ]); 
const aggressivetext= kap.add([
    kap.text(`Aggressive:${aggressivestring}`, {size: 28, font: "VCR"}),
    kap.pos(780, 80),
    kap.color(94,92,92),
    kap.fixed(),
    kap.z(2),
    kap.area(),
    "customnight",
    ]);
 const challengeleft= kap.add([
    kap.rect(70,92),
    kap.pos(130, 613),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
 const challengeright= kap.add([
    kap.rect(70,92),
    kap.pos(859, 613),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
  const foxyaitext= kap.add([
    kap.text(`${getAi("foxy")}`, {size: 25, font: "VCR"}),
    kap.pos(149, 327),
    kap.color(94,92,92),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(2),
    "customnight",
    ]);
const bonnieaitext= kap.add([
    kap.text(`${getAi("bonnie")}`, {size: 25, font: "VCR"}),
    kap.pos(349, 327),
    kap.color(94,92,92),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(2),
    "customnight",
    ]); 
const freddyaitext= kap.add([
    kap.text(`${getAi("freddy")}`, {size: 25, font: "VCR"}),
    kap.pos(549, 327),
    kap.color(94,92,92),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(2),
    "customnight",
    ]);  
const chicaaitext= kap.add([
    kap.text(`${getAi("chica")}`, {size: 25, font: "VCR"}),
    kap.pos(749, 327),
    kap.color(94,92,92),
    kap.anchor("center"),
    kap.fixed(),
    kap.z(2),
    "customnight",
    ]);  
const funtimefoxyaitext= kap.add([
    kap.text(`${getAi("funtimefoxy")}`, {size: 25, font: "VCR"}),
    kap.pos(949, 327),
    kap.color(94,92,92),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(2),
    "customnight",
    ]);  
const marionetteaitext= kap.add([
    kap.text(`${getAi("marionette")}`, {size: 25, font: "VCR"}),
    kap.pos(149, 502),
    kap.color(94,92,92),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(2),
    "customnight",
    ]);
const witheredfoxyaitext= kap.add([
    kap.text(`${getAi("witheredfoxy")}`, {size: 25, font: "VCR"}),
    kap.pos(349, 502),
    kap.color(94,92,92),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(2),
    "customnight",
    ]);
const lolbittext= kap.add([
    kap.text(`${getAi("lolbit")}`, {size: 25, font: "VCR"}),
    kap.pos(549, 502),
    kap.color(94,92,92),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(2),
    "customnight",
    ]);
const goldenfreddyaitext= kap.add([
    kap.text(`${getAi("goldenfreddy")}`, {size: 25, font: "VCR"}),
    kap.pos(749, 502),
    kap.color(94,92,92),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(2),
    "customnight",
    ]);
const omcaitext= kap.add([
    kap.text(`${getAi("omc")}`, {size: 25, font: "VCR"}),
    kap.pos(949, 502),
    kap.color(94,92,92),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(2),
    "customnight",
    ]);
const customnightStartText= kap.add([
    kap.text("Start Night", {size: 50, font: "VCR"}),
    kap.pos(1000, 630),
    kap.color(94,92,92),
    kap.fixed(),
    kap.z(2),
    "customnight",
    ]);
    const challengeText= kap.add([
    kap.text(`${challengelist[challengenumber]}`, {size: 40, font: "VCR"}),
    kap.pos(530, 666),
    kap.color(94,92,92),
    kap.fixed(),
    kap.anchor("center"),
    kap.z(3),
    "customnight",
    ]);
    const customnightStart= kap.add([
    kap.rect(328,132),
    kap.pos(1000, 593),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const foxydecreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(71, 308),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const foxyincreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(171, 308),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const bonniedecreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(271, 308),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const bonnieincreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(371, 308),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const freddydecreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(471, 308),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const freddyincreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(571, 308),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const chicadecreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(671, 308),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const chicaincreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(771, 308),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const funtimefoxydecreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(871, 308),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const funtimefoxyincreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(971, 308),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const marionettedecreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(71, 485),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const marionetteincreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(171, 485),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const witheredfoxydecreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(271, 485),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const witheredfoxyincreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(371, 485),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const lolbitdecreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(471, 485),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const lolbitincreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(571, 485),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const goldenfreddydecreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(671, 485),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const goldenfreddyincreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(771, 485),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const omcdecreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(871, 485),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    const omcincreaseAi= kap.add([
    kap.rect(55,36),
    kap.pos(971, 485),
    kap.color(94,92,92),
    kap.opacity(0),
    kap.fixed(),
    kap.z(3),
    kap.area(),
    "customnight",
    ]);
    foxydecreaseAi.onClick(() => {
        increaseAi("foxy",-1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    foxyincreaseAi.onClick(() => {
        increaseAi("foxy",1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    bonniedecreaseAi.onClick(() => {
        increaseAi("bonnie",-1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    bonnieincreaseAi.onClick(() => {
        increaseAi("bonnie",1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    freddydecreaseAi.onClick(() => {
        increaseAi("freddy",-1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    freddyincreaseAi.onClick(() => {
        increaseAi("freddy",1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    chicadecreaseAi.onClick(() => {
        increaseAi("chica",-1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    chicaincreaseAi.onClick(() => {
        increaseAi("chica",1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    funtimefoxydecreaseAi.onClick(() => {
        increaseAi("funtimefoxy",-1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    funtimefoxyincreaseAi.onClick(() => {
        increaseAi("funtimefoxy",1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    marionettedecreaseAi.onClick(() => {
        increaseAi("marionette",-1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    marionetteincreaseAi.onClick(() => {
        increaseAi("marionette",1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    witheredfoxydecreaseAi.onClick(() => {
        increaseAi("witheredfoxy",-1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    witheredfoxyincreaseAi.onClick(() => {
        increaseAi("witheredfoxy",1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    lolbitdecreaseAi.onClick(() => {
        increaseAi("lolbit",-1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    lolbitincreaseAi.onClick(() => {
        increaseAi("lolbit",1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    goldenfreddydecreaseAi.onClick(() => {
        increaseAi("goldenfreddy",-1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    goldenfreddyincreaseAi.onClick(() => {
        increaseAi("goldenfreddy",1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    omcdecreaseAi.onClick(() => {
        increaseAi("omc",-1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    omcincreaseAi.onClick(() => {
        increaseAi("omc",1);
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    challengeleft.onClick(() => {
        challengenumber--;
        if (challengenumber<1){
            challengenumber=8;
        }
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    challengeright.onClick(() => {
        challengenumber++;
        if (challengenumber>8){
            challengenumber=1;
        }
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
    });
    setall0.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        setAi("foxy",0);
        setAi("bonnie",0);
        setAi("freddy",0);
        setAi("chica",0);
        setAi("funtimefoxy",0);
        setAi("marionette",0);
        setAi("witheredfoxy",0);
        setAi("lolbit",0);
        setAi("goldenfreddy",0);
        setAi("omc",0);
    });
    setall20.onClick(() => {
        const sound= getAsset("assets/sfx/blip.wav");
        kap.play(sound);
        setAi("foxy",20);
        setAi("bonnie",20);
        setAi("freddy",20);
        setAi("chica",20);
        setAi("funtimefoxy",20);
        setAi("marionette",20);
        setAi("witheredfoxy",20);
        setAi("lolbit",20);
        setAi("goldenfreddy",20);
        setAi("omc",20);
    });
    hardmodetext.onClick(() => {
    hardmode=!hardmode;
    if (hardmode){
      hardmodestring="on";
    }
    if(!hardmode){
        hardmodestring="off";
    }
    const sound= getAsset("assets/sfx/blip.wav");
    kap.play(sound);
    });
    longnightstext.onClick(() => {
    challenges.longnights=!challenges.longnights;
    if (challenges.longnights){
      longnightsstring="on";
    }
    if(!challenges.longnights){
        longnightsstring="off";
    }
    const sound= getAsset("assets/sfx/blip.wav");
    kap.play(sound);
    });
    aggressivetext.onClick(() => {
    challenges.aggressive=!challenges.aggressive;
    if (challenges.aggressive){
        aggressivestring="on";
    }
    if(!challenges.aggressive){
        aggressivestring="off";
    }
    const sound= getAsset("assets/sfx/blip.wav");
    kap.play(sound);
    });
    customnightStart.onClick(() => {
    customstars.opacity=0;
    inCustomNight=false;  
    kap.destroyAll("customnight");
    customnight.opacity=0;
    customstars.opacity=0;
    rendercustomnightStart();
    });
}
function renderPower() {
    const powerText = kap.add([
        kap.text(`Power:${Math.floor(power)}%`, {size: 25, font: "VCR"}),
        kap.pos(5, 700),
        kap.color(150,150,150),
        kap.fixed(),
        kap.z(5),
        "power",
        "game",
        ]);
    const usage = kap.add([
        kap.text(`Usage:`, {size: 25, font: "VCR"}),
        kap.pos(5, 735),
        kap.color(150,150,150),
        kap.fixed(),
        kap.z(5),
        "power",
        "game",
        ]);
}
function rendercustomnightWin(){
    const winnerText = kap.add([
        kap.text("You Win!", {size: 100, font: "VCR"}),
        kap.pos(683, 100),
        kap.color(150,150,150),
        kap.anchor("center"),
        kap.fixed(),
        kap.z(6),
        "win",
        ]);
    const scoretext = kap.add([
        kap.text(`Score:${Math.floor(score)}`, {size: 50, font: "VCR"}),
        kap.pos(683, 400),
        kap.color(150,150,150),
        kap.anchor("center"),
        kap.fixed(),
        kap.z(6),
        "win",
        ]);
}
function customnightWin(){
    kap.destroyAll("game");
    if (challengelist[challengenumber]==="Challenge 1"){
        challenge1Win=true;
    }
    if (challengelist[challengenumber]==="Challenge 2"){
        challenge2Win=true;
    }
    if (challengelist[challengenumber]==="4/20"){
        challenge3Win=true;
    }
    if (challengelist[challengenumber]==="Challenge 4"){
        challenge4Win=true;
    }
    if (challengelist[challengenumber]==="Challenge 5"){
        challenge5Win=true;
    }
    if (challengelist[challengenumber]==="Top Shelf"){
        challenge6Win=true;
    }
    if (challengelist[challengenumber]==="Bottom Shelf"){
        challenge7Win=true;
    }
    if (challengelist[challengenumber]==="Challenge 8" && !hardmode && !challenges.aggressive &&!challenges.longnights){
        if (!challenge8Win){
        challenge8Win=true;
        numstars++;
        }
    }
    if (challengelist[challengenumber]==="Challenge 8" && !hardmode && challenges.aggressive && challenges.longnights){
        if (!challenge8ACWin){
        challenge8ACWin=true;
        numstars++;
        }
    }
    if (challengelist[challengenumber]==="Challenge 8" && hardmode && !challenges.aggressive && !challenges.longnights){
        if (!challenge8HRWin){
        challenge8HRWin=true;
        numstars++;
        }
    }
    if (challengelist[challengenumber]==="Challenge 8" && hardmode && challenges.aggressive && challenges.longnights){
        if (!challenge8HRACWin){
        challenge8HRACWin=true;
        numstars++;
        }
    }
    inGame=false;
    ambience.stop();
    winning=true;
    maxscore=getAi("foxy")*50+getAi("bonnie")*50+getAi("freddy")*50+getAi("chica")*50+getAi("funtimefoxy")*50+getAi("marionette")*50+getAi("witheredfoxy")*50+getAi("lolbit")*50+getAi("goldenfreddy")*50+getAi("omc")*50;
    if (hardmode){
        maxscore*=4;
    }
    if (challenges.longnights){
        maxscore*=2;
    }
    if (challenges.aggressive){
        maxscore*=1.25;
    }
    leftdoor = null;
    rightdoor = null;
    middledoor = null;
    office = null;
    ta = null;
    cam=null;
    mask=null;
    flashlight=null;
    tablecam=null;
    wf=null;
    bonnie=null;
    chica=null;
    usageBars=null;
    marionette=null;
    gf=null;
    foxy=null;
    lb=null;
    ftf=null;
    if (!winningisPlayed){
    const sound= getAsset("assets/sfx/winner.wav");
    nightsound=kap.play(sound);
    winningisPlayed=true;
    }
    nightsound.onEnd(()=>{
         winningisPlayed=false;
         winning=false;
         kap.destroyAll("win");
         poweredout=false;
         inMenu=true;
         flashCounter=0;
         power=100;
         seconds=0;
         minutes=0;
         powerDrain=0;
         state.cam=0;
         state.mask=false;
         state.flashlight=false;
         state.leftdoor=false;
         state.middledoor=false;
         state.rightdoor=false;
         foxyKillTimer=0;
         foxyTimer=10000;
         freddyTimer=0;
         witheredfoxyTimer=0;
         witheredfoxy=false;
         lolbitisPlaying=false;
         lolbitTimer=0;
         windingTimer=0;
         musicBox=100;
         musicBoxTimer=0;
         goldenfreddy=false;
         goldenfreddySpawnTimer=0;
         goldenfreddyTimer=0;
         bonnieTimer=0;
         chicaTimer=0;
         funtimefoxyTimer=0;
         score=0;
         setPosition("foxy",1);
         setPosition("bonnie",1);
         setPosition("chica",1);
         setPosition("marionette",2);
         setPosition("freddy",0);
         setPosition("funtimefoxy",1);
         renderMenu();
         });
}
function renderTime(){
    const time = [12, 1, 2, 3, 4, 5, 6,7,8,9,10,11,12];
    const amText = kap.add([
        kap.text(`${time[minutes]}AM`, {size: 45, font: "VCR"}),
        kap.pos(1305, 25),
        kap.color(150,150,150),
        kap.anchor("center"),
        kap.fixed(),
        kap.z(6),
        "time",
        "game",
        ]);
    const paddedseconds= String(Math.floor(seconds)).padStart(2,"0");
    const gametimeText = kap.add([
        kap.text(`${minutes}:${paddedseconds}`, {size: 30, font: "VCR"}),
        kap.pos(1270, 40),
        kap.color(150,150,150),
        kap.fixed(),
        kap.z(6),
        "time",
        "game",
        ]);
}
let menustar1=null;
let menustar2=null;
let menustar3=null;
let menustar4=null;
function renderMenu() {
    const menustar1Src = getAsset("assets/challengeWin.png");
    if (!menustar1) {
        menustar1 = kap.add([
        kap.sprite(menustar1Src),
        kap.pos(70,90),
        kap.fixed(),
        kap.scale(2),
        kap.opacity(0),
        kap.z(3),
        ]);
    }
    const menustar2Src = getAsset("assets/challenge8AC.png");
    if (!menustar2) {
        menustar2 = kap.add([
        kap.sprite(menustar2Src),
        kap.pos(70,90),
        kap.fixed(),
        kap.scale(2),
        kap.opacity(0),
        kap.z(3),
        ]);
    }
    const menustar3Src = getAsset("assets/challenge8HR.png");
    if (!menustar3) {
        menustar3 = kap.add([
        kap.sprite(menustar3Src),
        kap.pos(70,90),
        kap.fixed(),
        kap.scale(2),
        kap.opacity(0),
        kap.z(3),
        ]);
    }
    const menustar4Src = getAsset("assets/challenge8HRAC.png");
    if (!menustar4) {
        menustar4 = kap.add([
        kap.sprite(menustar4Src),
        kap.pos(70,90),
        kap.fixed(),
        kap.scale(2),
        kap.opacity(0),
        kap.z(3),
        ]);
    }
    const name = kap.add([
        kap.text(`FNAF CUSTOM NIGHT`, {size: 70, font: "VCR"}),
        kap.pos(30, 30),
        kap.color("#ffffff"),
        kap.fixed(),
        kap.z(2),
        "menu",
        ]);
    const play = kap.add([
        kap.text(`Play`, {size: 40, font: "VCR"}),
        kap.pos(70, 170),
        kap.color("#ffffff"),
        kap.fixed(),
        kap.z(5),
        kap.area(),
        "menu",
        ]);
    const continuee = kap.add([
        kap.text(`Continue`, {size: 40, font: "VCR"}),
        kap.pos(70, 230),
        kap.color(`${continuecolor}`),
        kap.fixed(),
        kap.z(2),
        kap.area(),
        "menu",
        ]);
    const custom = kap.add([
        kap.text(`Custom Night`, {size: 40, font: "VCR"}),
        kap.pos(70, 290),
        kap.color("#ffffff"),
        kap.fixed(),
        kap.z(2),
        kap.area(),
        "menu",
        ]);
    const settings = kap.add([
        kap.text(`Settings`, {size: 40, font: "VCR"}),
        kap.pos(70, 350),
        kap.color("#ffffff"),
        kap.fixed(),
        kap.z(2),
        kap.area(),
        "menu",
        ]);
    const credits = kap.add([
        kap.text(`Credits`, {size: 40, font: "VCR"}),
        kap.pos(70, 410),
        kap.color("#ffffff"),
        kap.fixed(),
        kap.z(2),
        kap.area(),
        "menu",
        ]);
    addLines();
    play.onClick(() => {
    menustar1.opacity=0;
    menustar2.opacity=0;
    menustar3.opacity=0;
    menustar4.opacity=0;
    playnight=true;
    nightnumber=1;
    continuecolor="#ffffff";
    kap.destroyAll("menu");
    inMenu = false; 
    const sound= getAsset("assets/sfx/blip.wav");
    kap.play(sound);
    rendernightStart()
});

continuee.onClick(() => {
if (nightnumber>0){
    menustar1.opacity=0;
    menustar2.opacity=0;
    menustar3.opacity=0;
    menustar4.opacity=0;
    playnight=true
    kap.destroyAll("menu");
    inMenu = false; 
    const sound= getAsset("assets/sfx/blip.wav");
    kap.play(sound);
    rendernightStart()
}
});

custom.onClick(() => {
    menustar1.opacity=0;
    menustar2.opacity=0;
    menustar3.opacity=0;
    menustar4.opacity=0;
    const sound= getAsset("assets/sfx/blip.wav");
    kap.play(sound);
    inMenu = false;
    inCustomNight=true;
    kap.destroyAll("menu");
    renderCustomNight();
    renderCustomNightBackground();
    customnight.opacity=1;
});
    settings.onClick(() => {
    menustar1.opacity=0;
    menustar2.opacity=0;
    menustar3.opacity=0;
    menustar4.opacity=0;
    const sound= getAsset("assets/sfx/blip.wav");
    kap.play(sound);
    inMenu = false;
    inSettings=true;
    kap.destroyAll("menu");
    renderSettings();
});
    credits.onClick(() => {
    menustar1.opacity=0;
    menustar2.opacity=0;
    menustar3.opacity=0;
    menustar4.opacity=0;
    const sound= getAsset("assets/sfx/blip.wav");
    kap.play(sound);
    inMenu = false;
    kap.destroyAll("menu");
    renderCredits();
});
    
}

function addLines() {
    if (!inMenu) return;
    let height = Math.floor(Math.random() * (16 + 1)) + 24;
    let time = Math.floor(Math.random() * (1500 - 480 + 1)) + 480;
    const line = kap.add([
        kap.rect(kap.width(), height),
        kap.pos(0,0),
        kap.color(80,80,80),
        kap.opacity(0.5),
        kap.z(1),
        kap.timer(),
        kap.fixed(),
        "line",
        "menu",
        ]);
    line.tween(
        line.pos,
        kap.vec2(0, 1500),
        15,
        (val) => line.pos = val,
    );
    setTimeout(() => {
        addLines();
    }, time);
}

kap.onUpdate("line", (line) => {
    if (line.pos.y > 1500) {
        kap.destroy(line);
    }
});
function changeMarionetteCam(n){
    if (n===1){
        if (Math.random()*2>1){
            setPosition("marionette",2);
        }
        else {
            setPosition("marionette",3);
        }
    }
    if (n===2){
        if (Math.random()*2>1){
            setPosition("marionette",1);
        }
        else {
            setPosition("marionette",3);
        }
    }
    if (n===3){
        if (Math.random()*2>1){
            setPosition("marionette",1);
        }
        else {
            setPosition("marionette",2);
        }
    }
}
function renderMusicBox(){
    const musicboxrect= kap.add([
    kap.rect(musicBox*2,30),
    kap.pos(10, 45),
    kap.color(200,200,200),
    kap.fixed(),
    kap.z(5),
    "marionette",
    "game",
    ]);
    const musicboxrecttop= kap.add([
    kap.rect(210,5),
    kap.pos(5, 40),
    kap.color(200,200,200),
    kap.fixed(),
    kap.z(5),
    "marionette",
    "game",
    ]);
    const musicboxrectbottom= kap.add([
    kap.rect(210,5),
    kap.pos(5, 75),
    kap.color(200,200,200),
    kap.fixed(),
    kap.z(5),
    "marionette",
    "game",
    ]);
    const musicboxrectleft= kap.add([
    kap.rect(5,30),
    kap.pos(5, 45),
    kap.color(200,200,200),
    kap.fixed(),
    kap.z(5),
    "marionette",
    "game",
    ]);
    const musicboxrectright= kap.add([
    kap.rect(5,30),
    kap.pos(210, 45),
    kap.color(200,200,200),
    kap.fixed(),
    kap.z(5),
    "marionette",
    "game",
    ]);
    const musicboxtext= kap.add([
    kap.text("Music Box:", {size:20, font: "VCR"}),
    kap.pos(10, 20),
    kap.color(100,100,100),
    kap.fixed(),
    kap.z(5),
    "marionette",
    "game",
    ]);
    const windingrect= kap.add([
    kap.rect(210*(windingTimer/1000),5),
    kap.pos(5, 90),
    kap.color(94,92,92),
    kap.fixed(),
    kap.z(5),
    "marionette",
    "game",
    ]);   
}
function renderJumpscare(){
   const die = kap.add([
        kap.text(`You Died to : ${killedCharacter}`, {size: 60, font: "VCR"}),
        kap.pos(683, 90),
        kap.color("#ffffff"),
        kap.fixed(),
        kap.anchor("center"),
        kap.z(5),
        "jumpscare",
        ]);
    const paddedseconds=String(Math.floor(seconds)).padStart(2,"0");
    const timeText = kap.add([
        kap.text(`${minutes}:${paddedseconds}`, {size: 30, font: "VCR"}),
        kap.pos(683, 145),
        kap.color("#ffffff"),
        kap.fixed(),
        kap.anchor("center"),
        kap.z(5),
        "jumpscare",
        ]);
    const retry = kap.add([
        kap.text(`Retry?`, {size: 40, font: "VCR"}),
        kap.pos(683, 470),
        kap.color("#ffffff"),
        kap.fixed(),
        kap.z(5),
        kap.anchor("center"),
        kap.area(),
        "jumpscare",
        ]);
    const mainMenu = kap.add([
        kap.text(`Main Menu`, {size: 40, font: "VCR"}),
        kap.pos(683, 520),
        kap.color("#ffffff"),
        kap.fixed(),
        kap.z(5),
        kap.anchor("center"),
        kap.area(),
        "jumpscare",
        ]);
retry.onClick(() => {
    const sound= getAsset("assets/sfx/ambience.wav")
    ambience=kap.play(sound, {loop: true});
    kap.destroyAll("jumpscare");
    inGame=true;
    playnight=false;
    playcustom=false;
    poweredout=false;
    flashCounter=0;
    power=100;
    seconds=0;
    minutes=0;
    powerDrain=0;
    state.cam=0;
    state.mask=false;
    state.flashlight=false;
    state.leftdoor=false;
    state.middledoor=false;
    state.rightdoor=false;
    foxyKillTimer=0;
    foxyTimer=10000;
    freddyTimer=0;
    witheredfoxyTimer=0;
    witheredfoxy=false;
    lolbitisPlaying=true;
    lolbitTimer=0;
    windingTimer=0;
    musicBox=100;
    musicBoxTimer=0;
    goldenfreddy=false;
    goldenfreddySpawnTimer=0;
    goldenfreddyTimer=0;
    bonnieTimer=0;
    chicaTimer=0;
    funtimefoxyTimer=0;
    setPosition("foxy",1);
    setPosition("bonnie",1);
    setPosition("chica",1);
    setPosition("marionette",2);
    setPosition("freddy",0);
    setPosition("funtimefoxy",1);
    setPosition("witheredfoxy",0 );
    setPosition("goldenfreddy",0); 
    renderPower();
    renderGame();
    renderTime();
});
mainMenu.onClick(() => {
    poweredout=false;
    playnight=false;
    playcustom=false;
    kap.destroyAll("jumpscare");
    inGame=false;
    inMenu=true;
    flashCounter=0;
    power=100;
    seconds=0;
    minutes=0;
    powerDrain=0;
    state.cam=0;
    state.mask=false;
    state.flashlight=false;
    state.leftdoor=false;
    state.middledoor=false;
    state.rightdoor=false;
    foxyKillTimer=0;
    foxyTimer=10000;
    freddyTimer=0;
    witheredfoxyTimer=0;
    witheredfoxy=false;
    lolbitisPlaying=false;
    lolbitTimer=0;
    windingTimer=0;
    musicBox=100;
    musicBoxTimer=0;
    goldenfreddy=false;
    goldenfreddySpawnTimer=0;
    goldenfreddyTimer=0;
    bonnieTimer=0;
    chicaTimer=0;
    funtimefoxyTimer=0;
    setPosition("foxy",1);
    setPosition("bonnie",1);
    setPosition("chica",1);
    setPosition("marionette",2);
    setPosition("freddy",0);
    setPosition("funtimefoxy",1);
    setPosition("witheredfoxy",0 );
    setPosition("goldenfreddy",0); 
    renderMenu();
});
}
function jumpscare(char){
    ambience.stop();
    ambience = null;
    killedCharacter=char;
    inGame=false;
    leftdoor = null;
    rightdoor = null;
    middledoor = null;
    office = null;
    ta = null;
    cam=null;
    mask=null;
    flashlight=null;
    tablecam=null;
    wf=null;
    bonnie=null;
    chica=null;
    usageBars=null;
    marionette=null;
    gf=null;
    foxy=null;
    lb=null;
    ftf=null;
    kap.destroyAll("game");
    renderJumpscare();
}
let omc = false;
let lolbit = false;
let witheredfoxy=false;
let goldenfreddy=false;
let killedCharacter=null;
const keybinds = [
  { mechanic: "leftdoor", key: "a"},
  { mechanic: "middledoor", key: "w" },
  { mechanic: "rightdoor", key: "d"},
  { mechanic: "mask", key: "q" },
  { mechanic: "flashlight", key: "e" },
  { mechanic: "cams", key: "s" },
  { mechanic: "cam1", key: "1" },
  { mechanic: "cam2", key: "2" },
  { mechanic: "cam3", key: "3" },
  { mechanic: "lolbitkey1", key: "l" },
  { mechanic: "lolbitkey2", key: "o" },
  { mechanic: "omc", key: "c" },
  { mechanic: "winding", key: "Enter" }
];
const positions = [
  { id: "foxy", key: 1},
  { id: "bonnie", position: 1 },
  { id: "chica", position: 1 },
  { id: "freddy", position: 0 },
  { id: "funtimefoxy", position: 1 },
  { id: "marionette", position: 2 },
  { id: "witheredfoxy", position: 0 },
  { id: "goldenfreddy", position: 0 }
];

const characters = [
  { id: "foxy", ai: 0 }, // Timer starts at 10s and goes down by 1s every second when at camera 2 goes up by 5-(Ai/10s)/second
  { id: "bonnie", ai: 0 }, // has 3 positions moves and between them every 11-13-(Ai/4)S and when at the Door the Killtimer is 3+(20-Ai)/5 Seconds
  { id: "freddy", ai: 0 }, // every  20-(Ai/2) seconds he does a laugh and depending on the pitch he goes to left,middle,right door
  { id: "chica", ai: 0 }, // has 3 positions and moves between them every 13-15-(Ai/4)S and when at the Door the Killtimer is 2.5+(20-Ai)/5 Seconds
  { id: "funtimefoxy", ai: 0 }, // has 4 positions and moves between them every 7-10-(Ai/10) seconds and depending on what eye she has open she goes to the respective door.
  { id: "marionette", ai: 0 }, // has a music box that starts at 100 and drains one every 0.3-(Ai/200) seconds; and takes 2 seconds to wind up fully, and when wound up randomly teleports to one of the other two cameras
  { id: "witheredfoxy", ai: 0 }, // every 17-25-(Ai/2) seconds he stands up and you have to flash him 7 times and the Kill timer is 3 seconds
  { id: "lolbit", ai: 0 }, // every 30-40-(Ai/2) seconds she appears and you have to press lol to make her go away, doesn't jumpscare you just makes loud noises.
  { id: "goldenfreddy", ai: 0 }, // appears every 10-15)-(Ai/4)seconds and plays radio garble, you have 2 seconds to put on the mask else she jumpscares you. once you put on the mask you have to wait until she leaves, pauses camera animatronics when she appears. 
  { id: "omc", ai: 0 }// every 30-(Ai) seconds he will appear when you pull down the camera and you have to time
];
const challengelist = [
  "Custom Night", 
  "Challenge 1", 
  "Challenge 2", 
  "4/20", 
  "Challenge 4",
  "Challenge 5", 
  "Top Shelf",
  "Bottom Shelf", 
  "Challenge 8",
];
let challenge1Win=false;
let challenge2Win=false;
let challenge3Win=false;
let challenge4Win=false;
let challenge5Win=false;
let challenge6Win=false;
let challenge7Win=false;
let challenge8Win=false;
let challenge8HRWin=false;
let challenge8ACWin=false;
let challenge8HRACWin=false;
let numstars=0;
let replacingmechanic=null;
let continuecolor="#323232";
let nightnumber=0;
let playnight=false;
let playcustom=false;
let winning=false;
let winningisPlayed=false;
let score=0;
let maxscore=getAi("foxy")*50+getAi("bonnie")*50+getAi("freddy")*50+getAi("chica")*50+getAi("funtimefoxy")*50+getAi("marionette")*50+getAi("witheredfoxy")*50+getAi("lolbit")*50+getAi("goldenfreddy")*50+getAi("omc")*50;
let nightsound=null;
let marionettesound=null;
let freddysound=null;
let lolbitsound=null;
let doorsound=null;
let camerasound=null;
let ambience=null;
let seconds=0;
let minutes=0;
let foxyTimer = 10000;
let foxyKillTimer=0;
let bonnieTimer=0;
let chicaTimer=0;
let freddyTimer=0;
let funtimefoxyTimer=0;
let musicBox = 100;
let musicBoxTimer=0;
let windingTimer=0;
let power = 100;
let witheredfoxyTimer=0;
let funtimefoxyWaitTimer=Math.floor(Math.random()*4)*1000+7000-getAi("funtimefoxy")*100;
let witheredfoxyWaitTimer=Math.floor(Math.random()*9)*1000+17000-(getAi("witheredfoxy")*500);
let bonnieWaitTimer=Math.floor(Math.random()*3)*1000+11000-(getAi("bonnie")*250);
let chicaWaitTimer=Math.floor(Math.random()*3)*1000+12000-(getAi("chica")*250);
let goldenfreddyWaitTimer=Math.floor(Math.random()*6)*1000+10000-(getAi("goldenfreddy")*250);
let lolbitTimer=0;
let lolbitWaitTimer=Math.floor(Math.random()*11)*1000+30000-(getAi("lolbit")*500);
let lolbitisPlaying=false
let camTimer=0;
let goldenfreddySpawnTimer=0;
let goldenfreddyTimer=0;
let omcTimer=0;
let rebinding=false;
let winding=false;
let powerDrain = 0;
let poweredout=false;
let musicBoxDrain = 0;
let inGame = false;
let inCustomNight = false;
let inSettings=false;
let flashCounter=0;
let fishPosition=1;
const state = {
  cam: 0,
  lastcam: 1,
  flashlight: false,
  mask: false,
  leftdoor: false,
  rightdoor: false,
  middledoor: false
};
let challengenumber=0;
let hardmode = false;
let challenges = {
  aggressive: false,
  longnights: false
};
let aggressivestring="off";
let longnightsstring="off";
let hardmodestring="off";
let heldKeys = new Set();
kap.onUpdate(() => { 
    if (!inCustomNight) return;
    if (inCustomNight){
    kap.destroyAll("customnight")
    renderCustomNight();
    }
});
kap.onUpdate(() => { 
    if (!inCustomNight) return;
    if (inCustomNight){
    customstars.opacity=0
    if (challengelist[challengenumber]==="Challenge 1" && challenge1Win){
        customstars.opacity=0.8;
    }
    if (challengelist[challengenumber]==="Challenge 2" && challenge2Win){
        customstars.opacity=0.8;
    }
    if (challengelist[challengenumber]==="4/20" && challenge3Win){
        customstars.opacity=0.8;
    }
    if (challengelist[challengenumber]==="Challenge 4" && challenge4Win){
        customstars.opacity=0.8;
    }
    if (challengelist[challengenumber]==="Challenge 5"&& challenge5Win){
        customstars.opacity=0.8;
    }
    if (challengelist[challengenumber]==="Top Shelf" && challenge6Win){
        customstars.opacity=0.8;
    }
    if (challengelist[challengenumber]==="Bottom Shelf" && challenge7Win){
        customstars.opacity=0.8;
    }
    if (challengelist[challengenumber]==="Challenge 8" && challenge8Win){
        customstars.opacity=0.8;
    }
 }
});
kap.onUpdate(() => {
    if (inMenu){
        if(challenge8Win){
            menustar1.opacity=0.8;
        }
        if(challenge8ACWin){
            menustar2.opacity=1;
        }
        if(challenge8HRWin){
            menustar3.opacity=1;
        }
        if(challenge8HRACWin){
            menustar4.opacity=1;
        }
    }
    if (numstars>=2 && challenge8Win){
    menustar2.pos=kap.vec2(140,90);
    }
    if (numstars===2 && (challenge8Win || challenge8ACWin)){
    menustar3.pos=kap.vec2(140,90);
    }
    if (numstars===3 && !challenge8HRACWin){
    menustar3.pos=kap.vec2(210,90);
    }
    if (numstars===3 && challenge8HRACWin){
    menustar3.pos=kap.vec2(140,90);
    }
    if (numstars===4){
    menustar3.pos=kap.vec2(210,90);
    }
    if (numstars===2){
    menustar4.pos=kap.vec2(140,90);
    }
    if (numstars===3){
    menustar4.pos=kap.vec2(210,90);
    }
    if (numstars===4){
    menustar4.pos=kap.vec2(280,90);
    }
});
kap.onUpdate(() => { 
    if (!inSettings) return;
    kap.destroyAll("settings");
    renderSettings();
});
kap.onUpdate(() => { 
    if (!inGame) return;
    kap.destroyAll("time")
    renderTime();
});
kap.onUpdate(() => { 
    if (!winning || !playcustom) return;
    if (score<maxscore){
    score+=maxscore/1200;
    }
    if (score>maxscore){
        score=maxscore;
    }
    kap.destroyAll("win");
    rendercustomnightWin();
});
kap.onUpdate(() => { 
    if (!inGame || getAi("witheredfoxy")===0 ) return;
    witheredfoxyTimer+=1000/60;
    
    wf.z=2;
    if (witheredfoxyTimer>witheredfoxyWaitTimer && !witheredfoxy) {
        if (!challenges.aggressive){
        witheredfoxyWaitTimer=Math.floor(Math.random()*6)*1000+17000-(getAi("witheredfoxy")*500);
        }
     if (challenges.aggressive){
        witheredfoxyWaitTimer=Math.floor(Math.random()*3)*1000+15000-(getAi("witheredfoxy")*500);
    }
    witheredfoxyTimer=0;
    witheredfoxy=true;
    const stage2 = getAsset("assets/placeholder2.png");
    wf.use(kap.sprite(stage2)); 
    }
    if (witheredfoxyTimer>3000+(getAi("foxy")*100) && witheredfoxy && !challenges.aggressive){
        witheredfoxy=false;
        jumpscare("Withered Foxy");
    }
    if (witheredfoxyTimer>2500+(getAi("foxy")*100) && witheredfoxy && challenges.aggressive){
        witheredfoxy=false;
        jumpscare("Withered Foxy");
    }    
});
kap.onUpdate(() => { 
    if (!inGame || getAi("bonnie")===0 ) return;
    bonnieTimer+=1000/60;
    if(state.cam!==1 || getPosition("bonnie")===3){
     bonnie.z=0.5;   
    }
    if (state.cam===1 && getPosition("bonnie")<3){
     bonnie.z=5;   
    }
    if (bonnieTimer>bonnieWaitTimer && getPosition("bonnie")===1) {
        if (!challenges.aggressive){
        bonnieWaitTimer=Math.floor(Math.random()*3)*1000+11000-(getAi("bonnie")*250);
        }
        if (challenges.aggressive){
        bonnieWaitTimer=Math.floor(Math.random()*3)*1000+9000-(getAi("bonnie")*250);
        }
        bonnieTimer=0;
        bonnie.pos=kap.vec2(1100,490);
        const stage2 = getAsset("assets/placeholder2.png");
        bonnie.use(kap.sprite(stage2));
        setPosition("bonnie",2);
    }
    if (bonnieTimer>bonnieWaitTimer && getPosition("bonnie")===2) {
        if (!challenges.aggressive){
        bonnieWaitTimer=Math.floor(Math.random()*3)*1000+11000-(getAi("bonnie")*250);
        }
        if (challenges.aggressive){
        bonnieWaitTimer=Math.floor(Math.random()*3)*1000+9000-(getAi("bonnie")*250);
        }
        bonnie.pos=kap.vec2(100,490);
        bonnieTimer=0;
        bonnie.z=0.5;
        const stage1 = getAsset("assets/placeholder1.png");
        bonnie.use(kap.sprite(stage1));
        setPosition("bonnie",3);   
    }
    if (bonnieTimer>4000+(20-getAi("bonnie"))*250 && getPosition("bonnie")===3 && !state.leftdoor && !challenges.aggressive) {
        jumpscare("Bonnie");
    }
    if (bonnieTimer>3000+(20-getAi("bonnie"))*250 && getPosition("bonnie")===3 && !state.leftdoor && challenges.aggressive) {
        jumpscare("Bonnie");
    }  
    if (getPosition("bonnie")===3 && state.leftdoor){
        bonnieWaitTimer=Math.floor(Math.random()*3)*1000+11000-(getAi("bonnie")*250);
        const sound= getAsset("assets/sfx/bonk.wav");
        kap.play(sound);
        bonnieTimer=0;
        setPosition("bonnie",1)
    }
});
kap.onUpdate(() => { 
    if (!inGame || getAi("chica")===0 ) return;
    chicaTimer+=1000/60;
    if(state.cam!==3 || getPosition("chica")===3){
     chica.z=0.5;   
    }
    if (state.cam===3 && getPosition("chica")!==3){
    chica.z=5;   
    }
    if (chicaTimer>chicaWaitTimer && getPosition("chica")===1) {
        if (!challenges.aggressive){
        chicaWaitTimer=Math.floor(Math.random()*3)*1000+12000-(getAi("chica")*250);
        }
        if (challenges.aggressive){
        chicaWaitTimer=Math.floor(Math.random()*3)*1000+10000-(getAi("chica")*250);
        }
        chica.pos=kap.vec2(100,490);
        chicaTimer=0;
        const stage2 = getAsset("assets/placeholder2.png");
        chica.use(kap.sprite(stage2));
        setPosition("chica",2);
    }
    if (chicaTimer>chicaWaitTimer && getPosition("chica")===2) {
        chica.pos=kap.vec2(1100,490);
        chica.z=0.5;
         if (!challenges.aggressive){
        chicaWaitTimer=Math.floor(Math.random()*3)*1000+12000-(getAi("chica")*250);
        }
        if (challenges.aggressive){
        chicaWaitTimer=Math.floor(Math.random()*3)*1000+10000-(getAi("chica")*250);
        }
        chicaTimer=0;
        const stage1 = getAsset("assets/placeholder1.png");
        chica.use(kap.sprite(stage1));
        setPosition("chica",3);   
    }
    if (chicaTimer>3500+((20-getAi("chica"))*250) && getPosition("chica")===3 && !state.rightdoor && !state.aggressive) {
        jumpscare("Chica");
    }
    if (chicaTimer>2500+((20-getAi("chica"))*250) && getPosition("chica")===3 && !state.rightdoor && state.aggressive) {
        jumpscare("Chica");
    }
    if (getPosition("chica")===3 && state.rightdoor){
        if (!challenges.aggressive){
        chicaWaitTimer=Math.floor(Math.random()*3)*1000+12000-(getAi("chica")*250);
        }
        if (challenges.aggressive){
        chicaWaitTimer=Math.floor(Math.random()*3)*1000+10000-(getAi("chica")*250);
        }
       const sound= getAsset("assets/sfx/bonk.wav");
       kap.play(sound);
       setPosition("chica",1);
       chicaTimer=0;
    }
});
kap.onUpdate(() => { 
    if (!inGame) return;
    seconds+=1/60;
    if (seconds>=60){
    seconds=0;
    minutes++;
    }
    if (minutes>=6 && !challenges.longnights && playcustom){
        customnightWin();
    }
    if (minutes>=12 && challenges.longnights && playcustom){
        customnightWin();
    }
    if (minutes>=6 && playnight){
        rendernightWin();
    }
    
});
kap.onUpdate(() => { 
    if (poweredout) return;
    if (power<=0){
      const sound= getAsset("assets/sfx/powerdown.wav");
      kap.play(sound);
      poweredout=true;
    }
});
kap.onUpdate(() => { 
    if (!inGame) return;
    if (power<=0){
    power=0;
    powerDrain=0;
    state.flashlight=false;
    state.mask=false;
    state.leftdoor=false
    state.middledoor=false
    state.rightdoor=false
    state.cam=0;
    cam.z=0.5;
    flashlight.z=0.5;
    mask.z=0.5;
    const middleopen = getAsset("assets/middledoorOpen.png");
    middledoor.use(kap.sprite(middleopen));
    const leftopen = getAsset("assets/leftdoorOpen.png");
    leftdoor.use(kap.sprite(leftopen));
    const rightopen = getAsset("assets/rightdoorOpen.png");
    rightdoor.use(kap.sprite(rightopen));
    }
    if (powerDrain>=0 && !challenges.longnights){
    power-=powerDrain/120;
    kap.destroyAll("power");
    renderPower();
    }
    if (powerDrain>=0 && challenges.longnights){
    power-=powerDrain/240;
    kap.destroyAll("power");
    renderPower();
    }
});
kap.onUpdate(() => { 
    if (!inGame) return;
    if (powerDrain===0){
    usageBars.z=0.5;
    }
    if (powerDrain===1){
    usageBars.z=6;
    const usage1 = getAsset("assets/usage1.png");
    usageBars.use(kap.sprite(usage1)); 
    }
    if (powerDrain===2){
    usageBars.z=6;
    const usage2 = getAsset("assets/usage2.png");
    usageBars.use(kap.sprite(usage2)); 
    }
    if (powerDrain===3){
    usageBars.z=6;
    const usage3 = getAsset("assets/usage3.png");
    usageBars.use(kap.sprite(usage3)); 
    }
    if (powerDrain===4){
    usageBars.z=6;
    const usage4 = getAsset("assets/usage4.png");
    usageBars.use(kap.sprite(usage4)); 
    }
});
kap.onUpdate(() => { 
    if (!inGame) return;
    if (powerDrain<0){
    powerDrain=0;
    }
    if (powerDrain>4){
     powerDrain=4;
    }
});
kap.onUpdate(() => { 
if (!inCustomNight) return;
if (challengelist[challengenumber]==="4/20"){
        setAi("foxy",20);
        setAi("bonnie",20);
        setAi("freddy",20);
        setAi("chica",20);
        setAi("funtimefoxy",0);
        setAi("marionette",0);
        setAi("witheredfoxy",0);
        setAi("lolbit",0);
        setAi("omc",0);
        setAi("goldenfreddy",0);
    }
if (challengelist[challengenumber]==="Top Shelf"){
        setAi("foxy",20);
        setAi("bonnie",20);
        setAi("freddy",20);
        setAi("chica",20);
        setAi("funtimefoxy",20);
        setAi("marionette",0);
        setAi("witheredfoxy",0);
        setAi("lolbit",0);
        setAi("omc",0);
        setAi("goldenfreddy",0);
    }
if (challengelist[challengenumber]==="Bottom Shelf"){
        setAi("foxy",0);
        setAi("bonnie",0);
        setAi("freddy",0);
        setAi("chica",0);
        setAi("funtimefoxy",0);
        setAi("marionette",20);
        setAi("witheredfoxy",20);
        setAi("lolbit",20);
        setAi("omc",20);
        setAi("goldenfreddy",20);
    }
if (challengelist[challengenumber]==="Challenge 8"){
        setAi("foxy",20);
        setAi("bonnie",20);
        setAi("freddy",20);
        setAi("chica",20);
        setAi("funtimefoxy",20);
        setAi("marionette",20);
        setAi("witheredfoxy",20);
        setAi("lolbit",20);
        setAi("omc",20);
        setAi("goldenfreddy",20);
    }
});
kap.onUpdate(() => { 
    if (!inGame || getAi("marionette")===0) return;
    marionettesound.volume=0;
    musicBoxTimer+=1000/60;
    marionette.z=0.5;
    kap.destroyAll("marionette");
    if (state.cam===getPosition("marionette")){
        marionettesound.volume=0.2;
        marionette.z=5;
        kap.destroyAll("marionette");
        renderMusicBox();
    }
    
    if ((musicBoxTimer>=330-getAi("marionette")*10) && !challenges.aggressive){
        musicBox--; 
        musicBoxTimer=0;
    }
    if ((musicBoxTimer>=300-getAi("marionette")*10) && challenges.aggressive){
        musicBox--; 
        musicBoxTimer=0;
    }
    if (winding && state.cam===getPosition("marionette")){
        windingTimer+=1000/60;
        if (windingTimer> 1000){
            windingTimer=0;
            if (hardmode){
            musicBox+=40;
            if (musicBox>100){
                musicBox=100;
              }
            }
            if (!hardmode){
            musicBox=100;
            }
            changeMarionetteCam(getPosition("marionette"));
        }
    }
    if (!winding || state.cam!==getPosition("marionette")){
     windingTimer=0;   
    }
    if (musicBox<=0){
        jumpscare("Marionette");
    }
});
    kap.onUpdate(() => { 
    if (!inGame || getAi("goldenfreddy")===0) return;
    if (!goldenfreddy){
      goldenfreddySpawnTimer+=1000/60;
    }
    if (goldenfreddy){
      goldenfreddyTimer+=1000/60;
    }
    gf.z=0.5;
    if (state.cam===0 && goldenfreddy){
        gf.z=5;
    }
    if (goldenfreddy && (state.mask || state.cam!==0)){
        goldenfreddy=false;
        goldenfreddyTimer=0;
    }  
    if (goldenfreddyTimer>=1000+(20-getAi("goldenfreddy"))*50 && goldenfreddy && !challenges.aggressive){
        jumpscare("Golden Freddy");
    }
    if (goldenfreddyTimer>=750+(20-getAi("goldenfreddy"))*25 && goldenfreddy && challenges.aggressive){
        jumpscare("Golden Freddy");
    }
});
kap.onUpdate(() => { 
    if (!inGame || getAi("foxy")===0) return;
    foxy.z=0.5;
    if (foxyTimer>10000){
        foxyTimer=10000;
    }
    if (state.cam===0 && foxyTimer>0 && !challenges.aggressive && !hardmode){
        foxyTimer-=1000/60;
    }
    if (state.cam===0 && foxyTimer>0 && challenges.aggressive && !hardmode){
        foxyTimer-=1500/60;
    }
    if (state.cam!==2 && foxyTimer>0 && !challenges.aggressive && hardmode){
        foxyTimer-=1000/60;
    }
    if (state.cam!==2 && foxyTimer>0 && challenges.aggressive && hardmode){
        foxyTimer-=1500/60;
    }
    if (state.cam===2 && foxyTimer>0){
        foxy.z=5;
        foxyTimer+=(4000-getAi("foxy")*50)/60;
    }
    if (foxyTimer<=0){
        foxyKillTimer+=1000/60;
    }
    if (foxyKillTimer>=3000+((20-getAi("foxy"))*250) && !state.middledoor && !challenges.aggressive){
        jumpscare("Foxy");
    }
    if (foxyKillTimer>=2000+((20-getAi("foxy"))*250) && !state.middledoor && challenges.aggressive){
        jumpscare("Foxy");
    }
    if (foxyTimer<0 && foxyKillTimer>=3000 && state.middledoor){
        foxyKillTimer=0;
        const sound= getAsset("assets/sfx/bonk.wav");
        kap.play(sound);
        foxyTimer=10000;
        power-=5;
    }
});
kap.onUpdate(() => { 
    if (!inGame || getAi("freddy")===0) return;
    freddyTimer+=1000/60;
    if (freddyTimer>20000-getAi("freddy")*500 && getPosition("freddy")===0 && !challenges.aggressive)
    {
        if ((Math.floor(Math.random()*3))===2){
         setPosition("freddy",-1);
         const sound= getAsset("assets/sfx/freddylaughHigh.wav");
         freddysound=kap.play(sound);
         freddysound.onEnd(()=>{
         freddyTimer=0;
         setPosition("freddy",3);
         });
        }
        else if ((Math.floor(Math.random()*3))===1){
         setPosition("freddy",-1);
         const sound= getAsset("assets/sfx/freddylaugh.wav");
         freddysound=kap.play(sound);
         freddysound.onEnd(()=>{
         freddyTimer=0;
         setPosition("freddy",2);
         });
        }
        else {
         setPosition("freddy",-1);
         const sound= getAsset("assets/sfx/freddylaughLow.wav");
         freddysound=kap.play(sound);
         freddysound.onEnd(()=>{
         freddyTimer=0;
         setPosition("freddy",1);
         });
        }
    }
    if (freddyTimer>16000-getAi("freddy")*500 && getPosition("freddy")===0 && challenges.aggressive)
    {
        if ((Math.floor(Math.random()*3))===2){
         setPosition("freddy",-1);
         const sound= getAsset("assets/sfx/freddylaughHigh.wav");
         freddysound=kap.play(sound);
         freddysound.onEnd(()=>{
         freddyTimer=0;
         setPosition("freddy",3);
         });
        }
        else if ((Math.floor(Math.random()*3))===1){
         setPosition("freddy",-1);
         const sound= getAsset("assets/sfx/freddylaugh.wav");
         freddysound=kap.play(sound);
         freddysound.onEnd(()=>{
         freddyTimer=0;
         setPosition("freddy",2);
         });
        }
        else {
         setPosition("freddy",-1);
         const sound= getAsset("assets/sfx/freddylaughLow.wav");
         freddysound=kap.play(sound);
         freddysound.onEnd(()=>{
         freddyTimer=0;
         setPosition("freddy",1);
         });
        }
    }
    if (freddyTimer>2000+(20-getAi("freddy"))*250 && getPosition("freddy")===1 && !state.leftdoor && !challenges.aggressive){
        jumpscare("Freddy");
    }
    if (freddyTimer>1000+(20-getAi("freddy"))*250 && getPosition("freddy")===1 && !state.leftdoor && challenges.aggressive){
        jumpscare("Freddy");
    }
    if (freddyTimer>2000+(20-getAi("freddy"))*250 && getPosition("freddy")===2 && !state.middledoor && !challenges.aggressive){
        jumpscare("Freddy");
    }
    if (freddyTimer>1000+(20-getAi("freddy"))*250 && getPosition("freddy")===2 && !state.middledoor && challenges.aggressive){
        jumpscare("Freddy");
    }
    if (freddyTimer>2000+(20-getAi("freddy"))*250 && getPosition("freddy")===3 && !state.rightdoor &&!challenges.aggressive){
        jumpscare("Freddy");
    }
    if (freddyTimer>1000+(20-getAi("freddy"))*250 && getPosition("freddy")===3 && !state.rightdoor &&challenges.aggressive){
        jumpscare("Freddy");
    }
    if (getPosition("freddy")===1 && state.leftdoor){
        freddyTimer=0;
        setPosition("freddy",0);
        const sound= getAsset("assets/sfx/bonk.wav");
        kap.play(sound);
    }
    if (getPosition("freddy")===2 && state.middledoor){
        freddyTimer=0;
        setPosition("freddy",0);
        const sound= getAsset("assets/sfx/bonk.wav");
        kap.play(sound);
    }
    if (getPosition("freddy")===3 && state.rightdoor){
        freddyTimer=0;
        setPosition("freddy",0);
        const sound= getAsset("assets/sfx/bonk.wav");
        kap.play(sound);
    }
});
kap.onUpdate(() => { 
    if (!inGame || getAi("lolbit")===0) return;
    lb.z=0.5;
    if (hardmode){
        camTimer+=1000/60;
        if (state.cam===0){
        camTimer=0;
        }
        if (camTimer>=3000){
        jumpscare("Lolbit")
        }
    }
    if (!lolbit){
    lolbitTimer+=1000/60;
    }
    if (lolbit){
     lb.z=10;
    }
    if (lolbit && !lolbitisPlaying){
     const sound =getAsset("assets/sfx/lolbit.wav")
     lolbitsound=kap.play(sound, {loop: true},{volume:0.5});
     lolbitisPlaying=true;
    }
    if (lolbitTimer>lolbitWaitTimer && !challenges.aggressive){
        lolbitTimer=0;
        lolbit=true;
        lolbitWaitTimer=Math.floor(Math.random()*11)*1000+30000-(getAi("lolbit")*500);
    }
    if (lolbitTimer>lolbitWaitTimer && challenges.aggressive){
        lolbitTimer=0;
        lolbit=true;
        lolbitWaitTimer=Math.floor(Math.random()*6)*1000+20000-(getAi("lolbit")*500);
    }
});
kap.onUpdate(() => { 
    if (!inGame || getAi("funtimefoxy")===0) return;
    ftf.z=0.5;
    funtimefoxyTimer+=1000/60;
    if (state.cam===2){
        ftf.z=5; 
    }  
    if (funtimefoxyTimer>funtimefoxyWaitTimer && getPosition("funtimefoxy")===1){
      funtimefoxyTimer=0;
     if (!challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*4)*1000+7000-getAi("funtimefoxy")*100;
     }
    if (challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*3)*1000+6000-getAi("funtimefoxy")*100;
     }
      setPosition("funtimefoxy",2);
    }
    if (funtimefoxyTimer>funtimefoxyWaitTimer && getPosition("funtimefoxy")===2){
      funtimefoxyTimer=0;
    if (!challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*4)*1000+7000-getAi("funtimefoxy")*100;
     }
    if (challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*3)*1000+6000-getAi("funtimefoxy")*100;
     }
      setPosition("funtimefoxy",3);
    }
    if (funtimefoxyTimer>funtimefoxyWaitTimer && getPosition("funtimefoxy")===3){
      funtimefoxyTimer=0;
      if (!challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*4)*1000+7000-getAi("funtimefoxy")*100;
     }
    if (challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*3)*1000+6000-getAi("funtimefoxy")*100;
     }
      if (Math.random()*3>2){
        setPosition("funtimefoxy",10);
      }
      else if (Math.random()*3>1){
        setPosition("funtimefoxy",20);
      }
      else{
        setPosition("funtimefoxy",30);
      }
    }
    if (funtimefoxyTimer>funtimefoxyWaitTimer && getPosition("funtimefoxy")===10){
      funtimefoxyTimer=0;
      if (!challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*4)*1000+7000-getAi("funtimefoxy")*100;
     }
    if (challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*3)*1000+6000-getAi("funtimefoxy")*100;
     }
      setPosition("funtimefoxy",11);
    }
    if (funtimefoxyTimer>funtimefoxyWaitTimer && getPosition("funtimefoxy")===20){
      funtimefoxyTimer=0;
      if (!challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*4)*1000+7000-getAi("funtimefoxy")*100;
     }
    if (challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*3)*1000+6000-getAi("funtimefoxy")*100;
     }
      setPosition("funtimefoxy",21);
    }
    if (funtimefoxyTimer>funtimefoxyWaitTimer && getPosition("funtimefoxy")===30){
      funtimefoxyTimer=0;
      if (!challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*4)*1000+7000-getAi("funtimefoxy")*100;
     }
    if (challenges.aggressive){
      funtimefoxyWaitTimer=Math.floor(Math.random()*3)*1000+6000-getAi("funtimefoxy")*100;
     }
      setPosition("funtimefoxy",31);
    }
    if (funtimefoxyTimer>3000+(20-getAi("funtimefoxy"))*250 && getPosition("funtimefoxy")===11 && !challenges.aggressive){
      jumpscare("Funtime Foxy");
    }
    if (funtimefoxyTimer>2000+(20-getAi("funtimefoxy"))*250 && getPosition("funtimefoxy")===11 && challenges.aggressive){
      jumpscare("Funtime Foxy");
    }
    if (funtimefoxyTimer>3000+(20-getAi("funtimefoxy"))*250 && getPosition("funtimefoxy")===21 && !challenges.aggressive){
      jumpscare("Funtime Foxy");
    }
    if (funtimefoxyTimer>2000+(20-getAi("funtimefoxy"))*250 && getPosition("funtimefoxy")===21 && challenges.aggressive){
      jumpscare("Funtime Foxy");
    }
    if (funtimefoxyTimer>3000+(20-getAi("funtimefoxy"))*250 && getPosition("funtimefoxy")===31 && !challenges.aggressive){
      jumpscare("Funtime Foxy");
    }
    if (funtimefoxyTimer>2000+(20-getAi("funtimefoxy"))*250 && getPosition("funtimefoxy")===31 && challenges.aggressive){
      jumpscare("Funtime Foxy");
    }
    if (getPosition("funtimefoxy")===11 && state.leftdoor){
        setPosition("funtimefoxy",1)
        funtimefoxyTimer=0;
        const sound= getAsset("assets/sfx/bonk.wav");
        kap.play(sound);
    }
    if (getPosition("funtimefoxy")===21 && state.middledoor){
        setPosition("funtimefoxy",1)
        funtimefoxyTimer=0;
        const sound= getAsset("assets/sfx/bonk.wav");
        kap.play(sound);
    }
    if (getPosition("funtimefoxy")===31 && state.rightdoor){
        setPosition("funtimefoxy",1)
        funtimefoxyTimer=0;
        const sound= getAsset("assets/sfx/bonk.wav");
        kap.play(sound);
    }
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if(inCustomNight){
          kap.destroyAll("customnight");
          customnight.opacity=0;
          customstars.opacity=0;
          inMenu=true;
          inCustomNight=false;
          renderMenu();
      }
    }
});
document.addEventListener("keydown", (e) => {
    if (power<=0 || !inGame) return;
    if (e.key === getKey("winding")) {
      winding=true;
    }
    if (e.key === "p") {
        minutes++;
    }
    if (e.key === getKey("cam1")) {
     if (state.cam>0 && state.cam!==1){
      changeCamera(1);
      const sound= getAsset("assets/sfx/blip.wav");
      kap.play(sound,{volume: 0.5});
     }
    }
    if (e.key === getKey("cam2")) {
      if (state.cam>0 && state.cam!==2){
      changeCamera(2);
      const sound= getAsset("assets/sfx/blip.wav");
      kap.play(sound,{volume: 0.5});
     }
    }
    if (e.key === getKey("cam3")) {
      if (state.cam>0 && state.cam!==3){
      changeCamera(3);
      const sound= getAsset("assets/sfx/blip.wav");
      kap.play(sound,{volume: 0.5});
     }
    }
    if (e.key === getKey("mask") && state.cam===0) {
      if (e.repeat) return;
      state.mask=!state.mask;
      if (state.mask){
        mask.z=3.5;
        const sound= getAsset("assets/sfx/maskon.wav");
        kap.play(sound,{volume: 0.3});
      }
      else{
        mask.z=0.5;
        const sound= getAsset("assets/sfx/maskoff.wav");
        kap.play(sound,{volume: 0.3});
      }
    }
    if (e.key === getKey("flashlight") && state.cam===0) {
      if (witheredfoxy &&!state.flashlight){
        flashCounter+=1;
      }
      if (!state.flashlight){
      state.flashlight=true;
      flashlight.z=3;
      powerDrain++;
      const sound= getAsset("assets/sfx/flashlight.wav");
      kap.play(sound);
       }
      if(flashCounter>=7){
        const stage1 = getAsset("assets/placeholder1.png");
        wf.use(kap.sprite(stage1)); 
        witheredfoxyTimer=0;
        witheredfoxy=false;
        flashCounter=0;
      }
    }
    if (e.key === getKey("middledoor")) {
      if (e.repeat) return;
      state.middledoor=!state.middledoor;
      if (state.middledoor){
        powerDrain++;
        if (!challenges.longnights){
        power-=0.5;
        }
        if (challenges.longnights){
        power-=0.25;
        }
        const closed = getAsset("assets/middledoorClosed.png");
        middledoor.use(kap.sprite(closed));
        const sound= getAsset("assets/sfx/door.wav");
        doorsound=kap.play(sound,{volume: 0.3});
      }
      else {
        powerDrain--;
          const open = getAsset("assets/middledoorOpen.png");
          middledoor.use(kap.sprite(open)); 
        const sound= getAsset("assets/sfx/door.wav");
        doorsound=kap.play(sound,{volume: 0.3});
      } 
    }
    if (e.key === getKey("leftdoor")) {
      if (e.repeat) return;
      state.leftdoor=!state.leftdoor;
      if (state.leftdoor){
        powerDrain++;
        if (!challenges.longnights){
        power-=0.5;
        }
        if (challenges.longnights){
        power-=0.25;
        }
        const closed = getAsset("assets/leftdoorClosed.png");
        leftdoor.use(kap.sprite(closed));  
        const sound= getAsset("assets/sfx/door.wav");
        doorsound=kap.play(sound,{volume: 0.3});
      }
      else {
        powerDrain--;
        const open = getAsset("assets/leftdoorOpen.png");
        leftdoor.use(kap.sprite(open));
        const sound= getAsset("assets/sfx/door.wav");
        doorsound=kap.play(sound,{volume: 0.3});;
      } 
    }
    if (e.key === getKey("cams")) {
     if (e.repeat) return;
     if (state.cam===0)
     {
      state.cam=state.lastcam;
      state.mask=false;
      if (state.flashlight){
      state.flashlight=false;
      flashlight.z=0.5
      powerDrain--;
      }
      mask.z=0.5;
      changeCamera(state.lastcam);
      const sound= getAsset("assets/sfx/cam.wav");
      kap.play(sound,{volume: 0.2});
     }
     else {
      const sound= getAsset("assets/sfx/cam.wav");
      kap.play(sound,{volume: 0.5});
      state.cam=0; 
      cam.z=0.5;
      if (goldenfreddySpawnTimer>=goldenfreddyWaitTimer && !goldenfreddy && !challenges.aggressive){
        goldenfreddyWaitTimer=Math.floor(Math.random()*6)*1000+10000-(getAi("goldenfreddy")*250);
        goldenfreddy=true; 
        goldenfreddySpawnTimer=0;
      }
         if (goldenfreddySpawnTimer>=goldenfreddyWaitTimer && !goldenfreddy && challenges.aggressive){
        goldenfreddyWaitTimer=Math.floor(Math.random()*4)*1000+7000-(getAi("goldenfreddy")*250);
        goldenfreddy=true; 
        goldenfreddySpawnTimer=0;
      }
     }
    }
    if (e.key === getKey("rightdoor")) {
      if (e.repeat) return;
      state.rightdoor=!state.rightdoor;
      if (state.rightdoor){
        powerDrain++;
        if (!challenges.longnights){
        power-=0.5;
        }
        if (challenges.longnights){
        power-=0.25;
        }
        const closed = getAsset("assets/rightdoorClosed.png");
        rightdoor.use(kap.sprite(closed));
        const sound= getAsset("assets/sfx/door.wav");
        doorsound=kap.play(sound,{volume: 0.3});
      }
      else {
        powerDrain--;
        const open = getAsset("assets/rightdoorOpen.png");
        rightdoor.use(kap.sprite(open));  
        const sound= getAsset("assets/sfx/door.wav");
        doorsound=kap.play(sound,{volume: 0.3});
      } 
    }
    if (e.key === getKey("omc")) {
      if (fishPosition===2){
        omc=false;
      }
    }
    if (e.key === "i") {
        kap.debug.inspect = true;
    }
    if (e.key=== getKey("lolbitkey1")){
    handleLolbit(e.key);
    }
     if (e.key=== getKey("lolbitkey2")){
    handleLolbit(e.key);
    }
});

document.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
    winding = false;
}
    if (e.key === getKey("flashlight") && state.cam===0 && state.flashlight) {
    state.flashlight = false;
    flashlight.z=0.5;
    powerDrain--;
}
});

const keysLOL = {
    k1: false,
    k2: false,
    k3: false
};

function handleLolbit(key) {
  if (!lolbit) return;
  if (key === getKey("lolbitkey1") && !keysLOL.k1) {
    keysLOL.k1 = true;
  }
  if (key === getKey("lolbitkey2") && !keysLOL.k2 && keysLOL.k1) {
    keysLOL.k2 = true;
  }
  if (key === getKey("lolbitkey1") && !keysLOL.k3 && keysLOL.k1 && keysLOL.k2) {
    keysLOL.k3 = true;
    lolbit = false;
    lolbitisPlaying=false;
    lolbitsound.stop();
    resetKeys();
  }
}
function changeCamera (n) {
state.cam=n;
state.lastcam=n;
if (state.cam===1){
   const camera = getAsset("assets/cam1.png");
          cam.use(kap.sprite(camera)); 
          cam.z=3;
 }
if (state.cam===2){
   const camera = getAsset("assets/cam2.png");
          cam.use(kap.sprite(camera)); 
          cam.z=3;
 }
if (state.cam===3){
   const camera = getAsset("assets/cam3.png");
          cam.use(kap.sprite(camera)); 
          cam.z=3;
 }
}
function resetKeys() {
  for (const key in keysLOL) {
        keysLOL[key] = false;
    }
}

let leftdoor = null;
let rightdoor = null;
let middledoor = null;
let office = null;
let ta = null;
let cam=null;
let mask=null;
let flashlight=null;
let tablecam=null;
let wf=null;
let usageBars=null;
let bonnie=null;
let chica=null;
let marionette=null;
let gf=null;
let foxy=null;
let lb=null;
let ftf=null;
function renderGame() {
    const doorL = getAsset("assets/leftdoorOpen.png");
    if (!leftdoor) {
        leftdoor = kap.add([
            kap.sprite(doorL),
            kap.pos(24,231),
            kap.fixed(),
            kap.z(1.5),
            "game",
            ]);
    }
    const doorR = getAsset("assets/rightdoorOpen.png");
    if (!rightdoor) {
        rightdoor = kap.add([
            kap.sprite(doorR),
            kap.pos(999,231),
            kap.fixed(),
            kap.z(1.5),
            "game",
            ]);
    }
    const doorM = getAsset("assets/middledoorOpen.png");
    if (!middledoor) {
        middledoor = kap.add([
            kap.sprite(doorM),
            kap.pos(429,199),
            kap.fixed(),
            kap.z(1.5),
            "game",
            ]);
    }
     const officeSrc = getAsset("assets/cam2.png");
    if (!office) {
        office = kap.add([
            kap.sprite(officeSrc),
            kap.pos(0,0),
            kap.fixed(),
            kap.z(1),
            "game",
            ]);
    }
    const tableSrc = getAsset("assets/table.png");
    if (!ta) {
        ta = kap.add([
            kap.sprite(tableSrc),
            kap.pos(330,400),
            kap.fixed(),
            kap.z(2),
            "game",
            ]);
    }
    const maskSrc = getAsset("assets/mask.png");
    if (!mask) {
        mask = kap.add([
            kap.sprite(maskSrc),
            kap.pos(0,0),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
    const flashlightSrc = getAsset("assets/flashlight.png");
    if (!flashlight) {
        flashlight = kap.add([
            kap.sprite(flashlightSrc),
            kap.pos(510,211),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
    const tablecamSrc = getAsset("assets/tablecam.png");
    if (!tablecam) {
        tablecam = kap.add([
            kap.sprite(tablecamSrc),
            kap.pos(555,488),
            kap.fixed(),
            kap.z(2.5),
            "game",
            ]);
    }
    const camSrc = getAsset("assets/cam1.png");
    if (!cam) {
        cam = kap.add([
            kap.sprite(camSrc),
            kap.pos(0,0),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
    const wfSrc = getAsset("assets/placeholder1.png");
    if (!wf) {
        wf = kap.add([
            kap.sprite(wfSrc),
            kap.pos(900,300),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
    const foxySrc = getAsset("assets/placeholder1.png");
    if (!foxy) {
        foxy = kap.add([
            kap.sprite(foxySrc),
            kap.pos(500,300),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
     const usageBarsSrc = getAsset("assets/usage1.png");
    if (!usageBars) {
        usageBars = kap.add([
            kap.sprite(usageBarsSrc),
            kap.pos(75,690),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
    const bonnieSrc = getAsset("assets/placeholder1.png");
    if (!bonnie) {
        bonnie = kap.add([
            kap.sprite(bonnieSrc),
            kap.pos(100,490),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
    const chicaSrc = getAsset("assets/placeholder1.png");
    if (!chica) {
        chica = kap.add([
            kap.sprite(chicaSrc),
            kap.pos(1100,490),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
    const marionetteSrc = getAsset("assets/placeholder1.png");
    if (!marionette) {
        marionette = kap.add([
            kap.sprite(marionetteSrc),
            kap.pos(700,490),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
    const gfSrc = getAsset("assets/placeholder1.png");
    if (!gf) {
        gf = kap.add([
            kap.sprite(gfSrc),
            kap.pos(700,490),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
        const lbSrc = getAsset("assets/placeholder1.png");
    if (!lb) {
        lb = kap.add([
            kap.sprite(lbSrc),
            kap.pos(250,150),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
    const ftfSrc = getAsset("assets/placeholder1.png");
    if (!ftf) {
        ftf = kap.add([
            kap.sprite(ftfSrc),
            kap.pos(900,300),
            kap.fixed(),
            kap.z(0.5),
            "game",
            ]);
    }
}


function getAi(char) {
  for (let i = 0; i < characters.length; i++) {
   if (characters[i].id === char) {
    const ai = characters[i].ai
    return ai;
   }
  }   
}
function increaseAi(char, x){
  for (let i = 0; i < characters.length; i++) {  
    if (characters[i].id === char) {
      characters[i].ai+=x;
      challengenumber=0;
      if(characters[i].ai>20){
          characters[i].ai=20;
      }
      if(characters[i].ai<0){
          characters[i].ai=0;
      }
        return;
   }
  }
}
function setAi(char, x){
 for (let i = 0; i < characters.length; i++) {
   if (characters[i].id === char) {
    characters[i].ai=x;
    return;
   }
  } 
}
function getPosition(char) {
  for (let i = 0; i < positions.length; i++) {
   if (positions[i].id === char) {
    const position = positions[i].position
    return position;
   }
  }   
}
function setPosition(char,x) {
  for (let i = 0; i < positions.length; i++) {
   if (positions[i].id === char) {
    positions[i].position=x;
    return;
   }
  }   
}
function getKey(str) {
  for (let i = 0; i < keybinds.length; i++) {
   if (keybinds[i].mechanic === str) {
    const key = keybinds[i].key;
    return key;
   }
  }   
}
function getMechanic(str) {
  for (let i = 0; i < keybinds.length; i++) {
   if (keybinds[i].key === str) {
    const mechanic = keybinds[i].mechanic;
    return mechanic;
   }
  }   
}
function setKey(str,k) {
  for (let i = 0; i < keybinds.length; i++) {
   if (keybinds[i].mechanic === str) {
     keybinds[i].key=k;
    return;
   }
  }
}
