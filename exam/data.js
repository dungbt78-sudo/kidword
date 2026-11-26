// Phòng thi tiếng Anh — nội dung tự soạn (không chép sách giáo khoa).
// Mỗi bài: một đoạn hội thoại + câu hỏi. Trong mọi câu hỏi, đáp án ĐÚNG luôn
// đứng đầu mảng `a`; trang sẽ tự xáo trộn khi hiển thị.
// Dạng câu hỏi: mc (trắc nghiệm), reply (chọn câu đáp lại), gap (điền từ), order (sắp xếp hội thoại).
// Nhân vật: sex "f" | "m" để chọn giọng đọc.

import { MORE } from "./more.js";

export const CAST = {
  Nam: "m", Mai: "f", Tom: "m", Linda: "f", "Miss Hoa": "f", Assistant: "f", Manager: "m",
  Ben: "m", Lucy: "f", Mum: "f", Dad: "m", Waiter: "m", Doctor: "m", Receptionist: "f",
  Officer: "m", "Mr Long": "m", Grandma: "f",
};

export const LEVELS = [
  { id: "l1", name: "Lớp 1–3", cefr: "Pre-A1", color: "#22c55e", note: "Chào hỏi, đồ vật, tuổi, sở thích đơn giản", showVi: true, transcript: true },
  { id: "l2", name: "Lớp 4–5", cefr: "A1", color: "#0ea5e9", note: "Hoạt động hằng ngày, mua sắm, sức khỏe", showVi: true, transcript: true },
  { id: "l3", name: "Lớp 6–7", cefr: "A2", color: "#f59e0b", note: "Kế hoạch, môi trường, kể chuyện đã qua", showVi: false, transcript: false },
  { id: "l4", name: "Lớp 8–10", cefr: "B1", color: "#a855f7", note: "Học trực tuyến, phỏng vấn, tranh luận", showVi: false, transcript: false },
];

