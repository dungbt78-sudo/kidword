// Parent Zone — behind a simple grown-up gate. Local-only progress dashboard,
// the learning science behind each skill, accessibility & session settings.
import { el, showScreen } from "../ui/dom.js";
import { get, reset, save } from "../progress/save.js";
import { evaluateSkillUnlocks } from "../progress/unlocks.js";
import { SKILL_ORDER, skillMeta } from "../skills/index.js";
import { masteryProgress, accuracy } from "../progress/mastery.js";
import { setSetting, getSetting } from "../progress/settings.js";
import { sfx } from "../engine/audio.js";

// Which NCERT (India) primary-maths strand each skill maps onto. Shown to
// grown-ups so the play maps transparently to the school curriculum.
const NCERT = {
  counting: "Các số đến 20, đến 100 · Lớp 1",
  comparison: "So sánh số · Lớp 1–2",
  arithmetic: "Phép cộng, phép trừ · Lớp 1–2",
  patterning: "Quy luật, dãy số · Lớp 1–3",
  bonds: "Tách gộp số, cộng qua 10 · Lớp 1–2",
  groups: "Phép nhân, phép chia · Lớp 2–3",
  shapes: "Hình phẳng, hình khối · Lớp 1–3",
  fractions: "Chia đều: một phần hai, một phần tư · Lớp 2–3",
};

export function showParentZone(nav) {
  const a = 10 + Math.floor(Math.random() * 30);
  const b = 10 + Math.floor(Math.random() * 30);
  const input = el("input", { class: "gate-input", type: "tel", inputmode: "numeric", "aria-label": "Đáp án" });
  const err = el("p", { class: "muted small hidden", text: "Chưa đúng, thử lại nhé." });

  const gate = el("div", { class: "card" }, [
    el("h2", { text: "Dành cho bố mẹ" }),
    el("p", { text: `Giải phép tính để vào: ${a} + ${b} = ?` }),
    input,
    err,
    el("div", { class: "row" }, [
      el(
        "button",
        {
          class: "btn good",
          onclick: () => {
            if (parseInt(input.value, 10) === a + b) { sfx.click(); dashboard(nav); }
            else { err.classList.remove("hidden"); input.value = ""; }
          },
        },
        "Vào"
      ),
      el("button", { class: "btn secondary", onclick: () => { sfx.click(); nav.menu(); } }, "Quay lại"),
    ]),
  ]);
  showScreen(el("div", { class: "screen sheet" }, [gate]));
}

