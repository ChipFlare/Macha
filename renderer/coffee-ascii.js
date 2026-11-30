// Animated ASCII coffee cup for the triple-click-the-logo easter egg.
//
// Source: internet-sourced ASCII art. Steam animation (6 frames, 3 rows each) and
// the `.---------.` cup skeleton are adapted from "coffee-break"
// (https://github.com/zondatw/coffee-break, bin/coffee-break.sh).
// Original art there is community-shared ASCII; see that repo for its license.
// The cup label was shortened and re-laid-out for Macha; no trademarks implied.
//
// Classic ASCII coffee cups this style descends from are also on
// ascii.co.uk/art/coffee and coffee.ascii.uk. Keep this file text-only.

// 6-frame steam animation, 3 rows per frame. Reused from coffee-break.sh `STEAM`.
const STEAM = [
  "   ) ) )   ", "  (   (   ", "   )  )   ",
  "  (   (    ", "   )   )  ", "  ( ( (   ",
  "   ) ( )   ", "  (  (    ", "   ) ) )  ",
  "  ( (      ", "   ) ( )  ", "  (   (   ",
  "   )  ) )  ", "  ( (  (  ", "   ) ( )  ",
  "  ( ( (    ", "   )  ) ) ", "  ( (  (  "
];

// Cup body; steam rows are prepended per frame. Skeleton from coffee-break.sh.
const CUP = [
  "   .---------.",
  "   |         |o",
  "   `---------'",
  "    '--------'"
];

const CUP_LABEL = [
  "   .---------.",
  "   |  macha  |o",
  "   `---------'",
  "    '--------'"
];

// 6 frames; each is 3 steam rows + the cup. `labelled` swaps in the macha cup.
function frames(labelled) {
  const body = labelled ? CUP_LABEL : CUP;
  const out = [];
  for (let f = 0; f < 6; f++) {
    out.push([STEAM[f * 3], STEAM[f * 3 + 1], STEAM[f * 3 + 2], ...body].join("\n"));
  }
  return out;
}

const FRAMES = frames(true);

// Browser-global for the renderer; also CommonJS-friendly.
(function (g) {
  g.MACHA_COFFEE_ASCII = { FRAMES, STEAM, CUP, CUP_LABEL, frames };
  if (typeof module !== "undefined") module.exports = g.MACHA_COFFEE_ASCII;
})(typeof window !== "undefined" ? window : globalThis);
