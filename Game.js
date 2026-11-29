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
kap.setBackground(0,0,0);
let currentCamera = null;

let OMC = false;
let lolbit = false;

const positions = [
  { id: "foxy", camera: null },
  { id: "bonnie", camera: null },
  { id: "chica", camera: null },
  { id: "freddy", camera: null },
  { id: "funtimefoxy", camera: null },
  { id: "marionette", camera: null },
  { id: "witheredfoxy", camera: null }
];

const characters = [
  { id: "foxy", ai: 0 },
  { id: "bonnie", ai: 0 },
  { id: "freddie", ai: 0 },
  { id: "chica", ai: 0 },
  { id: "funtimefoxy", ai: 0 },
  { id: "marionette", ai: 0 },
  { id: "witheredfoxy", ai: 0 },
  { id: "lolbit", ai: 0 },
  { id: "mangle", ai: 0 },
  { id: "omc", ai: 0 }
];

let foxyStage = 0;
let funfoxyStage = 0;

let inGame = false;

const state = {
  cam:0,
  lastcam=0,
  flashlight: false,
  mask: false,
  camera: false,
  leftdoor: false,
  rightdoor: false,
  middledoor: false
};

let musicBox = 100;
let power = 100;

let powerDrain = 0;
let musicBoxDrain = 0;

let hardmode = false;
let challenges = {
  aggressive: false,
  longnights: false
};

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      // do thing
    }
    if (e.key === "1") {
      changeCamera(key);
    }
    if (e.key === "2") {
      changeCamera(key);
    }
    if (e.key === "3") {
      changeCamera(key);
    }
    if (e.key === "q") {
      // do thing MASK
    }
    if (e.key === "e") {
      // do thing FLASH
    }
    if (e.key === "w") {
      // do thing FRONT
    }
    if (e.key === "a") {
      // do thing LEFT
    }
    if (e.key === "s") {
      // do thing CAMERA
    }
    if (e.key === "d") {
      // do thing RIGHT
    }
    handleLolbit(e.key);
});


const keysLOL = {
    k1: false,
    k2: false,
    k3: false
};

function handleLolbit(key) {
  if (!lolbit) return;
  if (key === "l" && !keysLOL.k1) {
    keysLOL.k1 = true;
  }
  if (key === "o" && !keysLOL.k2 && keysLOL.k1) {
    keysLOL.k2 = true;
  }
  if (key === "l" && !keysLOL.k3 && keysLOL.k1 && keysLOL.k2) {
    keysLOL.k3 = true;
    lolbit = false;
    resetKeys();
  }
}

function resetKeys() {
  for (const key in keysLOL) {
        keysLOL[key] = false;
    }
}


// bonnie goes left chica goes right freddy should do the hor hor hor foxy should
// office = 0 left = 1 middle = 2 right = 3
