import { days, dow, week, due, hit, migrate, savings, fresh } from "./model.js";
export { days, week, dow };
export const dates = days.map((_, i) => i),
  month = (i) => Number(days[i].slice(5, 7)) - 1,
  quarter = (i) => Math.floor(month(i) / 3);
export const names = [
  "การเรียน|Academic",
  "ความปลอดภัยไซเบอร์|Cybersecurity",
  "ภาษา|Languages",
  "สุขภาพและฟิตเนส|Health & Fitness",
  "การเงิน|Finance",
  "ท่องเที่ยว|Travel",
  "ควอนตัมและฟิสิกส์|Quantum & Physics",
  "อ่านหนังสือและพักหน้าจอ|Reading & Digital Detox",
];
export const phases = [
  "วางรากฐาน|Foundation",
  "เติบโต|Growth",
  "ก้าวข้ามขีดจำกัด|Breakthrough",
  "เปลี่ยนแปลง|Transformation",
];
export const certs = ["CompTIA Security+", "CISSP", "OSCP"],
  langs = ["จีนกลาง|Mandarin", "ฝรั่งเศส|French"],
  places = ["ญี่ปุ่น|Japan", "จีน|China"];
export const physics = [
  [
    "คณิตศาสตร์|Mathematics",
    "พีชคณิต|Algebra",
    "เวกเตอร์|Vectors",
    "กลศาสตร์คลาสสิก|Classical mechanics",
  ],
  [
    "พลังงาน|Energy",
    "คลื่น|Waves",
    "แม่เหล็กไฟฟ้า|Electromagnetism",
    "สัมพัทธภาพ|Relativity",
  ],
  [
    "ทวิภาวะคลื่นและอนุภาค|Wave-particle duality",
    "การซ้อนทับ|Superposition",
    "ความไม่แน่นอน|Uncertainty",
    "การพัวพัน|Entanglement",
  ],
  [
    "คิวบิต|Qubits",
    "เกตควอนตัม|Quantum gates",
    "วงจรควอนตัม|Quantum circuits",
    "โครงงานควอนตัม|Quantum computing mini project",
  ],
];
export const topics = [
  [
    "หลักการความปลอดภัย|Security concepts",
    "ภัยคุกคามและการป้องกัน|Threats and defenses",
    "สถาปัตยกรรม|Architecture",
    "การปฏิบัติการ|Operations",
    "ธรรมาภิบาลและความเสี่ยง|Governance and risk",
  ],
  [
    "การบริหารความเสี่ยง|Risk management",
    "การคุ้มครองทรัพย์สิน|Asset security",
    "วิศวกรรมความปลอดภัย|Security engineering",
    "เครือข่าย|Network security",
    "การจัดการสิทธิ์|Identity and access",
    "การประเมิน|Assessment",
    "การปฏิบัติการ|Operations",
    "การพัฒนาซอฟต์แวร์|Software security",
  ],
  [
    "ขอบเขตและการอนุญาต|Scope and authorization",
    "พื้นฐานระบบ|System fundamentals",
    "ฝึกในแล็บที่อนุญาต|Authorized lab practice",
    "การเขียนรายงาน|Reporting",
    "ทบทวนความพร้อม|Readiness review",
  ],
];
export const skills = [
  [
    "พินอิน|Pinyin",
    "การออกเสียงและวรรณยุกต์|Pronunciation and tones",
    "ตัวอักษรจีน|Characters",
  ],
  ["การออกเสียง|Pronunciation", "การเขียน|Writing"],
].map((x) => [
  ...x,
  "คำศัพท์|Vocabulary",
  "ไวยากรณ์|Grammar",
  "การอ่าน|Reading",
  "การฟัง|Listening",
  "การพูด|Speaking",
]);
const habits = [
  "อ่านหนังสือ|Academic study",
  "ไซเบอร์หรือฟิสิกส์|Cybersecurity or physics",
  "ฝึกภาษา|Language practice",
  "เคลื่อนไหวร่างกาย|Physical activity",
  "อาหารและการดูแลตัวเอง|Nourishment & self-care",
  "จดค่าใช้จ่าย|Expense tracking",
  "ทบทวนวันนี้|Daily reflection",
  "พักผ่อนเพียงพอ|Adequate rest",
];
import { roadmap } from "./milestones.js";
const actions = [
  [
    "ทบทวนบทเรียนหนึ่งหน้า|Review one page of notes",
    "ทำโจทย์หนึ่งข้อ|Solve one practice question",
    "สรุปสิ่งที่เรียนสัปดาห์นี้|Summarize this week’s lessons",
  ],
  [
    "ทบทวนแนวคิดหนึ่งเรื่อง|Review one concept",
    "ตอบคำถามทบทวน 3 ข้อ|Answer three review questions",
    "จดสิ่งที่เรียนจากแล็บที่อนุญาต|Summarize an authorized lab",
  ],
  [
    "ฝึกออกเสียง 5 คำ|Pronounce five words",
    "ฟังและพูดตาม 3 ประโยค|Listen and repeat three sentences",
    "พูดแนะนำตัว|Practice a short introduction",
  ],
  [
    "เดินหรือยืดเหยียดตามสบาย|Walk or stretch at your own pace",
    "จดระดับพลังงาน|Record energy levels",
    "พักและฟื้นตัว|Rest and recover",
  ],
  [
    "ตรวจค่าใช้จ่ายสัปดาห์นี้|Check this week’s expenses",
    "ทบทวนยอดออม|Check savings",
    "ทบทวนสัปดาห์และงบประมาณ|Reflect on the week and budget",
  ],
  [
    "เลือกสถานที่หนึ่งแห่ง|Pick one place to visit",
    "เช็กราคาที่พัก|Compare accommodation costs",
    "ตรวจงบเดินทาง|Review trip budget",
  ],
  [
    "อ่านบทนำ|Read an introduction",
    "วาดแผนภาพหนึ่งรูป|Draw a diagram",
    "เขียนคำถามหนึ่งข้อ|Write one question",
  ],
];
// Keep the original two template IDs so old records, edits and checks remain valid.
export const pairs = [
  [0, 2],
  [1, 2],
  [0, 3],
  [1, 2],
  [0, 4],
  [6, 5],
  [4, 3],
];
export function legacyDailyTask(i, cat) {
  const d = dow(i),
    w = week(i),
    m = month(i),
    cert = m < 4 ? 0 : m < 9 ? 1 : 2;
  const variant = (d + w + m) % 3;
  const titles = [
    actions[0][variant],
    actions[1][variant],
    actions[2][variant],
    actions[3][variant],
    actions[4][variant],
    actions[5][variant],
    actions[6][variant],
  ];
  let prefix = [
    "",
    certs[cert] + " · " + topics[cert][(w + m) % topics[cert].length],
    langs[(i + m) % 2],
    "",
    "",
    places[m < 6 ? 0 : 1],
    physics[quarter(i)][w % 4],
  ][cat];
  if (prefix.includes("|") && cat === 1) {
    const [th, en] = topics[cert][(w + m) % topics[cert].length].split("|");
    prefix = certs[cert] + " · " + th + "|" + certs[cert] + " · " + en;
  }
  const k = pairs[d].indexOf(cat);
  return {
    id: k >= 0 ? i + "-" + k : "daily27-" + i + "-" + cat,
    date: days[i],
    cat,
    title: titles[cat],
    prefix,
    minutes: d === 6 ? 5 : [20, 20, 15, 15, 5, 5, 15][cat],
    priority: k === 0 ? "primary" : "optional",
    status: "open",
  };
}
export const monthEnd = (i) => i === 364 || month(i + 1) !== month(i);
export const monthlySavingsId = (i) => "monthly-savings-" + days[i].slice(0, 7);
export function monthlySavingsTask(i) {
  return {
    id: monthlySavingsId(i),
    date: days[i],
    cat: 4,
    title:
      "ออมเงินตามเป้ารายเดือนและบันทึกยอดจริง|Save monthly target and record actual amount",
    minutes: 10,
    priority: "high",
    status: "open",
    repeat: "monthend",
  };
}
// Daily study sessions progress through a topic in short concrete steps.
const studySteps = {
  0: [
    "อ่านสไลด์หรือบทเรียนวิชาที่เรียนล่าสุด 2 หน้า แล้วสรุป 3 ประเด็น|Read 2 pages from your latest class and summarize 3 points",
    "ทบทวนจากความจำโดยไม่เปิดโน้ต แล้วตรวจจุดที่ลืม|Recall the lesson without notes, then check gaps",
    "ทำโจทย์หรือแบบฝึกหัด 1–2 ข้อ แล้วตรวจคำตอบ|Solve 1–2 practice questions and check answers",
    "ทำงานที่ใกล้กำหนดส่งหนึ่งส่วน หรือจัดลำดับงานค้าง|Complete one small part of the next assignment or prioritize pending work",
    "ทำแฟลชการ์ด 5 ใบจากหัวข้อที่เข้าใจยาก|Make 5 flashcards on a difficult topic",
    "ลองตอบคำถามสอบจำลอง 3 ข้อและทบทวนข้อผิดพลาด|Answer 3 mock questions and review mistakes",
    "ทบทวน 3 ประเด็นประจำสัปดาห์และวางแผนบทถัดไป|Review 3 weekly takeaways and plan the next lesson",
  ],
  1: [
    "อ่านหัวข้อย่อยหนึ่งเรื่องและจดคำสำคัญ 3 คำ|Read one subtopic and note 3 key terms",
    "อธิบายแนวคิดด้วยภาษาของตัวเองพร้อมตัวอย่างหนึ่งกรณี|Explain the concept in your own words with one example",
    "เปรียบเทียบแนวคิดหรือมาตรการป้องกัน 2 แบบ|Compare two concepts or defensive controls",
    "ตอบคำถามทบทวน 3 ข้อและจดข้อที่ยังไม่แน่ใจ|Answer 3 review questions and note uncertainties",
    "วาดแผนภาพหรือสรุปขั้นตอนของแนวคิดหนึ่งเรื่อง|Sketch a diagram or summarize one concept",
    "ฝึกแล็บขนาดเล็กในระบบที่ได้รับอนุญาตหรือทบทวนกรณีศึกษา|Try a small authorized lab or review a case study",
    "ทบทวนแฟลชการ์ด 5 ใบและเลือกจุดที่ต้องอ่านต่อ|Review 5 flashcards and identify the next gap",
  ],
  6: [
    "อ่านหัวข้อย่อยหนึ่งเรื่องและจดนิยามสำคัญ|Read one subtopic and note key definitions",
    "วาดแผนภาพและอธิบายหลักการหนึ่งข้อ|Draw a diagram and explain one principle",
    "ทบทวนสมการและความหมายของตัวแปร|Review an equation and what its variables mean",
    "ลองทำโจทย์พื้นฐาน 1 ข้อและตรวจหน่วย|Solve one basic problem and check the units",
    "เขียนคำอธิบายด้วยภาษาของตัวเองพร้อมตัวอย่าง|Explain the concept in your own words with an example",
    "ทำแบบฝึกหัดหรือทดลองจำลองขนาดเล็กหนึ่งเรื่อง|Try a short exercise or small simulation",
    "สรุปสิ่งที่เข้าใจ 3 ข้อและจดคำถาม 1 ข้อ|Review 3 takeaways and write one question",
  ],
};
export function dailyTask(i, cat) {
  const t = legacyDailyTask(i, cat),
    m = month(i),
    d = dow(i);
  if (studySteps[cat]) {
    t.title = studySteps[cat][d];
    t.priority = "primary";
    t.minutes = d === 6 ? 5 : cat === 6 ? 15 : 20;
    if (cat === 0) t.prefix = "GPA 4.00";
    if (cat === 1) {
      const cert = m < 4 ? 0 : m < 9 ? 1 : 2;
      const start = [0, 4, 9][cert],
        count = [4, 5, 3][cert],
        slot = Number(days[i].slice(-2)) - 1;
      const topic =
        topics[cert][
          Math.min(
            topics[cert].length - 1,
            Math.floor(((m - start + slot / 31) * topics[cert].length) / count),
          )
        ];
      t.prefix = topic
        .split("|")
        .map((x) => certs[cert] + " · " + x)
        .join("|");
    }
    if (cat === 6) {
      const slot = Number(days[i].slice(-2)) - 1,
        level = quarter(i);
      t.prefix =
        physics[level][
          Math.min(3, Math.floor((((m % 3) + slot / 31) * 4) / 3))
        ];
      if (level === 3 && t.prefix === physics[3][3] && d !== 6)
        t.title = [
          "กำหนดโจทย์ย่อยของโครงงานควอนตัม|Define one small quantum project question",
          "ร่างวงจรควอนตัมที่ต้องการทดลอง|Sketch a quantum circuit to test",
          "ทบทวนเกตที่ใช้ในวงจรและอธิบายผลที่คาดไว้|Review the circuit gates and expected outcome",
          "ทดลองวงจรขนาดเล็กด้วยตัวจำลองหรือแบบฝึกหัด|Try the small circuit in a simulator or exercise",
          "เปรียบเทียบผลจำลองกับผลที่คาดไว้|Compare simulated and expected results",
          "จดผลการทดลองและสิ่งที่จะปรับปรุง|Record results and one improvement",
        ][d];
    }
  }
  return t;
}
function legacySlot(t) {
  let match = String(t.id).match(/^daily27-(\d+)-(\d+)$/),
    i,
    cat;
  if (match) {
    i = +match[1];
    cat = +match[2];
  } else {
    match = String(t.id).match(/^(\d+)-([01])$/);
    if (!match) return null;
    i = +match[1];
    if (!days[i]) return null;
    cat = pairs[dow(i)][+match[2]];
  }
  if (
    !days[i] ||
    cat !== t.cat ||
    t.date !== days[i] ||
    t.custom ||
    !actions[cat]?.includes(t.title) ||
    t.note ||
    t.proof ||
    t.time
  )
    return null;
  return { i, cat };
}
function upgradeMonthlyStudy(s) {
  if (s.prefs?.monthlyStudyPlan) return s;
  // Keep completed, deferred, edited and user-added tasks. Replace only untouched generated items.
  const tasks = s.tasks.flatMap((t) => {
    const slot = legacySlot(t);
    if (!slot || t.status !== "open") return [t];
    const old = legacyDailyTask(slot.i, slot.cat);
    const baseMinutes =
      dow(slot.i) === 6 ? 5 : pairs[dow(slot.i)][0] === slot.cat ? 20 : 10;
    if (
      t.priority !== old.priority ||
      (t.minutes !== old.minutes && t.minutes !== baseMinutes)
    )
      return [t];
    if (slot.cat === 4) return [];
    if (studySteps[slot.cat]) return [{ ...t, ...dailyTask(slot.i, slot.cat) }];
    return [t];
  });
  const ids = new Set(tasks.map((t) => t.id));
  for (const i of dates.filter(monthEnd)) {
    const t = monthlySavingsTask(i);
    if (ids.has(t.id)) continue;
    const sameDay = tasks.filter((x) => x.date === t.date);
    if (sameDay.length && sameDay.every((x) => x.status === "rest"))
      t.status = "rest";
    tasks.push(t);
  }
  return { ...s, tasks, prefs: { ...s.prefs, monthlyStudyPlan: true } };
}
export function expandDailyPlan(s) {
  return upgradeReadingPlan(upgradeMonthlyStudy(expandLegacyDailyPlan(s)));
}
function expandLegacyDailyPlan(s) {
  // This marker also protects deliberate deletions and rescheduling on later visits.
  if (s.prefs?.dailyPlan7) return s;
  const tasks = [...s.tasks],
    ids = new Set(tasks.map((t) => t.id)),
    slots = new Map();
  for (const t of tasks) {
    if (!slots.has(t.date)) slots.set(t.date, []);
    slots.get(t.date).push(t);
  }
  for (const i of dates) {
    const current = slots.get(days[i]) || [],
      original = pairs[dow(i)];
    const bothRest =
      current.length > 0 && current.every((t) => t.status === "rest");
    const examLight =
      current.some((t) => t.status === "rest") &&
      current.some((t) => t.priority === "primary" && t.minutes <= 5);
    for (let cat = 0; cat < 7; cat++) {
      // Only add categories that the old template did not already schedule. An old slot
      // may have been moved or intentionally deleted; do not recreate it.
      if (original.includes(cat) || current.some((t) => t.cat === cat))
        continue;
      const t = legacyDailyTask(i, cat);
      if (ids.has(t.id)) continue;
      if (bothRest || examLight) t.status = "rest";
      tasks.push(t);
      ids.add(t.id);
    }
  }
  return { ...s, tasks, prefs: { ...s.prefs, dailyPlan7: true } };
}
export const readingGoal = () => ({
  title: names[7],
  cat: 7,
  target: 5,
  weight: 1,
  aim: "อ่านหนังสือทั่วไปอย่างน้อย 5 เล่ม และใช้เวลาอ่านแบบไม่ดูหน้าจอ|Read at least 5 books and make time for screen-free reading",
});
export const readingTask = (i) => ({
  id: "reading27-" + i,
  date: days[i],
  cat: 7,
  title: "อ่านหนังสือทั่วไปแบบไม่ใช้จอ|Read a book screen-free",
  minutes: dow(i) === 6 ? 5 : 15,
  priority: "optional",
  status: "open",
});
const readingMilestones = () =>
  [1, 3, 6, 8, 11].map((m, j) => ({
    id: "reading-m" + j,
    cat: 7,
    date: days[dates.filter((i) => month(i) === m).at(-1)],
    title: "อ่านหนังสือจบเล่มที่ " + (j + 1) + "|Finish book " + (j + 1),
  }));
