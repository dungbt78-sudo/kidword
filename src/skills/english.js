// Tiếng Anh cơ bản (beginner). One road per topic. Each challenge carries
// `speech`: a list of [text, lang] parts the game reads aloud, so the child
// hears the English word pronounced by an English voice.
import { pick, shuffle, clamp, randInt } from "../util.js";
import { labelOptions, textChallenge } from "./vnutil.js";

const GROUP = "Tiếng Anh";

// [picture, English, Vietnamese]
const TOPICS = {
  en_animals: {
    name: "Con vật", icon: "🐾", color: "#f97316",
    words: [["🐱", "cat", "con mèo"], ["🐶", "dog", "con chó"], ["🐦", "bird", "con chim"], ["🐟", "fish", "con cá"],
      ["🐮", "cow", "con bò"], ["🐷", "pig", "con lợn"], ["🦆", "duck", "con vịt"], ["🐴", "horse", "con ngựa"],
      ["🐰", "rabbit", "con thỏ"], ["🦁", "lion", "con sư tử"], ["🐘", "elephant", "con voi"], ["🐵", "monkey", "con khỉ"]],
  },
  en_colors: {
    name: "Màu sắc", icon: "🎨", color: "#ec4899",
    words: [["🟥", "red", "màu đỏ"], ["🟦", "blue", "màu xanh dương"], ["🟩", "green", "màu xanh lá"], ["🟨", "yellow", "màu vàng"],
      ["🟧", "orange", "màu cam"], ["🟪", "purple", "màu tím"], ["⬛", "black", "màu đen"], ["⬜", "white", "màu trắng"], ["🟫", "brown", "màu nâu"]],
  },
  en_numbers: {
    name: "Số đếm", icon: "🔢", color: "#3b82f6",
    words: [["1", "one", "số một"], ["2", "two", "số hai"], ["3", "three", "số ba"], ["4", "four", "số bốn"], ["5", "five", "số năm"],
      ["6", "six", "số sáu"], ["7", "seven", "số bảy"], ["8", "eight", "số tám"], ["9", "nine", "số chín"], ["10", "ten", "số mười"],
      ["11", "eleven", "số mười một"], ["12", "twelve", "số mười hai"], ["20", "twenty", "số hai mươi"]],
  },
  en_food: {
    name: "Đồ ăn", icon: "🍎", color: "#ef4444",
    words: [["🍎", "apple", "quả táo"], ["🍌", "banana", "quả chuối"], ["🍊", "orange", "quả cam"], ["🍇", "grapes", "chùm nho"],
      ["🥛", "milk", "sữa"], ["🍞", "bread", "bánh mì"], ["🥚", "egg", "quả trứng"], ["🍰", "cake", "bánh ngọt"],
      ["🍚", "rice", "cơm"], ["🍉", "watermelon", "dưa hấu"], ["🥕", "carrot", "cà rốt"], ["🍦", "ice cream", "kem"]],
  },
  en_school: {
    name: "Đồ dùng học tập", icon: "🎒", color: "#10b981",
    words: [["📖", "book", "quyển sách"], ["✏️", "pencil", "bút chì"], ["🖊️", "pen", "bút mực"], ["🎒", "bag", "cặp sách"],
      ["📏", "ruler", "thước kẻ"], ["✂️", "scissors", "cái kéo"], ["🖍️", "crayon", "bút sáp"], ["🏫", "school", "trường học"],
      ["💻", "computer", "máy tính"], ["⏰", "clock", "đồng hồ"], ["🪑", "chair", "cái ghế"]],
  },
  en_body: {
    name: "Cơ thể", icon: "🖐️", color: "#eab308",
    words: [["👁️", "eye", "con mắt"], ["👂", "ear", "cái tai"], ["👃", "nose", "cái mũi"], ["👄", "mouth", "cái miệng"],
      ["✋", "hand", "bàn tay"], ["🦶", "foot", "bàn chân"], ["🦷", "tooth", "cái răng"], ["🦵", "leg", "cái chân"],
      ["💪", "arm", "cánh tay"], ["👅", "tongue", "cái lưỡi"]],
  },
  en_family: {
    name: "Gia đình", icon: "👪", color: "#8b5cf6",
    words: [["👨", "father", "bố"], ["👩", "mother", "mẹ"], ["👦", "brother", "anh, em trai"], ["👧", "sister", "chị, em gái"],
      ["👴", "grandfather", "ông"], ["👵", "grandmother", "bà"], ["👶", "baby", "em bé"]],
  },
};

