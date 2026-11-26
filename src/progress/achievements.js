// Achievements — sticky milestone badges shown in the Trophy Room. Once earned,
// always kept (even if stars are later spent). All local, celebratory, no chores.
import { SKILL_ORDER } from "../skills/index.js";

export const ACHIEVEMENTS = [
  { id: "first_mission", name: "Chuyến xe đầu tiên", icon: "🚗", desc: "Hoàn thành chặng đua đầu tiên",
    check: (s) => s.stats.runs >= 1 },
  { id: "ten_missions", name: "Tay lái du lịch", icon: "🛣️", desc: "Hoàn thành 10 chặng đua",
    check: (s) => s.stats.runs >= 10 },
  { id: "sharp", name: "Thiện xạ", icon: "🎯", desc: "Đạt 3 sao trong một chặng",
    check: (s) => s.stats.threeStars >= 1 },
  { id: "streak_3", name: "Đang hăng say", icon: "🔥", desc: "Chơi 3 ngày liên tiếp",
    check: (s) => s.streak.count >= 3 },
  { id: "streak_7", name: "Chiến binh cả tuần", icon: "📅", desc: "Chơi 7 ngày liên tiếp",
    check: (s) => s.streak.count >= 7 },
  { id: "climber", name: "Lên cấp", icon: "⬆️", desc: "Đạt cấp 2 ở một kỹ năng bất kỳ",
    check: (s) => SKILL_ORDER.some((id) => s.skills[id].level >= 2) },
  { id: "trailblazer", name: "Người mở đường", icon: "🧭", desc: "Đạt cấp 6 ở một kỹ năng bất kỳ",
    check: (s) => SKILL_ORDER.some((id) => s.skills[id].level >= 6) },
  { id: "master_one", name: "Bậc thầy kỹ năng", icon: "🏅", desc: "Thành thạo một kỹ năng",
    check: (s) => SKILL_ORDER.some((id) => s.skills[id].mastered) },
  { id: "master_all", name: "Đại kiện tướng", icon: "👑", desc: "Thành thạo tất cả kỹ năng",
    check: (s) => SKILL_ORDER.every((id) => s.skills[id].mastered) },
  { id: "market_master", name: "Vua đi chợ", icon: "🛒", desc: "Thành thạo Nhóm bằng nhau",
    check: (s) => s.skills.groups && s.skills.groups.mastered },
  { id: "shape_scout", name: "Thám tử hình học", icon: "🔺", desc: "Hoàn thành một chặng Bóng hình",
    check: (s) => (s.stats.playedSkills || []).includes("shapes") },
  { id: "fair_friend", name: "Bạn chia đều", icon: "🍰", desc: "Hoàn thành một chặng Chia đều",
    check: (s) => (s.stats.playedSkills || []).includes("fractions") },
  { id: "daily_hero", name: "Anh hùng mỗi ngày", icon: "🌟", desc: "Hoàn thành thử thách hôm nay",
    check: (s) => s.daily.claimedKey != null },
  { id: "quester", name: "Vô địch nhiệm vụ", icon: "📜", desc: "Hoàn thành 3 nhiệm vụ",
    check: (s) => s.stats.questsDone >= 3 },
  { id: "collector", name: "Nhà sưu tập", icon: "🎁", desc: "Mở khóa 3 nhân vật",
    check: (s) => (s.unlocks.characters || []).length >= 3 },
  { id: "saver", name: "Hũ sao đầy", icon: "✨", desc: "Kiếm tổng cộng 40 sao",
    check: (s) => s.stats.starsEarned >= 40 },
];

// Unlock any newly-earned achievements; returns the freshly unlocked ones.
export function checkAchievements(state) {
  const have = new Set(state.achievements.unlocked);
  const fresh = [];
  for (const a of ACHIEVEMENTS) {
    if (!have.has(a.id) && a.check(state)) {
      state.achievements.unlocked.push(a.id);
      fresh.push(a);
    }
  }
  return fresh;
}
