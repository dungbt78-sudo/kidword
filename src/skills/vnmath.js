// Toán lớp 3–5 theo Chương trình GDPT 2018 (Việt Nam). Six roads, each a
// self-contained generator in the same shape as the original skills.
import { randInt, pick, clamp } from "../util.js";
import { fmt, round2, numOptions, labelOptions, textChallenge, gcd } from "./vnutil.js";

const GROUP = "Toán lớp 3–5";

// Common distractors for a numeric answer.
function near(ans, step = 1) {
  return [ans + step, ans - step, ans + 2 * step, ans - 2 * step, ans + 10 * step, ans - 10 * step];
}

// ---------------------------------------------------------------------------
// 1. Bảng nhân, bảng chia (Lớp 3)
export const table = {
  meta: {
    id: "table", name: "Bảng nhân chia", short: "Bảng nhân", icon: "✖", color: "#0ea5e9",
    maxLevel: 5, group: GROUP, curriculum: "Bảng nhân, bảng chia 2–9 · Lớp 3",
    blurb: "Thuộc bảng nhân và bảng chia từ 2 đến 9.",
  },
  generate(level, rng) {
    const L = clamp(level, 1, 5);
    const tbl = L === 1 ? randInt(rng, 2, 5) : L === 2 ? randInt(rng, 6, 7) : randInt(rng, 6, 9);
    const b = randInt(rng, 2, 10);
    const p = tbl * b;
    if (L <= 3 || (L === 5 && rng() < 0.3)) {
      const { options, correctIndex } = numOptions(rng, p, [p + tbl, p - tbl, p + 1, p - 1, (tbl + 1) * b]);
      return textChallenge("table", level, {
        text: `${tbl} × ${b} = ?`, say: `${tbl} nhân ${b} bằng mấy?`, options, correctIndex,
        hint: `Lấy ${tbl} × ${b - 1} = ${tbl * (b - 1)} rồi cộng thêm ${tbl}.`,
        explain: `${tbl} × ${b} = ${p}. Vì ${tbl} × ${b - 1} = ${tbl * (b - 1)}, thêm ${tbl} nữa là ${p}.`,
      });
    }
    if (L === 4 || rng() < 0.5) {
      const { options, correctIndex } = numOptions(rng, b, [b + 1, b - 1, tbl, b + 2]);
      return textChallenge("table", level, {
        text: `${p} : ${tbl} = ?`, say: `${p} chia ${tbl} bằng mấy?`, options, correctIndex,
        hint: `Tìm số nào nhân với ${tbl} được ${p}.`,
        explain: `${p} : ${tbl} = ${b}, vì ${tbl} × ${b} = ${p}.`,
      });
    }
    const { options, correctIndex } = numOptions(rng, b, [b + 1, b - 1, b + 2, tbl]);
    return textChallenge("table", level, {
      text: `? × ${tbl} = ${p}`, say: `Số nào nhân ${tbl} bằng ${p}?`, options, correctIndex,
      hint: `Lấy ${p} chia cho ${tbl}.`,
      explain: `Số cần tìm là ${p} : ${tbl} = ${b}.`,
    });
  },
};