function upgradeReadingPlan(s) {
  if (s.prefs?.readingPlan && s.goals[7]) return s;
  let tasks = [...s.tasks],
    ids = new Set(tasks.map((t) => t.id)),
    goals = [...s.goals],
    habits = [...s.habits],
    milestones = [...s.milestones],
    slots = new Map();
  if (!goals[7]) goals.push(readingGoal());
  if (!habits.some((h) => h.id === "screen-free"))
    habits.push({
      id: "screen-free",
      title: "เวลาพักจากหน้าจอ|Screen-free time",
    });
  for (const t of tasks) {
    if (!slots.has(t.date)) slots.set(t.date, []);
    slots.get(t.date).push(t);
  }
  for (const i of dates) {
    const t = readingTask(i),
      day = slots.get(t.date) || [];
    if (ids.has(t.id) || day.some((x) => x.cat === 7)) continue;
    if (
      (day.length && day.every((x) => x.status === "rest")) ||
      (day.some((x) => x.status === "rest") &&
        day.some((x) => x.priority === "primary" && x.minutes <= 5))
    )
      t.status = "rest";
    tasks.push(t);
  }
  for (const m of readingMilestones())
    if (!milestones.some((x) => x.id === m.id)) milestones.push(m);
  return {
    ...s,
    tasks,
    goals,
    habits,
    milestones,
    prefs: { ...s.prefs, readingPlan: true },
  };
}
export function booksFinished(records) {
  return new Set(
    records
      .filter(
        (r) =>
          r.kind === "book" && r.bookStatus === "finished" && r.title?.trim(),
      )
      .map(
        (r) =>
          r.title.trim().toLocaleLowerCase() +
          "|" +
          (r.author || "").trim().toLocaleLowerCase(),
      ),
  ).size;
}
export function initial() {
  let tasks = [],
    milestones = [];
  for (let m = 0; m < 12; m++)
    for (let cat = 0; cat < 7; cat++)
      milestones.push({
        id: "m" + m + "-" + cat,
        cat,
        date: days[dates.filter((i) => month(i) === m).at(-1)],
        title: roadmap[cat][m],
      });
  for (let i of dates)
    for (let cat = 0; cat < 7; cat++)
      if (cat !== 4) tasks.push(dailyTask(i, cat));
  for (const i of dates.filter(monthEnd)) tasks.push(monthlySavingsTask(i));
  return upgradeReadingPlan({
    version: 27,
    tasks,
    milestones,
    goals: names.slice(0, 7).map((title, cat) => ({
      title,
      cat,
      target: [4, 3, null, null, 25000, 2, 104][cat],
      weight: 1,
    })),
    habits: habits.map((title, i) => ({ title, id: "h" + i })),
    log: {},
    records: [],
    checks: {},
    exam: {},
    prefs: { dailyPlan7: true, monthlyStudyPlan: true },
    plans: {},
  });
}
export function fromOld(old) {
  let s = initial();
  if (!old) return s;
  old = migrate(structuredClone(old));
  s.legacy = old;
  let g = old.goals.find((g) => g.type === "cash");
  if (g)
    savings(g, 364).forEach((saved, m) => {
      let entries = Object.keys(g.history).filter(
        (k) => month(+k) === m && g.history[k].saved != null,
      );
      if (entries.length)
        s.records.push({
          id: "saved" + m,
          kind: "money",
          date: days[m === 0 ? 0 : dates.find((j) => month(j) === m)],
          saved,
        });
    });
  for (let g of old.goals) {
    if (g.type === "kg")
      for (let [j, v] of Object.entries(g.history))
        if (v[1] > 0)
          s.records.push({
            id: "weight" + j,
            date: days[j],
            kind: "health",
            kg: +v[1],
          });
    if (g.type === "lang") {
      let total = 0;
      for (let [j, v] of Object.entries(g.history)) {
        if (+v[0] > 0) s.goals[2].target = +v[0];
        if (+v[1] > total) {
          s.records.push({
            id: "lang" + j,
            date: days[j],
            kind: "language",
            group: "2",
            minutes: (+v[1] - total) * 60,
          });
          total = +v[1];
        }
      }
    }
  }
  for (let t of old.tasks) {
    let custom = !fresh().tasks.some(
      (a) => a.id === t.id && JSON.stringify(a) === JSON.stringify(t),
    );
    for (let i of dates)
      if (due(t, i) && (custom || hit(old, t, i)))
        s.tasks.push({
          id: "old" + i + t.id,
          date: days[i],
          cat: +t.goal < 7 ? +t.goal : 0,
          title: t.name,
          status: hit(old, t, i) ? "done" : "open",
          priority: "optional",
        });
  }
  return s;
}
export const rate = (n, d) =>
  d > 0 ? Math.min(100, Math.max(0, (100 * n) / d)) : null;
