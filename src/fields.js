import { activeGoals, goalTypes, goalColors, goalIcons } from "./goals.js";
import { certs, langs, places, skills, physics, names, days } from "./life.js";
export const kinds = {
  course: "วิชาและผลการเรียน|Course & grades",
  assignment: "งานและการสอบ|Assignment / exam",
  study: "บันทึกการเรียน|Study session",
  exam: "ประเมินโปรเจกต์|Project review",
  cyber: "บันทึกโปรเจกต์|Project practice",
  language: "ฝึกสื่อสาร|Communication session",
  health: "สุขภาพวันนี้|Wellness log",
  money: "งบเดือนนี้|Monthly budget",
  debt: "บัญชีหนี้|Debt account",
  payment: "ชำระเงินต้น|Principal payment",
  trip: "แผนการเดินทาง|Trip plan",
  physics: "บทเรียน|Lesson",
  book: "หนังสือ|Book",
  journal: "บันทึกส่วนตัว|Journal entry",
  task: "งาน|Task",
  habit: "นิสัย|Habit",
  goal: "เป้าหมาย|Goal",
  goalProgress: "บันทึกความคืบหน้า|Log progress",
  goalNote: "บันทึกเป้าหมาย|Goal note",
  milestone: "หมุดหมาย|Milestone",
  period: "ช่วงพักหรือช่วงสอบ|Rest or exam period",
  semester: "ภาคเรียน|Semester",
  prefs: "โปรไฟล์|Profile",
  plan: "แผนการเรียน|Study plan",
  languageGoal: "หมุดหมายภาษา|Language milestone",
};
export const questions = [
  "เดือนนี้ทำอะไรสำเร็จบ้าง|What did I accomplish this month?",
  "เข้าใกล้เป้าหมายไหนบ้าง|Which goals did I move closer to?",
  "เจอความท้าทายอะไร|What challenges did I experience?",
  "เรียนรู้อะไรเกี่ยวกับตัวเอง|What did I learn about myself?",
  "เดือนหน้าจะเปลี่ยนอะไร|What should I change next month?",
  "สามสิ่งที่สำคัญที่สุดเดือนหน้า|My three priorities for next month",
  "ภูมิใจเรื่องอะไร|What am I proud of?",
];
export const periods = [
  "รายวัน|Daily",
  "รายสัปดาห์|Weekly",
  "รายเดือน|Monthly",
  "รายไตรมาส|Quarterly",
  "รายปี|Yearly",
];
export const statuses = {
  open: "ยังไม่เริ่ม|Not started",
  doing: "กำลังทำ|In progress",
  done: "เสร็จแล้ว|Completed",
  later: "เลื่อนออกไป|Deferred",
  rest: "วันพัก|Rest day",
};
export function schema(k, r, s) {
  const date = ["date", "วันที่|Date", "date", true],
    title = ["title", "ชื่อ|Name", "text", true],
    minutes = ["minutes", "เวลา (นาที)|Duration (min)", "number"],
    note = ["note", "บันทึก|Notes", "area"],
    file = ["file", "แนบไฟล์|Attachment", "file"],
    done = ["done", "เสร็จแล้ว|Completed", "check"],
    cat = ["cat", "หมวดหมู่|Category", Object.fromEntries(activeGoals(s).map(g=>[g.cat,g.title])), true],
    resource = ["resource", "แหล่งเรียนรู้|Resources", "area"],
    score = ["score", "คะแนน|Score", "number"],
    end = ["end", "สิ้นสุด|End date", "date"],
    group = (arr) => ["group", "หมวด|Track", arr, true],
    num = (id, label, required = false, max) => [
      id,
      label,
      "number",
      required,
      max,
    ],
    check = (id, label) => [id, label, "check"],
    area = (id, label) => [id, label, "area"],
    due = ["due", "กำหนดส่งหรือวันสอบ|Deadline or exam date", "date"];
  let choices = (kind) =>
    Object.fromEntries(
      s.records.filter((a) => a.kind === kind).map((a) => [a.id, a.title]),
    );
  return {
    task: [
      date,
      title,
      cat,
      ["time", "เวลาที่กำหนด (ไม่บังคับ)|Scheduled time (optional)", "time"],
      minutes,
      [
        "priority",
        "ความสำคัญ|Priority",
        {
          primary: "หลัก|Primary",
          optional: "เสริม|Optional",
          high: "สำคัญมาก|High",
        },
      ],
      ["status", "สถานะ|Status", statuses],
      note,
      ["proof", "หลักฐาน|Evidence", "file"],
      ...(!r.id
        ? [
            [
              "repeat",
              "ทำซ้ำ|Repeat",
              {
                once: "ครั้งเดียว|Once",
                daily: "ทุกวัน|Daily",
                weekly: "ทุกสัปดาห์|Weekly",
                monthend:
                  "รายเดือน · วันสุดท้ายของเดือน|Monthly · last day of month",
                select: "เลือกวัน|Choose weekdays",
              },
            ],
            ["weekdays", "วันในสัปดาห์|Weekdays", "days"],
            end,
          ]
        : []),
    ],
    period: [
      date,
      ["end", "วันสุดท้าย|Last day", "date", true],
      [
        "mode",
        "รูปแบบ|Mode",
        {
          light:
            "ช่วงสอบ · พักงานเสริม ลดงานหลักเหลือ 5 นาที|Exam · rest optional tasks and limit primary tasks to 5 min",
          rest: "พักทุกงานที่ยังไม่เสร็จ|Rest all unfinished tasks",
        },
      ],
    ],
    goal: [
      title,
      area("aim", "เป้าหมายส่วนตัว|Personal objective"),
      ["color", "สี|Color", goalColors],
      ["icon", "ไอคอน|Icon", goalIcons],
      ...(r.cat >= 8 ? [["type", "รูปแบบการติดตาม|Tracking type", goalTypes, true], ...(r.type === "numeric" || r.type === "habit" ? [num("target","เป้าหมาย|Target",true)] : []), ...(r.type === "numeric" ? [["unit","หน่วย|Unit"]] : [])] : []),
      ...([0, 2, 3, 4, 6, 7].includes(r.cat)
        ? [
            num(
              "target",
              r.cat === 0 ? "เป้าเกรด|Grade target" : r.cat === 4
                ? "เป้าออมต่อเดือน ฿|Monthly savings target ฿"
                : r.cat === 3
                  ? "จำนวนวันที่ทำได้ตามเป้าสุขภาพ|Wellness days target"
                  : r.cat === 7
                    ? "จำนวนเล่มเป้าหมาย|Target books"
                    : "ชั่วโมงเป้าหมาย|Target hours",
              r.cat === 4 || r.cat === 7,
            ),
          ]
        : []),
      num("weight", "น้ำหนักเป้าหมาย|Goal weight", true),
      ...(r.cat === 4
        ? [
            num("emergencyTarget", "เป้าเงินสำรอง|Emergency fund target"),
            num("travelTarget", "เป้าเงินเที่ยว|Travel fund target"),
          ]
        : []),
    ],
    goalProgress: [date, num("value","ค่าความคืบหน้า|Progress value",true,s.goals[r.cat]?.type==="percentage"?100:undefined),note],
    goalNote: [date,title,note],
    milestone: [date, title, cat, done, note],
    habit: [title],
    prefs: [["title", "ชื่อเล่น|Preferred name"]],
    semester: [title, date, end, note],
    course: [
      date,
      title,
      ["semester", "ภาคเรียน|Semester", choices("semester")],
      num("credit", "หน่วยกิต|Credits", true),
      score,
      num("grade", "เกรดจริง 0–4|Actual grade points 0–4", false, 4),
      note,
    ],
    assignment: [
      date,
      title,
      ["course", "รายวิชา|Course", choices("course")],
      ["type", "ประเภท|Type", ["งาน|Assignment", "สอบ|Exam"]],
      due,
      done,
      score,
      note,
    ],
    study: [
      date,
      ["course", "รายวิชา|Course", choices("course")],
      minutes,
      area("checklist", "หัวข้อทบทวน|Study checklist"),
      done,
      note,
    ],
    plan: [
      ["start", "เริ่มเตรียมตัว|Preparation start", "date"],
      end,
      area("objective", "วัตถุประสงค์|Objectives"),
      resource,
      note,
    ],
    exam: [
      date,
      group(certs),
      ["due", "วันตรวจงาน|Review date", "date"],
      num("fee", "ค่าใช้จ่าย ฿|Project cost ฿"),
      [
        "result",
        "ผลตรวจงาน|Review result",
        {
          pending: "ยังไม่เสร็จ|Pending",
          pass: "เสร็จแล้ว|Completed",
          fail: "ต้องปรับปรุง|Needs revision",
        },
      ],
      check("certified", "ตรวจทานแล้ว|Reviewed"),
      note,
    ],
    cyber: [
      date,
      group(certs),
      minutes,
      num("mock", "คะแนนสอบจำลอง %|Practice score %", false, 100),
      num("ready", "ประเมินความพร้อม %|Readiness %", false, 100),
      area("lab", "บันทึกต้นแบบ|Prototype notes"),
      resource,
      note,
    ],
    language: [
      date,
      group(
        +r.group === 2 ? [...langs, "รวมจากข้อมูลเดิม|Imported combined"] : langs,
      ),
      ["skill", "ทักษะ|Skill", skills[+r.group || 0] || []],
      minutes,
      area("vocab", "คำศัพท์ใหม่|New vocabulary"),
      area("conversation", "การสนทนา|Conversation practice"),
      note,
      ["file", "เสียงฝึกพูด|Audio recording", "audio"],
    ],
    languageGoal: [date, group(langs), title, done, note],
    health: [
      date,
      num("kg", "น้ำหนัก (กก.) ไม่บังคับ|Optional weight (kg)"),
      area("movement", "การเคลื่อนไหวหรือออกกำลัง|Movement or workout"),
      minutes,
      area("strength", "ฝึกความแข็งแรง|Strength notes"),
      num("sleep", "ชั่วโมงนอน|Sleep hours", false, 24),
      num("energy", "พลังงาน 1–5|Energy 1–5", false, 5),
      check("rest", "วันพักฟื้น|Recovery day"),
      check("reached", "ทำได้ตามเป้าสุขภาพวันนี้|Met my wellness goal today"),
      area("reflection", "ทบทวนสุขภาพรายเดือน|Monthly health reflection"),
      note,
      ["file", "รูปส่วนตัว|Private photo", "image"],
    ],
    money: [
      date,
      num("income", "รายได้รวม ฿|Income ฿"),
      num("expenses", "รายจ่ายรวม ฿|Expenses ฿"),
      num("saved", "ยอดออมรวมเดือนนี้ ฿|Total saved this month ฿"),
      num("emergency", "ยอดเงินสำรอง ฿|Emergency fund balance ฿"),
      num("travel", "ยอดกองทุนเที่ยว ฿|Travel fund balance ฿"),
      note,
    ],
    debt: [
      date,
      title,
      num("balance", "เงินต้นเริ่มต้น ฿|Opening principal ฿", true),
      num("interest", "ดอกเบี้ยต่อปี %|Annual interest %"),
      note,
    ],
    payment: [
      date,
      ["account", "บัญชีหนี้|Debt account", choices("debt"), true],
      num("paid", "เงินต้นที่จ่าย ฿|Principal paid ฿", true),
      note,
    ],
    trip: [
      date,
      group(places),
      area("wish", "สิ่งที่อยากทำ|Wishlist"),
      ["start", "วันที่เดินทางที่เสนอ|Proposed departure", "date"],
      end,
      num("budget", "งบ ฿|Budget ฿"),
      num("fund", "เงินที่เตรียมไว้ ฿|Available fund ฿"),
      ["flight", "เที่ยวบิน|Flight"],
      ["stay", "ที่พัก|Accommodation"],
      check("passport", "ตรวจพาสปอร์ต|Passport checked"),
      check("visa", "ตรวจวีซ่า|Visa checked"),
      area("places", "สถานที่|Places to visit"),
      area("itinerary", "แผนรายวัน|Daily itinerary"),
      area("packing", "รายการจัดกระเป๋า|Packing list"),
      check("packed", "จัดกระเป๋าแล้ว|Packed"),
      num("spent", "รายจ่ายจริง ฿|Actual costs ฿"),
      note,
      ["file", "ภาพความทรงจำ|Photo memories", "image"],
      check("confirmed", "ยืนยันแผน|Confirm trip"),
      check("visited", "เดินทางแล้ว|Visited"),
    ],
    physics: [
      date,
      ["group", "ระดับ|Level", ["Q1", "Q2", "Q3", "Q4"]],
      ["topic", "หัวข้อ|Topic", physics[+r.group || 0]],
      title,
      minutes,
      resource,
      area("practice", "โจทย์ฝึก|Practice questions"),
      area("explore", "คำถามเพิ่มเติม|Questions to explore"),
      area("project", "โครงงาน|Mini project"),
      done,
      note,
    ],
    book: [
      ["date", "วันที่บันทึก หรือวันที่อ่านจบ|Record / finish date", "date", true],
      ["title", "ชื่อหนังสือ|Book title", "text", true],
      ["author", "ผู้เขียน|Author", "text"],
      ["genre", "ประเภทหนังสือ|Genre", "text"],
      [
        "bookStatus",
        "สถานะ|Status",
        {
          wishlist: "อยากอ่าน|Want to read",
          reading: "กำลังอ่าน|Reading",
          finished: "อ่านจบแล้ว|Finished",
        },
        true,
      ],
      [
        "format",
        "รูปแบบ|Format",
        {
          paper: "หนังสือกระดาษ|Print",
          audio: "หนังสือเสียง|Audiobook",
          other: "อื่นๆ|Other",
        },
      ],
      ["pages", "จำนวนหน้าทั้งหมด|Total pages", "number"],
      ["pagesRead", "หน้าที่อ่านแล้ว|Pages read", "number"],
      area("note", "สิ่งที่ได้จากหนังสือ|Takeaways and notes"),
    ],
    journal: [
      date,
      group(periods),
      ["title", "หัวข้อ|Title"],
      area("note", "บันทึกส่วนตัว|Reflection"),
      ...(+r.group === 2 ? questions.map((x, i) => area("q" + i, x)) : []),
      file,
    ],
  }[k];
}