// ---------------------------------------------------------------------------
// 2. Cộng trừ số lớn (Lớp 3–4)
export const bignum = {
  meta: {
    id: "bignum", name: "Cộng trừ số lớn", short: "Số lớn", icon: "∑", color: "#14b8a6",
    maxLevel: 5, group: GROUP, curriculum: "Các số đến 100.000, cộng trừ có nhớ · Lớp 3–4",
    blurb: "Cộng, trừ, so sánh các số có ba, bốn, năm chữ số.",
  },
  generate(level, rng) {
    const L = clamp(level, 1, 5);
    if (L === 5 && rng() < 0.5) {
      // Số liền trước / liền sau, tròn nghìn
      const n = randInt(rng, 1, 99) * 1000 + (rng() < 0.5 ? 0 : 999);
      const after = rng() < 0.5;
      const ans = after ? n + 1 : n - 1;
      const { options, correctIndex } = numOptions(rng, ans, [after ? n - 1 : n + 1, ans + 10, ans - 10, ans + 100]);
      return textChallenge("bignum", level, {
        text: `Số liền ${after ? "sau" : "trước"} ${fmt(n)}`, say: `Số liền ${after ? "sau" : "trước"} của ${fmt(n)} là số nào?`,
        options, correctIndex,
        hint: after ? "Số liền sau thì thêm 1." : "Số liền trước thì bớt 1.",
        explain: `Số liền ${after ? "sau" : "trước"} của ${fmt(n)} là ${fmt(ans)}.`,
      });
    }
    const ranges = [[100, 499], [100, 899], [200, 999], [1000, 9999], [10000, 59999]];
    const [lo, hi] = ranges[L - 1];
    const sub = L >= 3 ? rng() < 0.5 : L === 2 ? rng() < 0.3 : false;
    let a = randInt(rng, lo, hi);
    let b = randInt(rng, Math.floor(lo / 2), hi - (sub ? 0 : Math.floor(hi / 3)));
    if (L === 1 && !sub) {
      // không nhớ: mỗi hàng cộng lại không quá 9
      const digits = (x) => String(x).split("").map(Number);
      b = Number(digits(a).map((d) => randInt(rng, 0, 9 - d)).join("")) || 1;
    }
    if (sub && b > a) [a, b] = [b, a];
    const ans = sub ? a - b : a + b;
    const step = L >= 4 ? 1000 : 100;
    const { options, correctIndex } = numOptions(rng, ans, [ans + 10, ans - 10, ans + step, ans - step, ans + 1]);
    const op = sub ? "−" : "+";
    return textChallenge("bignum", level, {
      text: `${fmt(a)} ${op} ${fmt(b)}`, banner: `${fmt(a)} ${op} ${fmt(b)} = ?`,
      say: `${fmt(a)} ${sub ? "trừ" : "cộng"} ${fmt(b)} bằng bao nhiêu?`, options, correctIndex,
      hint: "Đặt tính thẳng hàng, tính từ hàng đơn vị sang trái. Nhớ cộng phần nhớ nhé.",
      explain: `${fmt(a)} ${op} ${fmt(b)} = ${fmt(ans)}. Tính lần lượt từ phải sang trái: đơn vị, chục, trăm…`,
      pace: L >= 4 ? 0.7 : 0.8,
    });
  },
};

// ---------------------------------------------------------------------------
// 3. Nhân chia số lớn (Lớp 3–4)
export const multi = {
  meta: {
    id: "multi", name: "Nhân chia số lớn", short: "Nhân chia", icon: "✕", color: "#6366f1",
    maxLevel: 5, group: GROUP, curriculum: "Nhân, chia với số có một, hai chữ số · Lớp 3–4",
    blurb: "Nhân chia số có nhiều chữ số, nhân chia với 10, 100, 1000.",
  },
  generate(level, rng) {
    const L = clamp(level, 1, 5);
    let a, b, ans, text, say, hint, explain;
    if (L === 1) {
      a = randInt(rng, 12, 49); b = randInt(rng, 2, 6); ans = a * b;
      text = `${a} × ${b}`; say = `${a} nhân ${b} bằng mấy?`;
      const t = Math.floor(a / 10) * 10, u = a % 10;
      hint = `Tách ${a} = ${t} + ${u}, nhân từng phần với ${b}.`;
      explain = `${t} × ${b} = ${t * b}, ${u} × ${b} = ${u * b}. Cộng lại: ${ans}.`;
    } else if (L === 2) {
      a = randInt(rng, 102, 399); b = randInt(rng, 2, 4); ans = a * b;
      text = `${a} × ${b}`; say = `${a} nhân ${b} bằng mấy?`;
      hint = "Nhân từ hàng đơn vị, nhớ sang hàng chục, rồi hàng trăm.";
      explain = `${a} × ${b} = ${fmt(ans)}.`;
    } else if (L === 3) {
      b = randInt(rng, 2, 9); ans = randInt(rng, 11, 120); a = ans * b;
      text = `${fmt(a)} : ${b}`; say = `${fmt(a)} chia ${b} bằng mấy?`;
      hint = `Thử lại: số nào nhân ${b} bằng ${fmt(a)}?`;
      explain = `${fmt(a)} : ${b} = ${ans}, vì ${ans} × ${b} = ${fmt(a)}.`;
    } else if (L === 4) {
      const k = pick(rng, [10, 100, 1000]);
      if (rng() < 0.5) {
        a = randInt(rng, 3, 95); ans = a * k; text = `${a} × ${fmt(k)}`; say = `${a} nhân ${fmt(k)} bằng mấy?`;
        hint = `Nhân với ${fmt(k)} thì viết thêm ${String(k).length - 1} chữ số 0.`;
      } else {
        ans = randInt(rng, 3, 95); a = ans * k; text = `${fmt(a)} : ${fmt(k)}`; say = `${fmt(a)} chia ${fmt(k)} bằng mấy?`;
        hint = `Chia cho ${fmt(k)} thì bỏ bớt ${String(k).length - 1} chữ số 0.`;
      }
      explain = `${text} = ${fmt(ans)}.`;
    } else {
      a = randInt(rng, 11, 29); b = randInt(rng, 11, 19); ans = a * b;
      text = `${a} × ${b}`; say = `${a} nhân ${b} bằng mấy?`;
      hint = `Tính ${a} × ${b % 10} và ${a} × 10 rồi cộng lại.`;
      explain = `${a} × 10 = ${a * 10}, ${a} × ${b % 10} = ${a * (b % 10)}. Cộng lại: ${ans}.`;
    }
    const { options, correctIndex } = numOptions(rng, ans, near(ans, ans >= 1000 ? 10 : 1).concat([ans + (b || 1)]));
    return textChallenge("multi", level, {
      text, banner: `${text} = ?`, say, options, correctIndex, hint, explain, pace: 0.75,
    });
  },
};