function dashboard(nav) {
  const st = get();
  const skillRows = SKILL_ORDER.map((id) => {
    const m = skillMeta(id);
    const sk = st.skills[id];
    const pct = Math.round(masteryProgress(sk, id) * 100);
    const acc = Math.round(accuracy(sk) * 100);
    return el("div", { style: "width:100%" }, [
      el("div", { class: "row", style: "justify-content:space-between;width:100%" }, [
        el("b", { text: m.name }),
        el("span", { class: "small muted", text: `Cấp ${sk.level}/${m.maxLevel} · đúng ${acc}%` }),
      ]),
      el("div", { class: "bar", style: "margin:4px 0 2px" }, [el("i", { style: `width:${pct}%` })]),
      el("p", { class: "small muted", text: m.blurb }),
    ]);
  });

  const toggle = (key, label) =>
    el("label", { class: "toggle" }, [
      label,
      el("input", {
        type: "checkbox",
        class: "sw",
        checked: !!getSetting(key),
        onchange: (e) => setSetting(key, e.target.checked),
      }),
    ]);

  const card = el("div", { class: "card sheet-scroll" }, [
    el("h2", { text: "Tiến độ học" }),
    el("div", { class: "row" }, [
      el("div", { class: "chip" }, [el("span", { text: "🏁" }), `${st.stats.runs} lượt chơi`]),
      el("div", { class: "chip" }, [el("span", { text: "✔" }), `${st.stats.correct} câu đúng`]),
      el("div", { class: "chip" }, [el("span", { text: "🔥" }), `${st.streak.count} ngày liên tiếp`]),
    ]),
    ...skillRows,

    el("h3", { text: "Trò chơi giúp con thế nào", style: "align-self:flex-start" }),
    el("ul", { class: "list small" }, [
      el("li", { html: "<b>Độ khó tự điều chỉnh</b> để bài luôn vừa sức con." }),
      el("li", { html: "<b>Ôn tập giãn cách</b>: kỹ năng cũ được ôn lại đúng lúc để con nhớ lâu." }),
      el("li", { html: "<b>Hiểu bài mới lên cấp</b>: tiến độ phản ánh mức hiểu, không phải số lần chơi." }),
      el("li", { html: "Các kỹ năng được chọn theo nghiên cứu: nhận biết số lượng, so sánh, tính nhẩm, quy luật, tách gộp số." }),
    ]),

    el("h3", { text: "Chương trình học", style: "align-self:flex-start" }),
    el("p", { class: "small muted", style: "align-self:flex-start", text: "Mỗi con đường tương ứng với một mạch kiến thức Toán tiểu học (Chương trình GDPT 2018):" }),
    el("ul", { class: "list small" },
      SKILL_ORDER.map((id) => el("li", { html: `<b>${skillMeta(id).name}</b> — ${NCERT[id] || skillMeta(id).curriculum}` }))
    ),

    el("h3", { text: "Lớp của con", style: "align-self:flex-start" }),
    gradeSelect(),
    el("h3", { text: "Cài đặt", style: "align-self:flex-start" }),
    toggle("sound", "Âm thanh"),
    toggle("music", "Nhạc nền"),
    toggle("voice", "Giọng đọc"),
    toggle("reduceMotion", "Giảm chuyển động"),
    toggle("highContrast", "Tương phản cao"),
    toggle("dyslexiaFont", "Chữ dễ đọc"),
    toggle("colorblind", "Hỗ trợ mù màu"),

    el("h3", { text: "Độ khó", style: "align-self:flex-start" }),
    speedSelect(),

    el("h3", { text: "Thời gian chơi", style: "align-self:flex-start" }),
    sessionSelect(),

    el("p", { class: "small muted", style: "margin-top:8px",
      text: "Quyền riêng tư: mọi dữ liệu chỉ lưu trên thiết bị này. Không tài khoản, không quảng cáo, không theo dõi." }),

    el("div", { class: "row" }, [
      el("button", { class: "btn secondary", onclick: () => { sfx.click(); nav.menu(); } }, "← Quay lại"),
      el(
        "button",
        {
          class: "btn ghost",
          style: "color:#ef4444",
          // Xác nhận ngay trên trang (không dùng window.confirm vì một số nơi
          // như khung xem của Claude chặn hộp thoại): bấm lần 2 trong 5 giây để xóa.
          onclick: (e) => {
            const btn = e.currentTarget;
            if (btn.dataset.armed) {
              reset();
              try { localStorage.removeItem("kidword-exam:v1"); } catch (err) {}
              nav.menu();
              return;
            }
            btn.dataset.armed = "1";
            btn.textContent = "Bấm lần nữa để xóa hẳn";
            btn.style.background = "#fee2e2";
            setTimeout(() => {
              if (!btn.isConnected) return;
              delete btn.dataset.armed;
              btn.textContent = "Xóa tiến độ";
              btn.style.background = "";
            }, 5000);
          },
        },
        "Xóa tiến độ"
      ),
    ]),
  ]);
  showScreen(el("div", { class: "screen sheet" }, [card]));
}

function sessionSelect() {
  const sel = el("select", { class: "gate-input", style: "width:auto;font-size:18px",
    onchange: (e) => setSetting("sessionMinutes", parseInt(e.target.value, 10)) });
  for (const v of [0, 10, 15, 20, 30]) {
    const o = el("option", { value: v, text: v === 0 ? "Không giới hạn" : `Nhắc sau ${v} phút` });
    if (getSetting("sessionMinutes") === v) o.selected = true;
    sel.appendChild(o);
  }
  return el("label", { class: "toggle" }, ["Nhắc nghỉ giải lao", sel]);
}

function speedSelect() {
  const current = getSetting("speedScale") || 1;
  const sel = el("select", { class: "gate-input", style: "width:auto;font-size:18px",
    onchange: (e) => setSetting("speedScale", parseFloat(e.target.value)) });
  for (const [v, label] of [[0.65, "Thong thả (chậm nhất)"], [0.8, "Vừa phải"], [1, "Bình thường"]]) {
    const o = el("option", { value: v, text: label });
    if (Math.abs(current - v) < 0.001) o.selected = true;
    sel.appendChild(o);
  }
  return el("label", { class: "toggle" }, ["Tốc độ xe", sel]);
}

// Lớp của con: mở sẵn các con đường phù hợp (lớp 3–5 mở toán lớp 3–5).
function gradeSelect() {
  const sel = el("select", { id: "grade-select", class: "gate-input", style: "width:auto;font-size:18px",
    onchange: (e) => {
      setSetting("grade", parseInt(e.target.value, 10));
      evaluateSkillUnlocks(get());
      save();
    } });
  for (const g of [1, 2, 3, 4, 5]) {
    const o = el("option", { value: g, text: `Lớp ${g}` });
    if ((getSetting("grade") || 1) === g) o.selected = true;
    sel.appendChild(o);
  }
  return el("label", { class: "toggle" }, ["Con đang học", sel]);
}
