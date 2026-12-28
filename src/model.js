export const days = Array.from({ length: 365 }, (_, i) =>
  new Date(Date.UTC(2027, 0, i + 1)).toISOString().slice(0, 10),
);
export const week = (i) => Math.floor((i + 4) / 7),
  dow = (i) => (i + 4) % 7;
export const fields = {
  gpa: ["GPAX"],
  cert: ["จำนวนบทเรียนทั้งหมด", "บทที่จบแล้ว", "ผ่าน Mock exam", "สอบผ่าน"],
  lang: ["ชั่วโมงเป้าหมาย", "ชั่วโมงสะสม"],
  kg: ["น้ำหนักเริ่มต้น (กก.)", "น้ำหนักปัจจุบัน (กก.)", "เป้าลด (กก.)"],
  cash: ["ยอดออมเดือนนี้ (บาท)"],
  trip: ["จำนวนประเทศเป้าหมาย", "ประเทศที่ไปแล้ว (คั่นด้วย ,)"],
  count: ["จำนวนทั้งหมด", "จำนวนที่ทำได้"],
};
export const titles = [
  "🎓 GPA 4.00",
  "🔐 Security Cert",
  "🗣️ ภาษาใหม่ (ฝรั่งเศส, จีน)",
  "💪 ลดน้ำหนัก 20 กก.",
  "💰 ออมเดือนละ 25,000 บาท",
  "✈️ เที่ยว 2 ประเทศ",
  "⚛️ Quantum & Physics",
];
export function fresh() {
  let goals = titles.map((name, i) => ({
    name,
    id: String(i),
    type: ["gpa", "cert", "lang", "kg", "cash", "trip", "count"][i],
    color: "#FDE7A9 #BFE8D4 #DCCEF5 #F9C9D4 #FFD3B6 #BDE0F5 #C5CCF2".split(" ")[
      i
    ],
    weight: 1,
    history: {
      0: [[], [], [], ["", "", 20], {}, [2], []][i],
    },
  }));
  let tasks = [
    "อ่านทบทวน 1 ชม.",
    "เรียน 1 บท",
    "ท่องศัพท์ 10 คำ",
    "ออกกำลังกาย",
    "บันทึกรายรับรายจ่าย",
    "หยอดเงินกองทุนเที่ยว",
    "อ่านหรือดูบทเรียน 20 นาที",
  ].map((name, i) => ({
    name,
    id: String(i),
    goal: String(i),
    start: 0,
    mode: i === 5 ? "quota" : "daily",
    n: 2,
    days: [0],
  }));
  return { goals, tasks, log: {}, setup: false };
}
export function values(g, i) {
  return Object.entries(g.history)
    .filter(([d]) => +d <= i)
    .reduce((a, [, v]) => Object.assign(a, v), []);
}
const ratio = (a, b) => (b > 0 ? Math.min(1, Math.max(0, a / b || 0)) : 0);
export const monthlyTarget = 25000;
export function migrate(s) {
  for (const g of s.goals) {
    if (g.type !== "cash") continue;
    if (g.name === "💰 ปลดหนี้ + ออม 25k/เดือน") g.name = titles[4];
    if (g.monthly) continue;
    let last = 0,
      base = 0,
      m = "";
    for (const [day, v] of Object.entries(g.history)) {
      if (!days[day] || v[2] == null || v[2] === "") continue;
      const current = days[day].slice(0, 7);
      if (current !== m) {
        base = last;
        m = current;
      }
      last = Number(v[2]) || 0;
      g.history[day] = { ...v, saved: Math.max(0, last - base) };
    }
    g.monthly = true;
  }
  return s;
}
export function savings(g, i) {
  const totals = Array(12).fill(0);
  for (const [day, v] of Object.entries(g.history)) {
    if (+day <= i && days[day] && Number.isFinite(v.saved))
      totals[Number(days[day].slice(5, 7)) - 1] = Math.max(0, v.saved);
  }
  return totals;
}
export function score(g, i) {
  if (g.type === "cash")
    return (
      (100 *
        savings(g, i).reduce((sum, n) => sum + Math.min(n, monthlyTarget), 0)) /
      (12 * monthlyTarget)
    );

  let [a, b, c, d] = values(g, i);
  return (
    100 *
    {
      gpa: ratio(a, 4),
      cert: 0.5 * ratio(b, a) + 0.2 * !!c + 0.3 * !!d,
      lang: ratio(b, a),
      kg: b > 0 ? ratio(a - b, c) : 0,
      trip: ratio(
        new Set(
          String(b || "")
            .split(",")
            .map((x) => x.trim().toLowerCase())
            .filter(Boolean),
        ).size,
        a,
      ),
      count: ratio(b, a),
    }[g.type]
  );
}
export function annual(s, i) {
  let w = s.goals.reduce((n, g) => n + g.weight, 0);
  return w ? s.goals.reduce((n, g) => n + score(g, i) * g.weight, 0) / w : 0;
}
export const due = (t, i) =>
  i >= t.start &&
  i < (t.end ?? 365) &&
  (t.mode === "once"
    ? i === t.start
    : t.mode === "select"
      ? t.days.includes(dow(i))
      : true);
export const hit = (s, t, i) => !!s.log[i]?.includes(t.id);
export function stats(s, indices, include = true) {
  let total = 0,
    done = 0,
    groups = {};
  for (let i of indices)
    for (let t of s.tasks.filter((t) => due(t, i))) {
      if (t.mode === "quota") {
        if (include) {
          let k = t.id + "-" + week(i);
          if (!(k in groups)) {
            groups[k] = 0;
            total += t.n;
          }
          if (hit(s, t, i) && groups[k]++ < t.n) done++;
        }
      } else {
        total++;
        done += +hit(s, t, i);
      }
    }
  return { total, done, p: total ? (100 * done) / total : null };
}
export function demo() {
  let s = fresh();
  s.setup = true;
  s.goals.forEach((g, j) => {
    for (let i = 0; i <= 165; i += 5)
      g.history[i] = [
        [3.8],
        [40, Math.floor(i / 7), true, false],
        [200, i * 0.6],
        [80, 80 - i * 0.06 + Math.sin(i), 20],
        { saved: (Number(days[i].slice(-2)) - 1) * 850 },
        [2, "ญี่ปุ่น"],
        [50, Math.floor(i / 6)],
      ][j];
  });
  for (let i = 0; i <= 165; i++)
    s.log[i] = s.tasks
      .filter((t, j) => (i === 165 ? j < 3 : i > 160 || Math.random() < 0.72))
      .map((t) => t.id);
  return s;
}