// ---------------------------------------------------------------------------
// 4. Đo lường và hình học (Lớp 3–5)
export const measure = {
  meta: {
    id: "measure", name: "Đo lường & Hình", short: "Đo lường", icon: "📏", color: "#84cc16",
    maxLevel: 5, group: GROUP, curriculum: "Đơn vị đo, chu vi, diện tích, thể tích · Lớp 3–5",
    blurb: "Đổi đơn vị đo, tính chu vi, diện tích và thể tích.",
  },
  generate(level, rng) {
    const L = clamp(level, 1, 5);
    const ask = (text, say, ans, distract, hint, explain) => {
      const { options, correctIndex } = numOptions(rng, ans, distract);
      return textChallenge("measure", level, { text, say, options, correctIndex, hint, explain, pace: 0.75 });
    };
    if (L === 1 || (L === 4 && rng() < 0.5)) {
      const units = L === 1
        ? [["m", "cm", 100], ["dm", "cm", 10], ["kg", "g", 1000], ["giờ", "phút", 60], ["m", "dm", 10]]
        : [["km", "m", 1000], ["tấn", "kg", 1000], ["m²", "dm²", 100], ["phút", "giây", 60], ["tạ", "kg", 100]];
      const [big, small, k] = pick(rng, units);
      const n = randInt(rng, 2, 9);
      return ask(`${n} ${big} = ? ${small}`, `${n} ${big} bằng bao nhiêu ${small}?`, n * k,
        [n * k * 10, n * k / 10, n + k, (n + 1) * k],
        `1 ${big} = ${fmt(k)} ${small}.`, `1 ${big} = ${fmt(k)} ${small}, nên ${n} ${big} = ${fmt(n * k)} ${small}.`);
    }
    if (L === 2) {
      const sq = rng() < 0.4;
      const a = randInt(rng, 3, 15), b = sq ? a : randInt(rng, 2, a - 1 || 2);
      const P = sq ? a * 4 : (a + b) * 2;
      return sq
        ? ask(`Chu vi hình vuông cạnh ${a} cm`, `Hình vuông cạnh ${a} xăng-ti-mét có chu vi bao nhiêu?`, P, [a * a, a * 2, P + 4],
            "Chu vi hình vuông = cạnh × 4.", `Chu vi = ${a} × 4 = ${P} cm.`)
        : ask(`Chu vi HCN ${a} cm × ${b} cm`, `Hình chữ nhật dài ${a}, rộng ${b} xăng-ti-mét có chu vi bao nhiêu?`, P, [a * b, a + b, P + 2],
            "Chu vi hình chữ nhật = (dài + rộng) × 2.", `Chu vi = (${a} + ${b}) × 2 = ${P} cm.`);
    }
    if (L === 3 || L === 4) {
      const sq = rng() < 0.4;
      const a = randInt(rng, 3, 12), b = sq ? a : randInt(rng, 2, 9);
      const S = a * b;
      return sq
        ? ask(`Diện tích hình vuông cạnh ${a} cm`, `Hình vuông cạnh ${a} xăng-ti-mét có diện tích bao nhiêu?`, S, [a * 4, S + a, S - a],
            "Diện tích hình vuông = cạnh × cạnh.", `Diện tích = ${a} × ${a} = ${S} cm².`)
        : ask(`Diện tích HCN ${a} cm × ${b} cm`, `Hình chữ nhật dài ${a}, rộng ${b} xăng-ti-mét có diện tích bao nhiêu?`, S, [(a + b) * 2, S + b, S - a],
            "Diện tích hình chữ nhật = dài × rộng.", `Diện tích = ${a} × ${b} = ${S} cm².`);
    }
    // L5 — lớp 5: tam giác, hình hộp chữ nhật
    if (rng() < 0.5) {
      const d = randInt(rng, 2, 12) * 2, h = randInt(rng, 3, 10), S = (d * h) / 2;
      return ask(`Diện tích tam giác đáy ${d}, cao ${h}`, `Tam giác có đáy ${d}, chiều cao ${h}. Diện tích bằng bao nhiêu?`, S, [d * h, S + h, d + h],
        "Diện tích tam giác = đáy × cao : 2.", `Diện tích = ${d} × ${h} : 2 = ${S}.`);
    }
    const a = randInt(rng, 2, 8), b = randInt(rng, 2, 6), c = randInt(rng, 2, 5), V = a * b * c;
    return ask(`Thể tích hộp ${a} × ${b} × ${c}`, `Hình hộp chữ nhật dài ${a}, rộng ${b}, cao ${c}. Thể tích bằng bao nhiêu?`, V, [a * b + c, V + a * b, (a + b) * c],
      "Thể tích hình hộp chữ nhật = dài × rộng × cao.", `Thể tích = ${a} × ${b} × ${c} = ${V}.`);
  },
};

