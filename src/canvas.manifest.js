export const manifest = {
  screens: {
    scr_y63c0n: { name: "Opening", route: "/", state: { "step": 0 }, position: { "x": 160, "y": 220 } },
    scr_6squ71: { name: "The Journey", route: "/", state: { "step": 1 }, position: { "x": 1560, "y": 220 } },
    scr_wkqtnk: { name: "Final Build-Up", route: "/", state: { "step": 2 }, position: { "x": 2960, "y": 220 } },
    scr_0gtp9x: { name: "Final Reveal", route: "/", state: { "step": 3 }, position: { "x": 4360, "y": 220 } }
  },
  sections: {
    sec_9etsp4: { name: "Hero Experience", x: 0, y: 0, width: 5720, height: 1180 }
  },
  layers: [
  { kind: "section", id: "sec_9etsp4", children: [
    { kind: "screen", id: "scr_y63c0n" },
    { kind: "screen", id: "scr_6squ71" },
    { kind: "screen", id: "scr_wkqtnk" },
    { kind: "screen", id: "scr_0gtp9x" }]
  }]

};