// Phòng thi tiếng Anh — nghe hội thoại, đóng vai, làm bài và chấm điểm.
// Không mạng, không tài khoản: kết quả lưu trong trình duyệt của máy đang dùng.
import { LEVELS, TESTS, CAST } from "./data.js";

const KEY = "kidword-exam:v1";
const app = document.getElementById("app");

// ---------------------------------------------------------------- storage
function loadStore() {
  try { return JSON.parse(localStorage.getItem(KEY)) || { results: {}, history: [], voice: true }; }
  catch (e) { return { results: {}, history: [], voice: true }; }
}
const store = loadStore();
function persist() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }

// ---------------------------------------------------------------- helpers
function h(tag, attrs = {}, kids = []) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "text") e.textContent = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const c of [].concat(kids)) if (c != null) e.append(c);
  return e;
}
function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
function show(...kids) { app.replaceChildren(...kids); window.scrollTo(0, 0); }
const levelOf = (id) => LEVELS.find((l) => l.id === id);
const PASS = 60; // đạt từ 60% thì mở bài tiếp theo trong cùng cấp
const testsOf = (levelId) => TESTS.filter((t) => t.level === levelId);
function isOpen(t) {
  if (store.unlockAll) return true;
  const list = testsOf(t.level);
  const k = list.indexOf(t);
  if (k <= 0) return true;
  const prev = store.results[list[k - 1].id];
  return !!prev && prev.best >= PASS;
}
function nextTest(t) {
  const list = testsOf(t.level);
  return list[list.indexOf(t) + 1] || null;
}

// ---------------------------------------------------------------- speech
// Lưu ý cho giọng đọc trên điện thoại:
// - Chrome Android bỏ mất câu nếu gọi speak() ngay sau cancel(): chờ một nhịp.
// - Utterance phải được giữ tham chiếu, nếu không onend có thể không bao giờ chạy.
// - onend đôi khi không đến: có hẹn giờ dự phòng theo độ dài câu.
// - Ưu tiên giọng cài sẵn trên máy (localService); giọng qua mạng hay bị im.
// - Máy không có giọng tiếng Việt thì không đọc phần tiếng Việt (tránh giọng Anh đọc sai).
const synth = window.speechSynthesis || null;
let voices = { f: null, m: null, vi: null, loaded: false };
const keep = new Set();
let lastCancel = 0;

function prefLocal(list) {
  const local = list.filter((v) => v.localService);
  return local.length ? local : list;
}
// Giọng "vui nhộn"/robot trên iPhone, Mac (Albert, Bad News, Zarvox...) và bộ Eloquence (Eddy, Flo...)
// đọc rất lạ, trẻ nghe sai. Không bao giờ chọn các giọng này.
const ODD = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|kathy|fred|deranged|hysterical|pipe organ|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
const GOOD_F = /samantha|ava|allison|susan|zoe|nicky|karen|moira|tessa|serena|kate|stephanie|martha|zira|aria|jenny|libby|sonia|hazel|google us english|female/i;
const GOOD_M = /daniel|aaron|arthur|gordon|tom|evan|nathan|alex|oliver|david|guy|ryan|mark|george|james|google uk english male|\bmale/i;
function rank(v) {
  let r = 0;
  if (/^en[-_]US/i.test(v.lang)) r += 4; else if (/^en[-_]GB/i.test(v.lang)) r += 3; else if (/^en[-_](AU|IE|CA)/i.test(v.lang)) r += 1;
  if (v.localService) r += 2;
  if (/enhanced|premium|neural|natural/i.test(v.name)) r += 1;
  return r;
}
function pickVoices() {
  if (!synth) return;
  const all = synth.getVoices() || [];
  if (!all.length) return;
  voices.loaded = true;
  const en = all.filter((v) => /^en([-_]|$)/i.test(v.lang) && !ODD.test(v.name)).sort((a, b) => rank(b) - rank(a));
  const isF = (v) => GOOD_F.test(v.name) && !/\bmale/i.test(v.name.replace(/female/i, ""));
  const isM = (v) => !isF(v) && GOOD_M.test(v.name);
  voices.f = en.find(isF) || en[0] || null;
  voices.m = en.find(isM) || en.find((v) => v !== voices.f) || voices.f;
  voices.vi = prefLocal(all.filter((v) => /^vi([-_]|$)/i.test(v.lang) && !ODD.test(v.name)))[0] || null;
}
if (synth) {
  pickVoices();
  synth.addEventListener?.("voiceschanged", pickVoices);
  // Một số máy chỉ trả danh sách giọng sau vài lần hỏi.
  let tries = 0;
  const t = setInterval(() => { if (voices.loaded || ++tries > 20) clearInterval(t); else pickVoices(); }, 250);
}

