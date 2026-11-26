// Title menu + pause overlay.
import { el, showScreen } from "../ui/dom.js";
import { get } from "../progress/save.js";
import { isDailyDone } from "../progress/daily.js";
import { ensureQuests } from "../progress/quests.js";
import { nextSkill } from "../progress/scheduler.js";
import { skillMeta } from "../skills/index.js";
import { sfx, unlock as unlockAudio, startMusic } from "../engine/audio.js";

export function showMenu(nav) {
  const st = get();
  const streak = st.streak.count || 0;
  const dailyOpen = !isDailyDone(st);
  const questsLeft = ensureQuests(st).filter((q) => !q.done).length;
  const next = nextSkill(st);
  const nm = skillMeta(next);

  const card = el("div", { class: "card sheet-scroll" }, [
    el("h1", { class: "logo", text: "ĐUA XE\nTOÁN HỌC" }),
    el("p", { class: "tagline", text: "Phiêu lưu toán học cho bé 6–8 tuổi" }),
    el("div", { class: "spacer" }),
    el(
      "button",
      {
        class: "btn big good",
        style: "flex-direction:column;gap:2px;line-height:1.1",
        onclick: () => {
          unlockAudio();
          sfx.click();
          nav.play(next);
        },
      },
      [
        el("span", { text: "▶  Chơi" }),
        el("span", { style: "font-size:14px;font-weight:800;opacity:.9", text: `Tiếp theo: ${nm.icon} ${nm.name}` }),
      ]
    ),
    el("div", { class: "row" }, [
      el("button", { class: "btn secondary", onclick: () => { sfx.click(); nav.map(); } }, "🗺 Bản đồ"),
      el("button", { class: "btn secondary", onclick: () => { sfx.click(); nav.garage(); } }, "🚗 Ga-ra"),
    ]),
    el("div", { class: "row" }, [
      menuButton("🌟 Nhiệm vụ", dailyOpen || questsLeft ? "•" : "", () => { sfx.click(); nav.goals(); }),
      el("button", { class: "btn secondary", onclick: () => { sfx.click(); nav.trophies(); } }, "🏆 Cúp"),
    ]),
    el(
      "button",
      { class: "btn secondary", style: "align-self:stretch", onclick: () => { sfx.click(); window.location.href = "exam/"; } },
      "📝 Phòng thi tiếng Anh"
    ),
    el("div", { class: "row", style: "margin-top:4px" }, [
      el("div", { class: "chip" }, [el("span", { text: "🔥" }), `${streak} ngày liên tiếp`]),
      el("div", { class: "chip" }, [el("span", { text: "★" }), `${st.stars} sao`]),
    ]),
    el(
      "button",
      { class: "btn ghost", style: "margin-top:6px", onclick: () => { sfx.click(); nav.parent(); } },
      "👪 Bố mẹ"
    ),
    el(
      "button",
      { class: "btn ghost", onclick: () => { sfx.click(); nav.onboarding(); } },
      "❔ Cách chơi"
    ),
    el("p", { class: "muted small", text: "Không quảng cáo · Không cần đăng nhập · Dữ liệu chỉ lưu trên máy này" }),
  ]);

  showScreen(el("div", { class: "screen sheet" }, [card]));
  startMusic("menu_calm");
}

// A secondary button with an optional attention dot badge.
function menuButton(label, badge, onclick) {
  const btn = el("button", { class: "btn secondary", style: "position:relative", onclick }, label);
  if (badge) {
    btn.appendChild(
      el("span", {
        style:
          "position:absolute;top:-4px;right:-4px;width:16px;height:16px;border-radius:50%;background:#ef4444;border:2px solid #fff",
      })
    );
  }
  return btn;
}

export function showPause(runner) {
  const wrap = el("div", { id: "pause-screen", class: "screen sheet" }, [
    el("div", { class: "card" }, [
      el("h2", { text: "Tạm dừng" }),
      el("button", { class: "btn big good", onclick: () => runner.togglePause() }, "▶  Chơi tiếp"),
      el(
        "button",
        { class: "btn secondary", onclick: () => { runner.destroy(); runner.onQuit(); } },
        "Về màn hình chính"
      ),
    ]),
  ]);
  document.getElementById("overlays").appendChild(wrap);
}