export const sum = (rows, key) => rows.reduce((a, r) => a + (+r[key] || 0), 0);
export function taskRate(tasks) {
  let a = tasks.filter((t) => t.status !== "rest");
  return rate(a.filter((t) => t.status === "done").length, a.length);
}
export function consistency(s, range) {
  let done = 0,
    n = 0;
  for (let i of range)
    for (let h of s.habits) {
      let v = s.log[h.id + "-" + i];
      if (v === 1) done++;
      if (v === 1 || v === 2) n++;
    }
  return rate(done, n);
}
export function gpa(rows) {
  let valid = rows.filter(
    (x) =>
      x.kind === "course" && x.grade != null && x.grade !== "" && x.credit > 0,
  );
  return valid.length
    ? valid.reduce((a, x) => a + x.grade * x.credit, 0) / sum(valid, "credit")
    : null;
}
export const has = (v) => v != null && v !== "";
export const rows = (s, k, i = 364) =>
  s.records
    .filter((r) => r.kind === k && r.date <= days[i])
    .sort((a, b) => a.date.localeCompare(b.date));
export function money(s, i) {
  let a = rows(s, "money", i),
    debts = rows(s, "debt", i),
    payments = rows(s, "payment", i);
  let balances = debts.map((d) => ({
    ...d,
    left: Math.max(
      0,
      d.balance -
        sum(
          payments.filter((p) => p.account === d.id),
          "paid",
        ),
    ),
  }));
  let monthly = Array.from(
    { length: month(i) + 1 },
    (_, m) =>
      a.filter((r) => Number(r.date.slice(5, 7)) === m + 1).at(-1) || {},
  );
  return {
    monthly,
    balances,
    start: sum(debts, "balance"),
    left: sum(balances, "left"),
    saved: sum(monthly, "saved"),
  };
}
export function outcomes(s, i) {
  let target = (c) => s.goals[c].target,
    f = money(s, i),
    h = rows(s, "health", i),
    academic = gpa(rows(s, "course", i));
  let passed = certs.filter((_, n) =>
    rows(s, "exam", i).some((r) => +r.group === n && r.result === "pass"),
  ).length;
  return [
    academic == null ? null : rate(academic, 4),
    rate(passed, 3),
    rate(sum(rows(s, "language", i), "minutes") / 60, target(2)),
    rate(
      new Set(h.filter((r) => r.reached).map((r) => r.date)).size,
      target(3),
    ),
    !f.monthly.some((x) => has(x.saved))
      ? null
      : rate(
          f.monthly.reduce((a, r) => a + Math.min(+r.saved || 0, target(4)), 0),
          12 * target(4),
        ),
    rate(
      new Set(
        rows(s, "trip", i)
          .filter((r) => r.visited)
          .map((r) => r.group),
      ).size,
      2,
    ),
    rate(sum(rows(s, "physics", i), "minutes") / 60, target(6)),
    ...(s.goals[7] ? [rate(booksFinished(rows(s, "book", i)), target(7))] : []),
  ];
}