const BASE = [
  // ---------------------------------------------------------------- Lớp 1–3
  {
    id: "l1-hello", level: "l1", title: "Hello!", vi: "Chào hỏi",
    lines: [
      ["Nam", "Hello. I'm Nam.", "Xin chào. Mình là Nam."],
      ["Mai", "Hi, Nam. I'm Mai.", "Chào Nam. Mình là Mai."],
      ["Nam", "How are you?", "Bạn khỏe không?"],
      ["Mai", "I'm fine, thank you. And you?", "Mình khỏe, cảm ơn. Còn bạn?"],
      ["Nam", "I'm fine, thanks.", "Mình khỏe, cảm ơn."],
      ["Mai", "Goodbye, Nam!", "Tạm biệt Nam!"],
    ],
    qs: [
      { t: "mc", q: "What is the girl's name?", vi: "Bạn gái tên là gì?", a: ["Mai", "Nam", "Linda"] },
      { t: "mc", q: "How is Mai?", vi: "Mai thế nào?", a: ["She is fine.", "She is sad.", "She is hungry."] },
      { t: "reply", q: "How are you?", vi: "Chọn câu trả lời đúng", a: ["I'm fine, thank you.", "I'm Nam.", "Goodbye."] },
      { t: "gap", q: "I ___ Nam.", vi: "Điền từ còn thiếu", a: ["am", "is", "are"] },
      { t: "order", n: 3, vi: "Sắp xếp lời thoại đúng thứ tự" },
    ],
  },
  {
    id: "l1-things", level: "l1", title: "What's this?", vi: "Đồ dùng học tập",
    lines: [
      ["Tom", "What's this?", "Đây là cái gì?"],
      ["Linda", "It's a pencil.", "Đó là bút chì."],
      ["Tom", "What colour is it?", "Nó màu gì?"],
      ["Linda", "It's yellow.", "Nó màu vàng."],
      ["Tom", "Is that your bag?", "Kia là cặp của bạn à?"],
      ["Linda", "Yes, it is.", "Đúng vậy."],
    ],
    qs: [
      { t: "mc", q: "What is it?", vi: "Đó là cái gì?", a: ["A pencil.", "A book.", "A ruler."] },
      { t: "mc", q: "What colour is the pencil?", vi: "Bút chì màu gì?", a: ["Yellow.", "Red.", "Blue."] },
      { t: "reply", q: "Is that your bag?", vi: "Chọn câu trả lời đúng", a: ["Yes, it is.", "It's yellow.", "I'm eight."] },
      { t: "gap", q: "What ___ is it? – It's yellow.", vi: "Điền từ còn thiếu", a: ["colour", "name", "old"] },
      { t: "order", n: 4, vi: "Sắp xếp lời thoại đúng thứ tự" },
    ],
  },
  {
    id: "l1-age", level: "l1", title: "How old are you?", vi: "Tuổi và sở thích",
    lines: [
      ["Mai", "What's your name?", "Bạn tên là gì?"],
      ["Tom", "My name's Tom.", "Mình tên là Tom."],
      ["Mai", "How old are you?", "Bạn bao nhiêu tuổi?"],
      ["Tom", "I'm eight years old.", "Mình tám tuổi."],
      ["Mai", "Do you like cats?", "Bạn có thích mèo không?"],
      ["Tom", "Yes, I do. I like cats.", "Có. Mình thích mèo."],
    ],
    qs: [
      { t: "mc", q: "How old is Tom?", vi: "Tom bao nhiêu tuổi?", a: ["Eight.", "Seven.", "Nine."] },
      { t: "mc", q: "What does Tom like?", vi: "Tom thích gì?", a: ["Cats.", "Dogs.", "Fish."] },
      { t: "reply", q: "What's your name?", vi: "Chọn câu trả lời đúng", a: ["My name's Tom.", "I'm eight.", "Yes, I do."] },
      { t: "gap", q: "I ___ cats.", vi: "Điền từ còn thiếu", a: ["like", "likes", "liking"] },
      { t: "order", n: 4, vi: "Sắp xếp lời thoại đúng thứ tự" },
    ],
  },
  // ---------------------------------------------------------------- Lớp 4–5
  {
    id: "l2-weekend", level: "l2", title: "At the weekend", vi: "Cuối tuần",
    lines: [
      ["Nam", "What do you do at the weekend, Linda?", "Cuối tuần bạn làm gì, Linda?"],
      ["Linda", "I usually go swimming on Saturday.", "Mình thường đi bơi vào thứ Bảy."],
      ["Nam", "Do you go swimming on Sunday too?", "Chủ nhật bạn cũng đi bơi à?"],
      ["Linda", "No, I don't. I visit my grandparents on Sunday.", "Không. Chủ nhật mình đi thăm ông bà."],
      ["Nam", "That's nice. I play football with my brother.", "Hay quá. Mình chơi bóng đá với anh trai."],
      ["Linda", "Cool!", "Tuyệt!"],
    ],
    qs: [
      { t: "mc", q: "When does Linda go swimming?", vi: "Linda đi bơi khi nào?", a: ["On Saturday.", "On Sunday.", "On Monday."] },
      { t: "mc", q: "What does Linda do on Sunday?", vi: "Chủ nhật Linda làm gì?", a: ["She visits her grandparents.", "She goes swimming.", "She plays football."] },
      { t: "mc", q: "Who does Nam play football with?", vi: "Nam chơi bóng với ai?", a: ["His brother.", "His sister.", "Linda."] },
      { t: "reply", q: "Do you go swimming on Sunday?", vi: "Chọn câu trả lời đúng", a: ["No, I don't.", "Yes, I am.", "I'm swimming."] },
      { t: "gap", q: "I usually ___ swimming on Saturday.", vi: "Điền từ còn thiếu", a: ["go", "goes", "going"] },
      { t: "order", n: 4, vi: "Sắp xếp lời thoại đúng thứ tự" },
    ],
  },
  {
    id: "l2-shop", level: "l2", title: "At the shop", vi: "Ở cửa hàng",
    lines: [
      ["Assistant", "Can I help you?", "Tôi có thể giúp gì cho bạn?"],
      ["Mai", "Yes, I'd like a T-shirt, please.", "Vâng, cháu muốn mua một chiếc áo phông."],
      ["Assistant", "What colour do you want?", "Cháu muốn màu gì?"],
      ["Mai", "Blue, please. How much is it?", "Màu xanh ạ. Nó giá bao nhiêu?"],
      ["Assistant", "It's eighty thousand dong.", "Tám mươi nghìn đồng."],
      ["Mai", "OK. I'll take it. Thank you.", "Vâng. Cháu lấy cái này. Cảm ơn ạ."],
    ],
    qs: [
      { t: "mc", q: "What does Mai want to buy?", vi: "Mai muốn mua gì?", a: ["A T-shirt.", "A hat.", "A pair of shoes."] },
      { t: "mc", q: "What colour does she want?", vi: "Bạn ấy muốn màu gì?", a: ["Blue.", "Red.", "Green."] },
      { t: "mc", q: "How much is it?", vi: "Nó giá bao nhiêu?", a: ["80,000 dong.", "18,000 dong.", "800,000 dong."] },
      { t: "reply", q: "Can I help you?", vi: "Chọn câu trả lời đúng", a: ["Yes, I'd like a T-shirt, please.", "It's blue.", "I'll take it."] },
      { t: "gap", q: "How ___ is it? – It's eighty thousand dong.", vi: "Điền từ còn thiếu", a: ["much", "many", "old"] },
      { t: "order", n: 4, vi: "Sắp xếp lời thoại đúng thứ tự" },
    ],
  },
  {
    id: "l2-matter", level: "l2", title: "What's the matter?", vi: "Sức khỏe",
    lines: [
      ["Miss Hoa", "What's the matter, Tom?", "Em sao thế, Tom?"],
      ["Tom", "I have a headache.", "Em bị đau đầu ạ."],
      ["Miss Hoa", "Oh dear. You should go to the school nurse.", "Ôi. Em nên đến phòng y tế."],
      ["Tom", "OK. Can I go now?", "Vâng. Em đi bây giờ được không ạ?"],
      ["Miss Hoa", "Yes, you can. I hope you feel better.", "Được. Cô mong em sớm khỏe."],
      ["Tom", "Thank you, Miss Hoa.", "Em cảm ơn cô Hoa."],
    ],
    qs: [
      { t: "mc", q: "What's the matter with Tom?", vi: "Tom bị làm sao?", a: ["He has a headache.", "He has a toothache.", "He has a stomachache."] },
      { t: "mc", q: "What should Tom do?", vi: "Tom nên làm gì?", a: ["Go to the school nurse.", "Go home.", "Play football."] },
      { t: "reply", q: "What's the matter?", vi: "Chọn câu trả lời đúng", a: ["I have a headache.", "I'm Tom.", "Yes, you can."] },
      { t: "gap", q: "You ___ go to the school nurse.", vi: "Điền từ còn thiếu", a: ["should", "are", "do"] },
      { t: "order", n: 4, vi: "Sắp xếp lời thoại đúng thứ tự" },
    ],
  },
  // ---------------------------------------------------------------- Lớp 6–7
  {
    id: "l3-trip", level: "l3", title: "A weekend trip", vi: "Rủ bạn đi chơi",
    lines: [
      ["Linda", "Are you doing anything this weekend?"],
      ["Nam", "Not really. Why?"],
      ["Linda", "My family is going to Ha Long Bay. Would you like to come with us?"],
      ["Nam", "I'd love to! How are you getting there?"],
      ["Linda", "By coach. It leaves at seven o'clock on Saturday morning."],
      ["Nam", "Great. I'll ask my parents tonight."],
    ],
    qs: [
      { t: "mc", q: "Where is Linda's family going?", a: ["Ha Long Bay.", "Da Lat.", "Hue."] },
      { t: "mc", q: "How are they getting there?", a: ["By coach.", "By train.", "By plane."] },
      { t: "mc", q: "When does the coach leave?", a: ["At 7 a.m. on Saturday.", "At 7 p.m. on Saturday.", "At 7 a.m. on Sunday."] },
      { t: "mc", q: "What will Nam do tonight?", a: ["Ask his parents.", "Pack his bag.", "Buy a ticket."] },
      { t: "reply", q: "Would you like to come with us?", a: ["I'd love to!", "Yes, I do.", "It's by coach."] },
      { t: "gap", q: "My family ___ going to Ha Long Bay.", a: ["is", "are", "am"] },
      { t: "order", n: 4 },
    ],
  },
  {
    id: "l3-green", level: "l3", title: "Going green", vi: "Bảo vệ môi trường",
    lines: [
      ["Miss Hoa", "What can we do to protect the environment?"],
      ["Mai", "We can reuse plastic bags."],
      ["Tom", "And we should turn off the lights when we leave a room."],
      ["Miss Hoa", "Good ideas. What about rubbish?"],
      ["Mai", "We should put it in the bin and recycle paper and bottles."],
      ["Miss Hoa", "Excellent!"],
    ],
    qs: [
      { t: "mc", q: "What can we reuse, according to Mai?", a: ["Plastic bags.", "Old clothes.", "Batteries."] },
      { t: "mc", q: "When should we turn off the lights?", a: ["When we leave a room.", "At night.", "In the morning."] },
      { t: "mc", q: "What should we recycle?", a: ["Paper and bottles.", "Food and water.", "Lights and bins."] },
      { t: "reply", q: "What about rubbish?", a: ["We should put it in the bin.", "We can turn off the lights.", "Yes, it is."] },
      { t: "gap", q: "We ___ turn off the lights when we leave a room.", a: ["should", "must to", "are"] },
      { t: "order", n: 4 },
    ],
  },
  {
    id: "l3-holiday", level: "l3", title: "My summer holiday", vi: "Kỳ nghỉ hè",
    lines: [
      ["Tom", "How was your summer holiday, Mai?"],
      ["Mai", "It was great! I went to Da Nang with my family."],
      ["Tom", "What did you do there?"],
      ["Mai", "We swam in the sea and visited the Marble Mountains."],
      ["Tom", "Did you try any local food?"],
      ["Mai", "Yes, I did. I ate mi Quang. It was delicious."],
    ],
    qs: [
      { t: "mc", q: "Where did Mai go?", a: ["Da Nang.", "Ha Noi.", "Can Tho."] },
      { t: "mc", q: "Who did she go with?", a: ["Her family.", "Her friends.", "Her class."] },
      { t: "mc", q: "What did they visit?", a: ["The Marble Mountains.", "A museum.", "A zoo."] },
      { t: "reply", q: "Did you try any local food?", a: ["Yes, I did.", "Yes, I do.", "I go there."] },
      { t: "gap", q: "We ___ in the sea.", a: ["swam", "swim", "swimming"] },
      { t: "order", n: 4 },
    ],
  },
  // ---------------------------------------------------------------- Lớp 8–10
  {
    id: "l4-online", level: "l4", title: "Learning online", vi: "Học trực tuyến",
    lines: [
      ["Nam", "Have you ever taken an online course?"],
      ["Linda", "Yes, I've taken two. They were really useful, but it was hard to stay focused."],
      ["Nam", "Really? Why was that?"],
      ["Linda", "Because nobody was checking on me. I kept looking at my phone instead of studying."],
      ["Nam", "I see. If I took one, I'd turn off my notifications first."],
      ["Linda", "That's a good idea. I wish I had done that."],
    ],
    qs: [
      { t: "mc", q: "How many online courses has Linda taken?", a: ["Two.", "One.", "None."] },
      { t: "mc", q: "What was difficult for Linda?", a: ["Staying focused.", "Paying for the course.", "Understanding the teacher."] },
      { t: "mc", q: "What would Nam do first?", a: ["Turn off his notifications.", "Buy a new phone.", "Study with a friend."] },
      { t: "mc", q: "\"I wish I had done that\" means Linda…", a: ["regrets not doing it.", "is going to do it.", "did it last year."] },
      { t: "reply", q: "Have you ever taken an online course?", a: ["Yes, I've taken two.", "Yes, I take.", "No, I didn't take."] },
      { t: "gap", q: "If I took one, I ___ turn off my notifications.", a: ["would", "will", "am"] },
      { t: "order", n: 5 },
    ],
  },
  {
    id: "l4-job", level: "l4", title: "A part-time job", vi: "Phỏng vấn việc làm thêm",
    lines: [
      ["Manager", "Thanks for coming in. Could you tell me a little about yourself?"],
      ["Mai", "Sure. I'm in grade 11, and I've been working as a volunteer at the library for a year."],
      ["Manager", "Why do you want to work at our café?"],
      ["Mai", "I enjoy meeting people, and I'd like to improve my communication skills."],
      ["Manager", "Are you available at weekends?"],
      ["Mai", "Yes, I'm free on Saturdays and on Sunday mornings."],
    ],
    qs: [
      { t: "mc", q: "Where has Mai been volunteering?", a: ["At the library.", "At a café.", "At a hospital."] },
      { t: "mc", q: "How long has she been volunteering?", a: ["For a year.", "For a month.", "Since grade 6."] },
      { t: "mc", q: "Why does she want the job?", a: ["To meet people and improve her communication skills.", "To earn money for a holiday.", "Because her friend works there."] },
      { t: "mc", q: "When is Mai NOT available?", a: ["On Sunday afternoons.", "On Saturdays.", "On Sunday mornings."] },
      { t: "reply", q: "Could you tell me a little about yourself?", a: ["Sure. I'm in grade 11.", "Yes, I could.", "I'm fine, thanks."] },
      { t: "gap", q: "I've been ___ as a volunteer for a year.", a: ["working", "worked", "work"] },
      { t: "order", n: 4 },
    ],
  },
  {
    id: "l4-debate", level: "l4", title: "Plastic: ban or tax?", vi: "Tranh luận về rác thải nhựa",
    lines: [
      ["Tom", "I think the government should ban single-use plastic completely."],
      ["Mai", "I agree up to a point, but many poor families rely on cheap plastic products."],
      ["Tom", "That's true. However, the damage to the oceans is enormous."],
      ["Mai", "Perhaps a better solution would be to tax plastic and use the money to make alternatives cheaper."],
      ["Tom", "That sounds fair. Both sides would benefit."],
      ["Mai", "Exactly. It's about finding a balance."],
    ],
    qs: [
      { t: "mc", q: "What does Tom want at first?", a: ["A complete ban on single-use plastic.", "A tax on plastic.", "More plastic products."] },
      { t: "mc", q: "Why is Mai worried about a ban?", a: ["Poor families rely on cheap plastic.", "Plastic is good for the ocean.", "Taxes are too high."] },
      { t: "mc", q: "\"I agree up to a point\" means…", a: ["I partly agree.", "I totally agree.", "I don't understand."] },
      { t: "mc", q: "What is Mai's solution?", a: ["Tax plastic and make alternatives cheaper.", "Ban all bottles.", "Clean the oceans by hand."] },
      { t: "reply", q: "I think the government should ban single-use plastic.", a: ["I agree up to a point, but…", "Yes, I should.", "It's about the ocean."] },
      { t: "gap", q: "Perhaps a better solution ___ be to tax plastic.", a: ["would", "will to", "is"] },
      { t: "order", n: 4 },
    ],
  },
];