// iPhone (Safari) chỉ cho phát tiếng nếu lần đọc đầu tiên nằm ngay trong một lần chạm.
// Ở lần chạm đầu tiên ta đọc một câu rỗng để "mở khóa" giọng đọc cho cả trang.
let unlocked = false;
function unlock() {
  if (unlocked || !synth) return;
  unlocked = true;
  try {
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0; keep.add(u); u.onend = () => keep.delete(u);
    synth.speak(u);
  } catch (e) {}
  pickVoices();
}
["touchend", "pointerup", "click", "keydown"].forEach((ev) => document.addEventListener(ev, unlock, { capture: true, passive: true }));
// iOS hay "treo" giọng đọc khi chuyển ứng dụng; quay lại thì khởi động lại.
document.addEventListener("visibilitychange", () => { if (!document.hidden && synth) { try { synth.cancel(); } catch (e) {} } });

function stopSpeech() {
  try { if (synth) { synth.cancel(); lastCancel = Date.now(); } } catch (e) {}
}
function speakUtter(u, text) {
  return new Promise((resolve) => {
    let done = false;
    const finish = () => { if (done) return; done = true; keep.delete(u); clearTimeout(timer); resolve(); };
    u.onend = finish;
    u.onerror = finish;
    keep.add(u);
    // dự phòng: ~ 0,45 giây mỗi từ + 3 giây
    const timer = setTimeout(finish, 3000 + text.split(/\s+/).length * 450);
    const go = () => {
      try { if (synth.paused) synth.resume(); synth.speak(u); } catch (e) { finish(); }
    };
    // Trên iPhone, gọi speak() ngay sau cancel() hay bị nuốt mất: chờ một nhịp ngắn.
    const wait = 80 - (Date.now() - lastCancel);
    if (wait > 0) setTimeout(go, wait); else go();
  });
}
// Bỏ ký tự gây đọc sai (gạch dưới, mũi tên, biểu tượng) trước khi đọc.
function clean(text) {
  return String(text).replace(/_{2,}/g, " blank ").replace(/[→…"“”]/g, " ").replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, "").replace(/\s+/g, " ").trim();
}
// Speak one English line; resolves when finished (or immediately if muted).
function say(text, sex = "f") {
  if (!synth || !store.voice || !text) return Promise.resolve();
  if (!voices.loaded) pickVoices();
  const t = clean(text);
  const u = new SpeechSynthesisUtterance(t);
  const v = sex === "m" ? voices.m : voices.f;
  u.lang = v ? v.lang.replace("_", "-") : "en-US";
  if (v) u.voice = v;
  u.rate = 0.85;
  u.pitch = sex === "m" ? (voices.m === voices.f ? 0.8 : 1) : 1.1;
  return speakUtter(u, t);
}
function sayVi(text) {
  if (!synth || !store.voice || !text) return Promise.resolve();
  if (!voices.loaded) pickVoices();
  if (voices.loaded && !voices.vi) return Promise.resolve(); // không có giọng Việt: bỏ qua, chữ vẫn hiện trên màn hình
  const u = new SpeechSynthesisUtterance(clean(text));
  u.lang = "vi-VN";
  if (voices.vi) u.voice = voices.vi;
  return speakUtter(u, text);
}

const voiceBtn = document.getElementById("voice-toggle");
function paintVoice() { voiceBtn.textContent = store.voice ? "🔊 Đọc to: bật" : "🔇 Đọc to: tắt"; }
voiceBtn.addEventListener("click", () => { store.voice = !store.voice; persist(); if (!store.voice) stopSpeech(); paintVoice(); });
paintVoice();

// ---------------------------------------------------------------- home
function stars(pct) { return pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0; }
function starText(n) { return "★".repeat(n) + "☆".repeat(3 - n); }

function home() {
  stopSpeech();
  const levels = LEVELS.map((L) => {
    const list = testsOf(L.id);
    const passed = list.filter((t) => (store.results[t.id] || {}).best >= PASS).length;
    let lockedSeen = 0;
    const tests = list.map((t, k) => {
      const r = store.results[t.id];
      if (!isOpen(t)) {
        lockedSeen++;
        if (lockedSeen > 1) return null; // chỉ hiện bài khóa đầu tiên, các bài sau gộp lại
        return h("button", { class: "test locked", type: "button", disabled: true }, [
          h("span", {}, [h("b", { text: `🔒 Bài ${k + 1}` }), h("small", { text: `Đạt ${PASS}% bài trước để mở` })]),
        ]);
      }
      return h("button", { class: "test", type: "button", onclick: () => dialogue(t) }, [
        h("span", {}, [h("b", { text: `${k + 1}. ${t.title}` }), h("small", { text: t.vi })]),
        h("span", { class: "score", text: r ? `${starText(stars(r.best))} ${r.best}%` : "Mới ✨" }),
      ]);
    });
    return h("section", { class: "level", style: `background:${L.color}` }, [
      h("header", {}, [h("b", { text: L.name }), h("span", { class: "tag", text: L.cefr })]),
      h("p", { class: "small", text: L.note }),
      h("div", { class: "bar", style: "background:rgba(255,255,255,.35)" }, [h("i", { style: `width:${(passed / list.length) * 100}%;background:#fff` })]),
      h("p", { class: "small", text: `Đã qua ${passed}/${list.length} bài` }),
      ...tests.filter(Boolean),
      lockedSeen > 1 ? h("p", { class: "small", text: `🔒 Còn ${lockedSeen - 1} bài nữa sẽ mở dần khi con qua bài.` }) : null,
    ]);
  });
  const hist = store.history.slice(-8).reverse();
  show(
    h("h1", { text: "📝 Phòng thi tiếng Anh" }),
    h("p", { class: "muted", text: "Nghe hội thoại, đóng vai rồi làm bài kiểm tra. Chọn bài theo lớp của con." }),
    ...levels,
    h("h3", { text: "Kết quả gần đây" }),
    hist.length
      ? h("table", {}, hist.map((x) => h("tr", {}, [
          h("td", { text: x.date }),
          h("td", { text: (TESTS.find((t) => t.id === x.id) || {}).title || x.id }),
          h("td", { text: `${x.score}/${x.total}` }),
        ])))
      : h("p", { class: "muted small", text: "Con chưa làm bài nào. Kết quả sẽ hiện ở đây để bố mẹ theo dõi." }),
    parentGate(),
  );
}

// Bố mẹ: mở khóa tất cả bài (cần giải một phép tính để trẻ không tự bấm).
function parentGate() {
  const a = 6 + Math.floor(Math.random() * 7), b = 7 + Math.floor(Math.random() * 6);
  const box = h("div", { class: "slot" });
  const input = h("input", { id: "parent-answer", type: "tel", inputmode: "numeric", "aria-label": "Đáp án",
    style: "font:inherit;font-size:20px;padding:10px;border-radius:12px;border:2px solid var(--line);width:100px" });
  const msg = h("p", { class: "small muted", text: "" });
  const go = h("button", { class: "btn soft", type: "button", text: store.unlockAll ? "Khóa lại theo tiến độ" : "Mở tất cả bài" });
  go.addEventListener("click", () => {
    if (parseInt(input.value, 10) !== a * b) { msg.textContent = "Chưa đúng, thử lại nhé."; input.value = ""; return; }
    store.unlockAll = !store.unlockAll; persist(); home();
  });
  box.append(
    h("b", { text: "👪 Dành cho bố mẹ" }),
    h("p", { class: "small", text: store.unlockAll
      ? "Đang mở tất cả bài. Muốn quay lại mở dần theo tiến độ thì giải phép tính dưới đây."
      : `Bình thường con phải đạt ${PASS}% mới mở bài tiếp. Muốn mở tất cả bài, hãy giải phép tính:` }),
    h("div", { class: "row", style: "align-items:center" }, [h("span", { text: `${a} × ${b} =` }), input, go]),
    msg,
  );
  return box;
}

// ---------------------------------------------------------------- dialogue
function dialogue(t) {
  stopSpeech();
  const L = levelOf(t.level);
  let showText = L.transcript;
  let showVi = false;
  let playing = false;
  const speakers = [...new Set(t.lines.map((l) => l[0]))];
  const bubbles = t.lines.map(([who, en, vi], i) => {
    const b = h("div", { class: "bubble" + (who === speakers[1] ? " right" : ""), role: "button", tabindex: "0",
      onclick: () => { stopSpeech(); say(en, CAST[who]); } }, [
      h("div", { class: "who", text: who }),
      h("div", { class: "say", text: en }),
      vi ? h("div", { class: "vi", text: vi, hidden: true }) : null,
    ]);
    return b;
  });
  const list = h("div", { class: "bubbles" + (showText ? "" : " hidden-text") }, bubbles);
  const turn = h("div", { class: "turn", hidden: true });

  let run = 0;
  async function play(myRole) {
    stopSpeech();
    const me = ++run; // bấm "Nghe" lần nữa thì vòng đọc cũ dừng hẳn, không đọc chồng
    playing = true;
    turn.hidden = true;
    bubbles.forEach((b) => b.classList.remove("mine"));
    for (let i = 0; i < t.lines.length && playing && me === run; i++) {
      const [who, en] = t.lines[i];
      bubbles.forEach((b, j) => b.classList.toggle("now", j === i));
      bubbles[i].scrollIntoView({ block: "nearest", behavior: "smooth" });
      if (myRole && who === myRole) {
        bubbles[i].classList.add("mine");
        turn.hidden = false;
        turn.replaceChildren(h("p", { text: `Đến lượt con (${who}): đọc to câu này nhé!` }),
          h("p", { text: en, style: "font-size:20px;margin:6px 0" }),
          h("button", { class: "btn good", type: "button", text: "Con đọc xong ✓" }));
        await new Promise((res) => turn.querySelector("button").addEventListener("click", res, { once: true }));
        if (me !== run) return;
        turn.hidden = true;
        bubbles[i].classList.remove("mine");
      } else {
        await say(en, CAST[who]);
        if (!store.voice) await new Promise((r) => setTimeout(r, 1200));
      }
    }
    if (me !== run) return;
    bubbles.forEach((b) => b.classList.remove("now"));
    playing = false;
  }

  const toggles = [
    !L.transcript ? h("button", { class: "btn soft", type: "button", onclick: (e) => {
      showText = !showText; list.classList.toggle("hidden-text", !showText);
      e.currentTarget.textContent = showText ? "🙈 Ẩn lời thoại" : "👀 Hiện lời thoại";
    }, text: "👀 Hiện lời thoại" }) : null,
    L.showVi ? h("button", { class: "btn soft", type: "button", onclick: (e) => {
      showVi = !showVi; list.querySelectorAll(".vi").forEach((v) => (v.hidden = !showVi));
      e.currentTarget.textContent = showVi ? "Ẩn nghĩa tiếng Việt" : "🇻🇳 Hiện nghĩa tiếng Việt";
    }, text: "🇻🇳 Hiện nghĩa tiếng Việt" }) : null,
  ].filter(Boolean);

  show(
    h("button", { class: "linkbtn", style: "color:var(--brand);align-self:flex-start", type: "button", onclick: () => { playing = false; home(); }, text: "← Danh sách bài" }),
    h("div", {}, [h("h2", { text: t.title }), h("p", { class: "muted small", text: `${L.name} · ${L.cefr} · ${t.vi}` })]),
    h("p", { class: "small", text: L.transcript
      ? "Bước 1: Nghe hội thoại (chạm vào từng câu để nghe lại). Bước 2: Đóng vai. Bước 3: Làm bài."
      : "Bước 1: Nghe hội thoại khi chưa nhìn lời. Bước 2: Hiện lời, đóng vai. Bước 3: Làm bài." }),
    h("div", { class: "row" }, [
      h("button", { class: "btn", type: "button", onclick: () => play(null), text: "▶ Nghe cả bài" }),
      ...speakers.map((s) => h("button", { class: "btn soft", type: "button", onclick: () => play(s), text: `🎭 Con là ${s}` })),
    ]),
    toggles.length ? h("div", { class: "row" }, toggles) : null,
    turn,
    list,
    h("button", { class: "btn good", type: "button", onclick: () => { playing = false; stopSpeech(); quiz(t); }, text: "Làm bài kiểm tra →" }),
  );
}

// ---------------------------------------------------------------- quiz
function quiz(t) {
  const L = levelOf(t.level);
  const qs = t.qs;
  let i = 0, score = 0;
  const wrong = [];

  function next() {
    if (i >= qs.length) return result(t, score, qs.length, wrong);
    const q = qs[i];
    const head = [
      h("div", { class: "row", style: "justify-content:space-between;align-items:center" }, [
        h("b", { text: `Câu ${i + 1}/${qs.length}` }),
        h("span", { class: "muted small", text: t.title }),
      ]),
      h("div", { class: "bar" }, [h("i", { style: `width:${(i / qs.length) * 100}%` })]),
    ];
    if (q.t === "order") return order(q, head);
    return choice(q, head);
  }

  function done(ok, q, correctText) {
    if (ok) score++;
    else wrong.push({ q: q.q || "Sắp xếp hội thoại", a: correctText });
  }

  function choice(q, head) {
    const correct = q.a[0];
    const opts = shuffle(q.a);
    const fb = h("div", { class: "feedback", hidden: true });
    const nextBtn = h("button", { class: "btn good", type: "button", hidden: true, onclick: () => { i++; next(); }, text: "Câu tiếp →" });
    const title = { mc: "Nghe/đọc hội thoại rồi trả lời:", reply: "Bạn ấy nói câu này. Con đáp lại thế nào?", gap: "Chọn từ đúng điền vào chỗ trống:" }[q.t];
    const buttons = opts.map((o) => h("button", { class: "opt", type: "button", onclick: (e) => {
      buttons.forEach((b) => (b.disabled = true));
      const ok = o === correct;
      e.currentTarget.classList.add(ok ? "ok" : "no");
      if (!ok) buttons[opts.indexOf(correct)].classList.add("ok");
      fb.hidden = false;
      fb.className = "feedback " + (ok ? "ok" : "no");
      fb.textContent = ok ? "Chính xác! 🎉" : `Chưa đúng. Đáp án: ${correct}`;
      done(ok, q, correct);
      stopSpeech();
      say(q.t === "gap" ? q.q.replace("___", correct) : correct, "f");
      nextBtn.hidden = false;
      nextBtn.focus();
    } }, o));
    show(...head,
      h("p", { class: "muted small", text: title }),
      h("div", { class: "prompt", role: "button", tabindex: "0", onclick: () => { stopSpeech(); say(q.q, "m"); } }, [
        q.t === "reply" ? "🗣 " : "", q.q,
        L.showVi && q.vi ? h("div", { class: "vi", text: q.vi }) : null,
      ]),
      h("div", { class: "opts" }, buttons), fb, nextBtn);
    stopSpeech();
    (async () => {
      if (q.t !== "gap") await say(q.q, "m");
      if (L.showVi && q.vi) await sayVi(q.vi);
    })();
  }

  function order(q, head) {
    const lines = t.lines.slice(0, q.n);
    const want = lines.map((l) => l[1]);
    let pool = shuffle(want);
    if (pool.join() === want.join()) pool = [...pool.slice(1), pool[0]];
    const picked = [];
    const slot = h("div", { class: "slot" });
    const src = h("div", { class: "chips" });
    const fb = h("div", { class: "feedback", hidden: true });
    const check = h("button", { class: "btn", type: "button", disabled: true, text: "Kiểm tra" });
    const nextBtn = h("button", { class: "btn good", type: "button", hidden: true, onclick: () => { i++; next(); }, text: "Câu tiếp →" });
    let locked = false;
    function paint() {
      slot.replaceChildren(...(picked.length ? picked.map((s, k) => h("button", { class: "chip placed", type: "button",
        onclick: () => { if (locked) return; picked.splice(k, 1); paint(); } }, `${k + 1}. ${s}`))
        : [h("p", { class: "muted small", text: "Chạm các câu bên dưới theo đúng thứ tự…" })]));
      src.replaceChildren(...pool.filter((s) => !picked.includes(s)).map((s) => h("button", { class: "chip", type: "button",
        onclick: () => { if (locked) return; picked.push(s); paint(); } }, s)));
      check.disabled = picked.length !== want.length || locked;
    }
    check.addEventListener("click", () => {
      locked = true;
      const ok = picked.every((s, k) => s === want[k]);
      [...slot.children].forEach((c, k) => c.classList.add(picked[k] === want[k] ? "ok" : "no"));
      fb.hidden = false;
      fb.className = "feedback " + (ok ? "ok" : "no");
      fb.replaceChildren(ok ? "Đúng thứ tự rồi! 🎉" : "Chưa đúng. Thứ tự đúng là:",
        ...(ok ? [] : want.map((s, k) => h("div", { text: `${k + 1}. ${s}` }))));
      done(ok, q, want.join(" → "));
      check.hidden = true;
      nextBtn.hidden = false;
    });
    paint();
    show(...head, h("p", { class: "muted small", text: q.vi || "Sắp xếp các câu theo đúng thứ tự trong hội thoại:" }), slot, src, check, fb, nextBtn);
  }

  next();
}

// ---------------------------------------------------------------- result
function result(t, score, total, wrong) {
  const pct = Math.round((score / total) * 100);
  const s = stars(pct);
  const prev = store.results[t.id];
  store.results[t.id] = { best: Math.max(pct, prev ? prev.best : 0), last: pct, tries: (prev ? prev.tries : 0) + 1 };
  const d = new Date();
  store.history.push({ id: t.id, score, total, date: `${d.getDate()}/${d.getMonth() + 1}` });
  if (store.history.length > 100) store.history.shift();
  persist();
  const msg = s === 3 ? "Xuất sắc! Con nghe hiểu rất tốt." : s === 2 ? "Giỏi lắm! Ôn lại vài câu sai là hoàn hảo." : s === 1 ? "Cố lên! Nghe lại hội thoại rồi làm lại nhé." : "Không sao cả. Mình nghe lại từ đầu nhé!";
  sayVi(msg);
  show(
    h("h2", { text: `Kết quả: ${t.title}` }),
    h("div", { class: "stars", text: starText(s), "aria-label": `${s} sao` }),
    h("div", { class: "big", text: `${score}/${total}` }),
    h("p", { style: "text-align:center", text: msg }),
    wrong.length ? h("h3", { text: "Xem lại câu sai" }) : null,
    ...wrong.map((w) => h("div", { class: "feedback no" }, [h("div", { text: w.q }), h("div", { class: "small", text: `Đáp án: ${w.a}` })])),
    (() => {
      const nx = nextTest(t);
      if (!nx) return h("p", { class: "small muted", style: "text-align:center", text: "Con đã đến bài cuối của cấp này. Thử cấp tiếp theo nhé!" });
      if (pct >= PASS || store.unlockAll) {
        return h("button", { class: "btn good", type: "button", onclick: () => dialogue(nx), text: `Bài tiếp: ${nx.title} →` });
      }
      return h("p", { class: "feedback no", text: `Cần đạt ${PASS}% để mở bài tiếp theo. Con nghe lại rồi làm lại nhé!` });
    })(),
    h("div", { class: "row" }, [
      h("button", { class: "btn soft", type: "button", onclick: () => dialogue(t), text: "↻ Nghe lại và làm lại" }),
      h("button", { class: "btn", type: "button", onclick: home, text: "Danh sách bài" }),
    ]),
  );
}

home();