// ---------------------------------------------------------------------------
// 5. Phân số (Lớp 4)
export const frac2 = {
  meta: {
    id: "frac2", name: "Phân số", short: "Phân số", icon: "⅗", color: "#f43f5e",
    maxLevel: 5, group: GROUP, curriculum: "So sánh, rút gọn, cộng trừ phân số · Lớp 4",
    blurb: "So sánh, rút gọn, cộng trừ phân số và tìm phân số của một số.",
  },
  generate(level, rng) {
    const L = clamp(level, 1, 5);
    const f = (n, d) => `${n}/${d}`;
    if (L === 1) {
      const d = randInt(rng, 5, 12);
      const nums = new Set();
      while (nums.size < 3) nums.add(randInt(rng, 1, d - 1));
      const arr = [...nums];
      const big = rng() < 0.5;
      const target = big ? Math.max(...arr) : Math.min(...arr);
      const { options, correctIndex } = labelOptions(rng, f(target, d), arr.filter((n) => n !== target).map((n) => f(n, d)));
      return textChallenge("frac2", level, {
        text: big ? "Phân số lớn nhất?" : "Phân số bé nhất?", say: big ? "Phân số nào lớn nhất?" : "Phân số nào bé nhất?",
        options, correctIndex,
        hint: "Cùng mẫu số thì so sánh tử số.",
        explain: `Các phân số cùng mẫu ${d}, tử số ${big ? "lớn" : "bé"} nhất là ${target}, nên ${f(target, d)} ${big ? "lớn" : "bé"} nhất.`,
      });
    }
    if (L === 2 || L === 3) {
      const d = randInt(rng, 5, 13);
      const add = L === 2;
      let a = randInt(rng, 1, d - 2), b = randInt(rng, 1, d - 1 - a);
      if (!add && b > a) [a, b] = [b, a];
      if (!add && a === b) a += 1;
      const n = add ? a + b : a - b;
      const { options, correctIndex } = labelOptions(rng, f(n, d), [f(n, d * 2), f(n + 1, d), f(Math.max(1, n - 1), d), f(add ? a * b : a + b, d)]);
      return textChallenge("frac2", level, {
        text: `${f(a, d)} ${add ? "+" : "−"} ${f(b, d)}`, banner: `${f(a, d)} ${add ? "+" : "−"} ${f(b, d)} = ?`,
        say: `${a} phần ${d} ${add ? "cộng" : "trừ"} ${b} phần ${d} bằng bao nhiêu?`, options, correctIndex,
        hint: `Cùng mẫu số: ${add ? "cộng" : "trừ"} tử số, giữ nguyên mẫu số.`,
        explain: `${f(a, d)} ${add ? "+" : "−"} ${f(b, d)} = ${f(n, d)}. Mẫu số giữ nguyên là ${d}.`,
      });
    }
    if (L === 4) {
      const n = randInt(rng, 1, 5), d = randInt(rng, n + 1, 9);
      const g = gcd(n, d);
      const rn = n / g, rd = d / g;
      const k = randInt(rng, 2, 4);
      const { options, correctIndex } = labelOptions(rng, f(rn, rd), [f(rn + 1, rd), f(rn, rd + 1), f(n * k, d * k + 1), f(rd, rn)].filter((x) => x !== f(n * k, d * k)));
      return textChallenge("frac2", level, {
        text: `Rút gọn ${f(n * k, d * k)}`, say: `Rút gọn phân số ${n * k} phần ${d * k}.`, options, correctIndex,
        hint: "Chia cả tử số và mẫu số cho cùng một số.",
        explain: `Chia cả tử và mẫu cho ${k * g}: ${f(n * k, d * k)} = ${f(rn, rd)}.`,
      });
    }
    const d = pick(rng, [2, 3, 4, 5]), n = randInt(rng, 1, d - 1), m = randInt(rng, 2, 9) * d;
    const ans = (m / d) * n;
    const { options, correctIndex } = numOptions(rng, ans, [m / d, ans + 1, ans + n, m - ans]);
    return textChallenge("frac2", level, {
      text: `${f(n, d)} của ${m}`, banner: `${f(n, d)} của ${m} là bao nhiêu?`,
      say: `${n} phần ${d} của ${m} là bao nhiêu?`, options, correctIndex,
      hint: `Lấy ${m} chia ${d}, rồi nhân ${n}.`,
      explain: `${m} : ${d} = ${m / d}, rồi ${m / d} × ${n} = ${ans}.`,
    });
  },
};