// Đọc 40 bài bổ sung từ more.js (định dạng văn bản gọn).
function parseMore(src) {
  const out = [];
  let cur = null;
  for (const raw of src.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("# ")) {
      const [level, id, title, vi] = line.slice(2).split(/\s*\|\s*/).map((x) => x.trim());
      cur = { id, level, title, vi, lines: [], qs: [] };
      out.push(cur);
    } else if (line.startsWith("?")) {
      const sp = line.indexOf(" ");
      const t = line.slice(1, sp);
      const parts = line.slice(sp + 1).split(/\s*\|\s*/).map((x) => x.trim());
      if (t === "order") cur.qs.push({ t, n: parseInt(parts[0], 10), vi: parts[1] || undefined });
      else cur.qs.push({ t, q: parts[0], vi: parts[1] || undefined, a: parts[2].split(" ; ").map((x) => x.trim()) });
    } else {
      const c = line.indexOf(": ");
      const who = line.slice(0, c);
      const [en, vi] = line.slice(c + 2).split(/\s*\|\s*/).map((x) => x.trim());
      cur.lines.push(vi ? [who, en, vi] : [who, en]);
    }
  }
  return out;
}

const ORDER = LEVELS.map((l) => l.id);
export const TESTS = [...BASE, ...parseMore(MORE)]
  .map((t, i) => [t, i])
  .sort((x, y) => ORDER.indexOf(x[0].level) - ORDER.indexOf(y[0].level) || x[1] - y[1])
  .map((x) => x[0]);