export const EN_ORDER = Object.keys(TOPICS);
const VI = "vi-VN";
const EN = "en-US";

function others(words, w) {
  return words.filter((x) => x !== w);
}

function makeTopic(id) {
  const t = TOPICS[id];
  const meta = {
    id, name: t.name, short: t.name, icon: t.icon, color: t.color, maxLevel: 4, group: GROUP,
    curriculum: `Từ vựng chủ đề ${t.name.toLowerCase()} · Tiếng Anh cơ bản`,
    blurb: `${t.words.length} từ về ${t.name.toLowerCase()}: nghe, nhìn hình và chọn từ.`,
    english: true,
  };
  function generate(level, rng) {
    const L = clamp(level, 1, 4);
    const w = pick(rng, t.words);
    const [pic, en, vi] = w;
    const rest = shuffle(rng, others(t.words, w));
    const explain = `"${en}" nghĩa là ${vi} ${pic}`;
    const extra = { enWord: en, picture: pic };
    let mode = L === 1 ? "see" : L === 2 ? "listen" : L === 3 ? "pic2word" : pick(rng, ["vi2en", "spell", "pic2word"]);
    if (mode === "spell" && en.replace(/[^a-z]/g, "").length < 3) mode = "vi2en";

    if (mode === "see" || mode === "listen") {
      const { options, correctIndex } = labelOptions(rng, pic, rest.map((x) => x[0]));
      const banner = mode === "see" ? `Chọn hình: ${en}` : "Nghe và chọn hình";
      return textChallenge(id, level, {
        text: mode === "see" ? `🔊 ${en}` : "🔊 ?", banner, say: `${banner}. ${en}`,
        options, correctIndex, pace: 0.8, extra,
        speech: [[mode === "see" ? "Chọn hình" : "Nghe và chọn hình", VI], [en, EN]],
        hint: `Nghe lại nhé: "${en}". Từ này nghĩa là ${vi}.`, explain,
      });
    }
    if (mode === "pic2word") {
      const { options, correctIndex } = labelOptions(rng, en, rest.map((x) => x[1]));
      return textChallenge(id, level, {
        text: pic, banner: "Đây là gì trong tiếng Anh?", say: "Đây là gì trong tiếng Anh?",
        options, correctIndex, pace: 0.75, extra,
        speech: [["Đây là gì trong tiếng Anh?", VI]],
        hint: `Hình này là ${vi}.`, explain,
      });
    }
    if (mode === "vi2en") {
      const { options, correctIndex } = labelOptions(rng, en, rest.map((x) => x[1]));
      return textChallenge(id, level, {
        text: vi, banner: `"${vi}" tiếng Anh là gì?`, say: `${vi} trong tiếng Anh là gì?`,
        options, correctIndex, pace: 0.75, extra,
        speech: [[`${vi} trong tiếng Anh là gì?`, VI]],
        hint: `Nhìn hình nhé: ${pic}`, explain,
      });
    }
    // spell: one missing letter
    const idxs = [...en].map((c, i) => (/[a-z]/.test(c) ? i : -1)).filter((i) => i >= 0);
    const i = idxs[randInt(rng, 0, idxs.length - 1)];
    const letter = en[i];
    const masked = en.slice(0, i) + "_" + en.slice(i + 1);
    const pool = "abcdefghijklmnopqrstuvwxyz".split("").filter((c) => c !== letter);
    const { options, correctIndex } = labelOptions(rng, letter, shuffle(rng, pool).slice(0, 6));
    return textChallenge(id, level, {
      text: `${pic} ${masked}`, banner: "Chọn chữ còn thiếu", say: "Chọn chữ cái còn thiếu",
      options, correctIndex, pace: 0.75, extra,
      speech: [["Chọn chữ cái còn thiếu", VI], [en, EN]],
      hint: `Nghe lại nhé: "${en}".`, explain: `Từ đúng là "${en}", nghĩa là ${vi} ${pic}`,
    });
  }
  return { meta, generate };
}

export const ENGLISH = Object.fromEntries(EN_ORDER.map((id) => [id, makeTopic(id)]));
