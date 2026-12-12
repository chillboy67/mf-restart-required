// Entry for make.fun bounty u-bryanphan-restart-required-to-update-the-honest-one-38780de7.
// One line, at most 199 characters. The line is written verbatim
// to entry.txt in the output directory; no trailing newline, so the
// judged text is exactly the line below.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Restart required to install updates. You have 40 unsaved tabs, one unsaved document, and exactly zero say in when this happens. Restarting in 10 minutes.");

// 153 characters. Written as a single literal so the output
// is byte-for-byte deterministic across runs.
