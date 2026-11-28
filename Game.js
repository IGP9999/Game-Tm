let currentCamera = null;

let OMC = false;

const positions = [
  { id: "foxy", camera: null },
  { id: "bonnie", camera: null },
  { id: "chica", camera: null },
  { id: "freddy", camera: null },
  { id: "funtimefoxy", camera: null },
  { id: "funtimefreddy", camera: null },
  { id: "witheredfoxy", camera: null },
  { id: "lolbit", camera: null }
];

const characters = [
  { id: "foxy", ai: 0 },
  { id: "bonnie", ai: 0 },
  { id: "freddie", ai: 0 },
  { id: "chica", ai: 0 },
  { id: "funtimefoxy", ai: 0 },
  { id: "funtimefreddy", ai: 0 },
  { id: "witheredfoxy", ai: 0 },
  { id: "lolbit", ai: 0 },
  { id: "mangle", ai: 0 },
  { id: "omc", ai: 0 }
];

let foxyStage = 0;
let funfoxyStage = 0;

let inGame = false;

const state = [
  { flashlight: false },
  { mask: false },
  { camera: false },
  { leftdoor: false },
  { rightdoor: false },
  { middledoor: false }
];

let musicBox = 100;
let power = 100;

let powerDrain = 0;
let musicBoxDrain = 0;

let hardmode = false;
let challenges = [
  { aggressive: false },
  { longnights: false }
];

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      // do thing
    }
});


// bonnie goes left chica goes right freddy should do the hor hor hor foxy should
