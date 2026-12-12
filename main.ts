// Restart Required to Update: The Honest One-Line Popup.
// Forty unsaved tabs, zero say in the timing.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  'Restart required to install updates. You have 40 unsaved tabs, one unsaved document, and exactly zero say in when this happens. Restarting in 10 minutes.';

writeFileSync(outDir + '/entry.txt', line);

// Painful realism: the countdown at the end is the part that hurts.
