import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry = `DRIFT-GATE: score shots 0-100; <92 reshoot, never prompt-patch.
1 ANCHORS: 9 refs(front/3-4/profile x neutral/grin/squint,1024x1024) [NAME,age] face[jaw/brow/nose] hair[color/cut/part] eyes[color/gap] mark[1,side] body[height/build] outfit[3+hex] palette[5hex] head:body1:7.5.
2 SHOT:'[NAME+anchors verbatim],[1verb],[place],[35/50/85mm],[wide/med/close],key[dir,3200/5600K],[stock/grain] --cref ref_03 --cw85 --seed base+# --ar16:9' Neg:morph,fingers,wardrobe/palette drift,text. [model vX] 24fps CFG6.5 32steps DPM++2M.
3 CONTINUITY:1 seed family,LoRA/adapter0.65,wardrobe/prop/background bible(hex+side),eyeline L/R logged;match-cut motion,6f dissolve=time jump.
4 SOUND:voice[age/accent/110-140Hz/145wpm],60s clone ref;dialogue-16LUFS peaks-1dBTP lip-sync<40ms;ambience-32dB music-24dB duck6dB SFX on-frame.
5 QC:upscale2x 3840x2160,24>48fps pans,face/hands/flicker q12f,ref overlay50%;ProRes422+H.264 25Mbps.
FIX drift cw85>95 LoRA.65>.5;outfit+hex/side;lip-2f;flicker denoise.35 lock seed.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== entry) throw new Error("read-back mismatch");
if (back.length < 1 || back.length > 1000) throw new Error(`gate: ${back.length} chars`);
console.log(`entry.txt ok: ${back.length} chars`);

// Second-pass guard: the formula must stay complete and paste-ready.
const required = [
  "DRIFT-GATE", "ANCHORS", "SHOT", "CONTINUITY", "SOUND", "QC", "FIX",
  "LoRA", "LUFS", "lip-sync", "flicker", "palette", "eyeline",
];
for (const token of required) {
  if (!back.includes(token)) throw new Error(`missing section: ${token}`);
}
if (back !== back.trim()) throw new Error("entry has outer whitespace");
if (/[ \t]{2,}/.test(back)) throw new Error("entry has double spaces");
const lines = back.split("\n");
if (lines.length !== 7) throw new Error(`expected 7 lines, got ${lines.length}`);
if (lines.some((line) => line.trim() !== line)) {
  throw new Error("line has stray whitespace");
}
console.log(`guard ok: ${required.length} sections, ${lines.length} lines`);