// ---------------------------------------------------------------------------
// 6. Số thập phân, tỉ số phần trăm, chuyển động (Lớp 5)
export const decimal = {
  meta: {
    id: "decimal", name: "Số thập phân & %", short: "Thập phân", icon: "%", color: "#a855f7",
    maxLevel: 5, group: GROUP, curriculum: "Số thập phân, tỉ số phần trăm, chuyển động đều · Lớp 5",
    blurb: "So sánh, cộng trừ số thập phân, phần trăm và bài toán chuyển động.",
  },
  generate(level, rng) {
    const L = clamp(level, 1, 5);
    if (L === 1) {
      const base = randInt(rng, 1, 9);
      const set = new Set();
      while (set.size < 3) set.add(round2(base + (rng() < 0.5 ? randInt(rng, 1, 9) / 10 : randInt(rng, 1, 99) / 100)));
      const arr = [...set];
      const big = rng() < 0.5;
      const t = big ? Math.max(...arr) : Math.min(...arr);
      const { options, correctIndex } = labelOptions(rng, fmt(t), arr.filter((x) => x !== t).map(fmt));
      return textChallenge("decimal", level, {
        text: big ? "Số lớn nhất?" : "Số bé nhất?", say: big ? "Số thập phân nào lớn nhất?" : "Số thập phân nào bé nhất?",
        options, correctIndex,
        hint: "So sánh phần nguyên trước, rồi so từng chữ số sau dấu phẩy: hàng phần mười, phần trăm.",
        explain: `${fmt(t)} là số ${big ? "lớn" : "bé"} nhất.`,
      });
    }
    if (L === 2 || L === 3) {
      const a = round2(randInt(rng, 11, 99) / 10 + (L === 3 ? randInt(rng, 0, 9) / 100 : 0));
      const b = round2(randInt(rng, 11, 99) / 10);
      const sub = rng() < 0.5;
      const [x, y] = sub && b > a ? [b, a] : [a, b];
      if (L === 3 && rng() < 0.4) {
        const k = pick(rng, [10, 100]);
        const ans = round2(x * k);
        const { options, correctIndex } = numOptions(rng, ans, [round2(x * k / 10), round2(x * k * 10), round2(ans + 1)]);
        return textChallenge("decimal", level, {
          text: `${fmt(x)} × ${k}`, banner: `${fmt(x)} × ${k} = ?`, say: `${fmt(x)} nhân ${k} bằng bao nhiêu?`, options, correctIndex,
          hint: `Nhân với ${k}: dời dấu phẩy sang phải ${String(k).length - 1} chữ số.`,
          explain: `${fmt(x)} × ${k} = ${fmt(ans)}.`,
        });
      }
      const ans = round2(sub ? x - y : x + y);
      const { options, correctIndex } = numOptions(rng, ans, [round2(ans + 1), round2(ans - 1), round2(ans + 0.1), round2(ans - 0.1)]);
      return textChallenge("decimal", level, {
        text: `${fmt(x)} ${sub ? "−" : "+"} ${fmt(y)}`, banner: `${fmt(x)} ${sub ? "−" : "+"} ${fmt(y)} = ?`,
        say: `${fmt(x)} ${sub ? "trừ" : "cộng"} ${fmt(y)} bằng bao nhiêu?`, options, correctIndex,
        hint: "Đặt các dấu phẩy thẳng cột rồi tính như số tự nhiên.",
        explain: `${fmt(x)} ${sub ? "−" : "+"} ${fmt(y)} = ${fmt(ans)}.`,
      });
    }
    if (L === 4) {
      const p = pick(rng, [10, 20, 25, 50, 75]);
      const n = randInt(rng, 1, 12) * (p === 25 || p === 75 ? 4 : p === 50 ? 2 : 10);
      const ans = (n * p) / 100;
      const { options, correctIndex } = numOptions(rng, ans, [ans * 2, n - ans, ans + 5, ans / 2]);
      return textChallenge("decimal", level, {
        text: `${p}% của ${n}`, banner: `${p}% của ${n} là bao nhiêu?`, say: `${p} phần trăm của ${n} là bao nhiêu?`,
        options, correctIndex,
        hint: `Lấy ${n} chia 100 rồi nhân ${p}.`,
        explain: `${n} : 100 × ${p} = ${fmt(ans)}.`,
      });
    }
    const v = randInt(rng, 3, 12) * 5, t = randInt(rng, 2, 4), s = v * t;
    const kind = pick(rng, ["s", "v", "t"]);
    if (kind === "s") {
      const { options, correctIndex } = numOptions(rng, s, [v + t, s + v, s - v]);
      return textChallenge("decimal", level, {
        text: `${v} km/giờ, đi ${t} giờ: ? km`, say: `Xe đi với vận tốc ${v} ki-lô-mét một giờ trong ${t} giờ. Quãng đường dài bao nhiêu ki-lô-mét?`,
        options, correctIndex, hint: "Quãng đường = vận tốc × thời gian.", explain: `s = ${v} × ${t} = ${s} km.`,
      });
    }
    if (kind === "v") {
      const { options, correctIndex } = numOptions(rng, v, [s - t, v + 5, v - 5, s * t]);
      return textChallenge("decimal", level, {
        text: `${s} km trong ${t} giờ: ? km/giờ`, say: `Xe đi ${s} ki-lô-mét trong ${t} giờ. Vận tốc là bao nhiêu?`,
        options, correctIndex, hint: "Vận tốc = quãng đường : thời gian.", explain: `v = ${s} : ${t} = ${v} km/giờ.`,
      });
    }
    const { options, correctIndex } = numOptions(rng, t, [t + 1, t + 2, Math.max(1, t - 1) === t ? t + 3 : t - 1]);
    return textChallenge("decimal", level, {
      text: `${s} km, ${v} km/giờ: ? giờ`, say: `Quãng đường ${s} ki-lô-mét, vận tốc ${v} ki-lô-mét một giờ. Đi hết mấy giờ?`,
      options, correctIndex, hint: "Thời gian = quãng đường : vận tốc.", explain: `t = ${s} : ${v} = ${t} giờ.`,
    });
  },
};
