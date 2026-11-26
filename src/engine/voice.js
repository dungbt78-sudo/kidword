// Voice — Vietnamese narration via the browser's built-in speech synthesis
// (Web Speech API). Nothing is sent over the network by this code; phones
// (Android / iOS) ship a Vietnamese voice. If no Vietnamese voice exists, the
// game simply stays silent for narration. Respects the Voice and Sound settings.
import { getSetting } from "../progress/settings.js";

// Fixed Pip lines, keyed by the ids the game already uses.
export const LINES = {
  onb_steer: "Chào con! Tớ là Pip. Chạm vào làn trái, làn giữa hoặc làn phải để lái xe nhé.",
  onb_collect: "Nhặt những ngôi sao lấp lánh để ghi điểm. Và nhớ lái tránh mấy cái cọc nhé!",
  onb_gate: "Khi có câu hỏi hiện ra, con lái xe vào làn có đáp án đúng. Có bao nhiêu chấm?",
  onb_ready: "Con làm được rồi! Sẵn sàng vừa đua vừa học chưa? Xuất phát thôi!",
  teach_intro: "Mình cùng xem nhé. Con làm được mà!",
  hint_intro: "Tớ gợi ý một chút nhé.",
  levelup: "Lên cấp rồi! Xem cách làm nhé.",
  win: "Về đích rồi! Con lái giỏi lắm!",
};

const synth = typeof window !== "undefined" ? window.speechSynthesis : null;
let viVoice = null;
let enVoice = null;
let loaded = false;

// Giọng "vui nhộn"/robot trên iPhone, Mac (Albert, Zarvox...) và bộ Eloquence (Eddy, Flo...)
// đọc rất lạ — không bao giờ chọn.
const ODD = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|kathy|fred|deranged|hysterical|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
function rank(v) {
  let r = 0;
  if (/^en[-_]US/i.test(v.lang)) r += 4; else if (/^en[-_]GB/i.test(v.lang)) r += 3;
  if (v.localService) r += 2;
  if (/samantha|ava|allison|susan|zoe|nicky|karen|zira|aria|jenny|google us english/i.test(v.name)) r += 2;
  if (/enhanced|premium|neural|natural/i.test(v.name)) r += 1;
  return r;
}
function pickVoice() {
  if (!synth) return null;
  const voices = synth.getVoices() || [];
  if (!voices.length) return null;
  loaded = true;
  const vi = voices.filter((v) => /^vi([-_]|$)/i.test(v.lang) && !ODD.test(v.name));
  const viLocal = vi.filter((v) => v.localService);
  viVoice = (viLocal.length ? viLocal : vi)[0] || null;
  const en = voices.filter((v) => /^en([-_]|$)/i.test(v.lang) && !ODD.test(v.name)).sort((a, b) => rank(b) - rank(a));
  enVoice = en[0] || null;
  return viVoice;
}
if (synth) {
  pickVoice();
  try { synth.addEventListener("voiceschanged", pickVoice); } catch (e) {}
  let tries = 0;
  const t = setInterval(() => { if (loaded || ++tries > 20) clearInterval(t); else pickVoice(); }, 250);
  // iPhone chỉ cho phát tiếng nếu lần đọc đầu nằm trong một lần chạm: "mở khóa" ở lần chạm đầu tiên.
  let unlocked = false;
  const unlock = () => {
    if (unlocked) return;
    unlocked = true;
    try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; keepRef(u); synth.speak(u); } catch (e) {}
    pickVoice();
  };
  ["touchend", "pointerup", "click", "keydown"].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));
}

// Safari có thể thu hồi utterance trước khi đọc xong (mất tiếng giữa chừng): giữ tham chiếu.
const keep = new Set();
function keepRef(u) {
  keep.add(u);
  const drop = () => keep.delete(u);
  u.onend = drop; u.onerror = drop;
  setTimeout(drop, 30000);
}

function enabled() {
  return !!synth && getSetting("voice") && getSetting("sound");
}

function utter(text, lang) {
  const isEn = /^en/i.test(lang || "");
  const u = new SpeechSynthesisUtterance(isEn ? String(text).replace(/_{2,}/g, " blank ") : text);
  if (!loaded) pickVoice();
  const v = isEn ? enVoice : viVoice;
  u.lang = v ? v.lang.replace("_", "-") : (isEn ? "en-US" : "vi-VN");
  if (v) u.voice = v;
  u.rate = isEn ? 0.8 : 0.95;
  u.pitch = 1.1;
  keepRef(u);
  return u;
}

let lastCancel = 0;
let pending = null;
// Speak a list of [text, lang] parts in order. Cancels what is playing unless
// `queue` is true. Vietnamese parts are skipped when the device has no
// Vietnamese voice (an English voice would read them wrongly).
export function speakParts(parts, queue = false) {
  if (!enabled() || !parts || !parts.length) return;
  const list = parts.filter(([text, lang]) => text && (/^en/i.test(lang || "") || !loaded || viVoice));
  try {
    if (!queue) { synth.cancel(); lastCancel = Date.now(); clearTimeout(pending); }
    const go = () => {
      try { if (synth.paused) synth.resume(); for (const [text, lang] of list) synth.speak(utter(text, lang)); } catch (e) {}
    };
    // speak() ngay sau cancel() hay bị iPhone nuốt mất: chờ một nhịp ngắn.
    const wait = 80 - (Date.now() - lastCancel);
    if (wait > 0) pending = setTimeout(go, wait); else go();
  } catch (e) {}
}

// Speak Vietnamese (or another language) text, replacing anything playing.
export function speak(text, lang = "vi-VN") {
  speakParts([[text, lang]]);
}

// Play a fixed Pip line by id, optionally followed by extra Vietnamese text
// (e.g. the explanation in a teach modal) and extra parts (e.g. an English word).
export function playVoice(id, extra = "", tail = []) {
  const base = LINES[id] || "";
  speakParts([[[base, extra].filter(Boolean).join(" "), "vi-VN"], ...tail]);
}

export function stopVoice() {
  clearTimeout(pending);
  try { if (synth) { synth.cancel(); lastCancel = Date.now(); } } catch (e) {}
}
