import { bannerPresets, defaultBanner, normalizeBanner, optimizeBanner, bannerSizeLabel, BANNER_STORAGE_KEY } from "./banner.js";
import { themes, defaultTheme, loadTheme, storeTheme, themeTokens } from "./theme.js";
import { activeGoals, goalActive, goalName, visibleTasks, visibleMilestones, visibleRecords, visibleHabits, habitCat, weightedProgress, createGoal, archiveGoal, moveGoal, deleteGoal, goalTypes } from "./goals.js";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { get, set } from "idb-keyval";
import {
  LayoutDashboard,
  Sun,
  CalendarDays,
  Target,
  GraduationCap,
  ShieldCheck,
  Languages,
  HeartPulse,
  Wallet,
  Plane,
  Atom,
  ListChecks,
  BookOpen,
  ChartColumn,
  Settings,
  ChevronLeft,
  ChevronRight,
  PanelLeft,
  Moon,
  Plus,
  Check,
  ArrowUpRight,
  ArrowRight,
  X,
  Trash2,
  Pencil,
  Clock3,
  Menu,
  Mountain,
  Download,
  Leaf,
  Sparkles,
  Flag,
  CalendarCheck,
  CloudOff,
  CheckCircle2,
  Search,
  Bell,
  MoreHorizontal,
  UserRound,
  ChevronDown,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import {
  days,
  week,
  dow,
  dates,
  month,
  quarter,
  names,
  phases,
  certs,
  langs,
  places,
  physics,
  topics,
  skills,
  initial,
  expandDailyPlan,
  monthEnd,
  fromOld,
  rate,
  sum,
  taskRate,
  consistency,
  gpa,
  has,
  rows,
  money,
  outcomes,
  booksFinished,
} from "./life";
import { schema, kinds, statuses, periods } from "./fields";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/noto-sans-thai/400.css";
import "@fontsource/noto-sans-thai/600.css";
import "./os.css";

const pages = [
  "ภาพรวม|Dashboard",
  "โฟกัสวันนี้|Today’s Focus",
  "ปฏิทิน|Calendar",
  "เป้าหมาย|Goals",
  ...names.slice(0, 7),
  "ติดตามนิสัย|Habit Tracker",
  "บันทึก|Journal",
  "รายงาน|Progress Reports",
  "การตั้งค่า|Settings",
  names[7],
];
const icons = [
  LayoutDashboard,
  Sun,
  CalendarDays,
  Target,
  GraduationCap,
  ShieldCheck,
  Languages,
  HeartPulse,
  Wallet,
  Plane,
  Atom,
  ListChecks,
  BookOpen,
  ChartColumn,
  Settings,
  BookOpen,
];
const colors = [
  "#DED8FA",
  "#C9DEF5",
  "#F5D5E1",
  "#BCE5CE",
  "#F9D98B",
  "#F5DAC4",
  "#D8CCF5",
  "#F4E0EB",
];
const accents = [
  "#A699E9",
  "#82A9D4",
  "#CB91B0",
  "#7AB99D",
  "#C29A3C",
  "#D69D73",
  "#A18BCF",
  "#B67E9F",
];
const goalPage = c => c >= 8 ? 100+c : c === 7 ? 15 : c+4;
const pageGoal = n => n >= 108 ? n-100 : n === 15 ? 7 : n>=4 && n<=10 ? n-4 : null;
const goalTitle = c => goalName(s,c);
const goalIcon = c => ({target:Target,book:BookOpen,leaf:Leaf,sparkles:Sparkles,heart:HeartPulse,wallet:Wallet,plane:Plane,code:ShieldCheck,checklist:ListChecks}[s.goals[c]?.icon] || icons[goalPage(c)] || Target);
const goalColor = c => s.goals[c]?.color || colors[c % colors.length] || colors[0];
const goalAccent = c => s.goals[c]?.color || accents[c % accents.length] || accents[0];
const pageTitle = n => pageGoal(n) == null ? pages[n] : goalTitle(pageGoal(n));
const pageIcon = n => pageGoal(n) == null ? icons[n] : goalIcon(pageGoal(n));
const navPages = () => [0,1,2,3,...activeGoals(s).map(g=>goalPage(g.cat)),11,12,13,14];
const preferredCat = () => goalActive(s,pageGoal(page))?pageGoal(page):goalActive(s,filter)?filter:activeGoals(s)[0]?.cat;

const now = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Bangkok" }).format(
    new Date(),
  );
const index = () =>
  days.indexOf(now()) < 0 ? (now() < days[0] ? 0 : 364) : days.indexOf(now());
const uid = () => crypto.randomUUID(),
  num = (n) =>
    has(n)
      ? Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 })
      : "—",
  pct = (n) =>
    has(n) ? num(n >= 100 ? 100 : Math.min(99, Math.round(n))) + "%" : "—",
  baht = (n) => (has(n) ? "฿" + num(n) : "—");
let s,
  i = 165,
  page = 0,
  tab = 0,
  view = 1,
  filter = -1,
  statusFilter = "all",
  pop = "",
  modal = null,
  collapsed = false,
  mobile = false,
  refresh,
  mode = true,
  error = "",
  saving = false,
  revision = 0,
  home = index(),
  en = false,
  dark = false,
  appearance = {...defaultTheme},
  banner = {...defaultBanner}, bannerUrl = "", bannerSaving = false, bannerError = "";
let db = () => "life-os-site-demo-2027-v1";
try {
  en = localStorage.getItem("life-os-site-demo-language") !== "th";
  dark = localStorage.getItem("life-os-site-demo-dark") === "1";
  appearance = loadTheme(localStorage);
} catch {}
const L = (x) =>
  typeof x === "string" && x.includes("|") ? x.split("|")[en ? 1 : 0] : x;
const loc = () => (en ? "en-GB" : "th-TH-u-ca-gregory");
const fmt = (j, opts = { day: "numeric", month: "short" }) =>
  days[j]
    ? new Date(days[j] + "T12:00:00Z").toLocaleDateString(loc(), {
        ...opts,
        timeZone: "Asia/Bangkok",
      })
    : "—";
const mname = (m, long = false) =>
  fmt(
    dates.find((j) => month(j) === m),
    { month: long ? "long" : "short" },
  );
const label = (r) => {
  if (!r.custom && r.id?.startsWith("monthly-savings-")) {
    const amount = baht(s.goals[4].target);
    return en
      ? "Save " + amount + " and record actual amount"
      : "ออม " + amount + " และบันทึกยอดจริง";
  }
  return r.custom ? r.title : L(r.title);
};
const within =
  (a, k = "date") =>
  (r) =>
    a.includes(days.indexOf(r[k]));
const mr = (m = month(i)) => dates.filter((j) => month(j) === m),
  wr = () => dates.filter((j) => week(j) === week(i));
const go = (
  n,
  t = n === 3 || n === 10
    ? quarter(i)
    : n === 5
      ? month(i) < 4
        ? 0
        : month(i) < 9
          ? 1
          : 2
      : 0,
) => {
  page = n;
  tab = t;
  mobile = false;
  modal = null;
  pop = "";
  window.scrollTo(0, 0);
  refresh();
};
const jump = (j) => {
  if (days[j]) {
    i = j;
    refresh();
  }
};
const todayTasks = () => visibleTasks(s).filter((t) => t.date === days[i]);
const edit = (kind, row = {}, extra = {}) => {
  if (["task","milestone"].includes(kind) && preferredCat()==null) { go(3); return alert(L("เพิ่มเป้าหมายก่อน|Create a goal first")); }
  if (!row.id && kind === "money" && !row.date)
    row = { ...row, date: days[mr()[0]] };
  pop = "";
  modal = {
    kind,
    row: {
      date: days[i],
      group: String(tab),
      status: "open",
      priority: "primary",
      cat: kind === "habit" && pageGoal(page)==null ? undefined : preferredCat(),
      ...(kind === "book" ? { bookStatus: "wishlist", format: "paper" } : {}),
      ...row,
    },
    ...extra,
  };
  refresh();
};
function save(next = s) {
  s = { ...next };
  modal = null;
  saving = true;
  let v = ++revision;
  refresh();
  set(db(), s)
    .then(() => {
      if (v === revision) {
        saving = false;
        error = "";
        refresh();
      }
    })
    .catch(() => {
      saving = false;
      error =
        "บันทึกไม่ได้ กรุณาสำรอง JSON ก่อนออก|Storage failed. Export JSON before leaving.";
      refresh();
    });
}
function change(key, row) {
  save({ ...s, [key]: s[key].map((a) => (a.id === row.id ? row : a)) });
}
function bucket(k) {
  return (
    { task: "tasks", habit: "habits", milestone: "milestones" }[k] || "records"
  );
}
function remove(k, r) {
  if (k === "debt" && s.records.some((x) => x.account === r.id))
    return alert(L("ลบรายการชำระก่อน|Remove linked payments first"));
  if (confirm(L("ลบรายการนี้หรือไม่|Delete this entry?"))) {
    let b = bucket(k);
    save({ ...s, [b]: s[b].filter((x) => x.id !== r.id) });
  }
}
function submit(k, r, extra) {
  if (
    (k === "goal" || k === "task" || k === "habit" || k === "milestone") &&
    r.title !== extra.original
  )
    r.custom = true;
  if (r.end && r.end < (r.start || r.date) && k !== "plan")
    return alert(L("ตรวจสอบวันที่สิ้นสุด|Check the end date"));
  if (k === "goal") {
    if (!r.title?.trim() || !Number.isFinite(+r.weight) || +r.weight<0) return alert(L("ตรวจสอบชื่อและน้ำหนักเป้าหมาย|Check the goal name and weight"));
    if (r.cat>=8 && !Object.hasOwn(goalTypes,r.type)) return alert(L("เลือกรูปแบบ|Select a tracking type"));
    if (r.cat>=8 && ["numeric","habit"].includes(r.type) && !(+r.target>0)) return alert(L("เป้าหมายต้องมากกว่า 0|Target must be positive"));
    if (r.cat>=s.goals.length) return save(createGoal(s,{...r,title:r.title.trim()}));
    let a = [...s.goals]; a[r.cat] = {...s.goals[r.cat],...r,title:r.title.trim()};
    return save({ ...s, goals:a });
  }
  if (["task","milestone","goalProgress","goalNote"].includes(k) && !goalActive(s,r.cat)) return alert(L("เลือกเป้าหมายที่ใช้งานอยู่|Choose an active goal"));
  if (k === "goalProgress" && (!has(r.value) || !Number.isFinite(+r.value) || +r.value<0 || (s.goals[r.cat].type==="percentage" && +r.value>100))) return alert(L("ตรวจสอบค่าความคืบหน้า|Check the progress value"));
  if (k === "prefs") return save({ ...s, prefs: { ...s.prefs, ...r } });
  if (k === "plan") return save({ ...s, plans: { ...s.plans, [tab]: r } });
  if (k === "period") {
    let tasks = s.tasks.map((t) =>
      goalActive(s,t.cat) && t.date >= r.date && t.date <= r.end && t.status !== "done"
        ? r.mode === "light" && t.priority !== "optional"
          ? { ...t, minutes: Math.min(5, t.minutes || 5) }
          : { ...t, status: "rest" }
        : t,
    );
    if (
      confirm(L("ปรับงานในช่วงนี้หรือไม่|Apply this change to tasks in this range?"))
    )
      save({ ...s, tasks });
    return;
  }
  if (k === "debt" && r.id) {
    let paid = s.records.filter((x) => x.account === r.id);
    if (paid.some((x) => x.date < r.date) || sum(paid, "paid") > r.balance)
      return alert(L("ตรวจสอบรายการชำระก่อนแก้ไข|Check existing payments first"));
  }
  if (
    k === "trip" &&
    r.confirmed &&
    (!has(r.fund) || !r.budget || +r.budget > +r.fund) &&
    !confirm(
      L(
        "งบยังไม่ครบ ยืนยันแผนต่อหรือไม่|The budget is not fully funded. Confirm anyway?",
      ),
    )
  )
    return;
  if (k === "payment") {
    let debt = s.records.find((x) => x.id === r.account);
    if (
      !debt ||
      r.date < debt.date ||
      +r.paid +
        sum(
          s.records.filter((x) => x.id !== r.id && x.account === r.account),
          "paid",
        ) >
        debt.balance
    )
      return alert(
        L("ตรวจสอบวันที่และยอดเงินต้น|Check payment date and principal amount"),
      );
  }
  if (k === "money") r.date = r.date.slice(0, 7) + "-01";
  if (
    k === "money" &&
    s.records.some(
      (x) =>
        x.kind === k &&
        x.id !== r.id &&
        x.date.slice(0, 7) === r.date.slice(0, 7),
    )
  )
    return alert(
      L(
        "มีข้อมูลเดือนนี้แล้ว โปรดแก้ไขรายการเดิม|Edit the existing budget for this month",
      ),
    );
  let b = bucket(k);
  if (r.id) return change(b, r);
  let list = [r.date];
  if (k === "task" && r.repeat && r.repeat !== "once") {
    let a = days.indexOf(r.date);
    list = days.filter(
      (d, j) =>
        j >= a &&
        d <= (r.end || days[364]) &&
        (r.repeat === "daily" ||
          (r.repeat === "monthend"
            ? monthEnd(j)
            : r.repeat === "weekly"
              ? dow(j) === dow(a)
              : r.weekdays?.includes(dow(j)))),
    );
    if (!list.length) return alert(L("เลือกวัน|Choose weekdays"));
  }
  save({
    ...s,
    [b]: [...s[b], ...list.map((date) => ({ ...r, id: uid(), kind: k, date }))],
  });
}
function download(name, content, type = "application/json") {
  let a = document.createElement("a");
  a.download = name;
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function fileLink(f) {
  if (!f?.data?.startsWith("data:")) return null;
  return (
    <div className="file">
      {/^data:image\/(png|jpeg|webp|gif);/.test(f.data) && (
        <img src={f.data} alt="" />
      )}
      {f.data.startsWith("data:audio/") && <audio controls src={f.data} />}
      <a download={f.name} href={f.data}>
        ↓ {f.name}
      </a>
    </div>
  );
}
function Editor() {
  let { kind: k, row } = modal,
    [r, R] = useState(row),
    [busy, B] = useState(false);
  let upd = (key, x) =>
    R((a) => ({
      ...a,
      [key]: x,
      ...(key === "group" ? { skill: "", topic: "" } : {}),
    }));
  let close = () => {
    modal = null;
    refresh();
  };
  return (
    <div
      className="overlay"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <form
        className={"panel sheet " + (k === "task" ? "task-sheet" : "")}
        onSubmit={(e) => {
          e.preventDefault();
          submit(k, r, { original: row.title });
        }}
      >
        <div className="line">
          <h2>{L(kinds[k])}</h2>
          <button type="button" onClick={close}>
            <X />
          </button>
        </div>
        {k === "task" && r.prefix && <b>{L(r.prefix)}</b>}
        {schema(k, r, s).map(([key, l, type = "text", required, max]) => {
          let v = r[key] ?? "",
            p = {
              required,
              value: key === "title" && !r.custom && v === row.title ? L(v) : v,
              onChange: (e) =>
                upd(
                  key,
                  type === "number" || key === "cat"
                    ? e.target.value === ""
                      ? ""
                      : +e.target.value
                    : e.target.value,
                ),
            };
          if (
            (key === "weekdays" && r.repeat !== "select") ||
            (k === "task" &&
              key === "end" &&
              (!r.repeat || r.repeat === "once"))
          )
            return null;
          return (
            <div className={"field field-" + key} key={key}>
              {type === "check" ? (
                <label>
                  <input
                    type="checkbox"
                    checked={!!v}
                    onChange={() => upd(key, !v)}
                  />
                  {L(l)}
                </label>
              ) : (
                <>
                  <label>
                    {L(l)}
                    {required ? " *" : ""}
                  </label>
                  {type === "area" ? (
                    <textarea {...p} />
                  ) : type === "days" ? (
                    <div className="flex flex-wrap">
                      {dates.slice(3, 10).map((j, n) => (
                        <label key={j}>
                          <input
                            type="checkbox"
                            checked={!!v.includes(n)}
                            onChange={() =>
                              upd(
                                key,
                                v.includes(n)
                                  ? v.filter((a) => a !== n)
                                  : [...v, n],
                              )
                            }
                          />
                          {fmt(j, { weekday: "short" })}
                        </label>
                      ))}
                    </div>
                  ) : ["file", "audio", "image"].includes(type) ? (
                    <>
                      <input
                        type="file"
                        accept={type === "file" ? undefined : type + "/*"}
                        onChange={(e) => {
                          let f = e.target.files[0];
                          if (!f) return;
                          let reader = new FileReader();
                          B(true);
                          reader.onload = () => {
                            upd(key, { name: f.name, data: reader.result });
                            B(false);
                          };
                          reader.onerror = () => {
                            B(false);
                            alert("File error");
                          };
                          reader.readAsDataURL(f);
                        }}
                      />
                      {fileLink(v)}
                      {v && (
                        <button type="button" onClick={() => upd(key, null)}>
                          × {L("นำออก|Remove")}
                        </button>
                      )}
                    </>
                  ) : typeof type === "object" ? (
                    <select {...p}>
                      <option value="">—</option>
                      {Object.entries(type).map(([n, x]) => (
                        <option key={n} value={n}>
                          {L(x)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      {...p}
                      type={type}
                      min={
                        type === "date"
                          ? days[0]
                          : ["energy", "target", "credit"].includes(key)
                            ? 1
                            : 0
                      }
                      max={type === "date" ? days[364] : max}
                      step={type === "number" ? "any" : undefined}
                    />
                  )}
                </>
              )}
              {key === "fund" && (
                <p>
                  {L("ความพร้อมด้านงบ|Budget readiness")} ·{" "}
                  {pct(has(r.fund) ? rate(r.fund, r.budget) : null)}
                </p>
              )}
            </div>
          );
        })}
        <div className="line footer">
          {row.id && !["goal", "plan", "prefs"].includes(k) && (
            <button type="button" onClick={() => remove(k, r)}>
              <Trash2 />
              {L("ลบ|Delete")}
            </button>
          )}
          <button disabled={busy} className="primary">
            <Check />
            {L("บันทึก|Save")}
          </button>
        </div>
      </form>
    </div>
  );
}
function Ring({ p, size = 62, color = "var(--lavender)" }) {
  return (
    <div
      className="ringbox"
      style={{ width: size, height: size, fontSize: size * 0.23 }}
    >
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="44" />
        <circle
          cx="50"
          cy="50"
          r="44"
          style={{ stroke: color, strokeDasharray: (p || 0) * 2.765 + " 277" }}
        />
      </svg>
      {pct(p)}
    </div>
  );
}
function BarLine({ p, color = "var(--lavender)" }) {
  return (
    <div className="track">
      <div style={{ width: (p || 0) + "%", background: color }} />
    </div>
  );
}
function Chart({ title, data, bar = false, target, color = "var(--theme-accent)" }) {
  let C = bar ? BarChart : LineChart,
    A = bar ? Bar : Line;
  return (
    <section>
      <h3>{L(title)}</h3>
      <ResponsiveContainer width="100%" height={190}>
        <C data={data} margin={{ top: 12, right: 12 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey="name" fontSize={11} tickLine={false} />
          <YAxis
            width={52}
            fontSize={11}
            domain={[0, (n) => Math.max(n || 0, target || 1)]}
          />
          <Tooltip
            contentStyle={{ background: "var(--paper)", borderRadius: 12 }}
            formatter={(x) => [num(x), L(title)]}
          />
          {target && (
            <ReferenceLine y={target} stroke="var(--theme-accent)" strokeDasharray="5 4" />
          )}
          <A
            type="monotone"
            strokeWidth={2.5}
            dataKey="v"
            stroke={color}
            fill={color}
            radius={5}
          />
        </C>
      </ResponsiveContainer>
    </section>
  );
}
function Stats({ items }) {
  return (
    <div className="stats">
      {items.map(([l, v, p], n) => (
        <section key={n}>
          <small>{L(l)}</small>
          <h2>{v}</h2>
          {has(p) && <BarLine p={p} />}
        </section>
      ))}
    </div>
  );
}
function Tabs({
  items,
  value = tab,
  select = (n) => {
    tab = n;
    refresh();
  },
}) {
  return (
    <div className="tabs">
      {items.map((l, n) => (
        <button
          key={n}
          className={value === n ? "selected" : ""}
          onClick={() => select(n)}
        >
          {L(l)}
        </button>
      ))}
    </div>
  );
}
function Add({ k, row, text }) {
  return (
    <button
      className={k === "task" ? "primary" : "soft"}
      onClick={() => edit(k, row)}
    >
      <Plus />
      {L(text || kinds[k])}
    </button>
  );
}
function Box({ title, right, children }) {
  return (
    <section>
      <div className="line">
        <h3>{L(title)}</h3>
        {right}
      </div>
      {children}
    </section>
  );
}
function Badge({ c }) {
  let I = goalIcon(c);
  return (
    <span className="badge" style={{ "--c": goalColor(c) }}>
      <I />
    </span>
  );
}
function Empty() {
  return <p className="empty">{L("ยังไม่มีข้อมูล|No entries yet")}</p>;
}
function TaskMenu({ t }) {
  const [open, O] = useState(false);
  return (
    <div className="taskmenu">
      <button
        className="iconbtn"
        aria-label={L("ตัวเลือกงาน|Task options")}
        onClick={() => O(!open)}
      >
        <MoreHorizontal />
      </button>
      {open && (
        <div className="menu-panel task-pop">
          <button
            onClick={() => {
              O(false);
              edit("task", t);
            }}
          >
            <Pencil />
            {L("แก้ไข / เลื่อนวัน|Edit / reschedule")}
          </button>
          <button
            onClick={() => {
              O(false);
              change("tasks", {
                ...t,
                status: t.status === "rest" ? "open" : "rest",
              });
            }}
          >
            <Moon />
            {L(t.status === "rest" ? "กลับมาทำ|Resume" : "วันพัก|Rest")}
          </button>
          <button
            onClick={() => {
              O(false);
              change("tasks", { ...t, status: "later" });
            }}
          >
            <Clock3 />
            {L("เลื่อนไว้ก่อน|Defer")}
          </button>
        </div>
      )}
    </div>
  );
}
function TaskList({ list = todayTasks(), limit = 100 }) {
  let [more, setMore] = useState(false);
  return (
    <>
      {!list.length && <Empty />}
      {list.slice(0, more ? undefined : limit).map((t) => (
        <div
          key={t.id}
          className={"task taskrow " + t.status}
          draggable
          onDragStart={(e) => {
            e.dataTransfer.setData("text/plain", t.id);
            e.dataTransfer.effectAllowed = "move";
          }}
          style={{ "--c": goalColor(t.cat) }}
        >
          <button
            aria-label={L("ทำเสร็จ|Complete")}
            aria-pressed={t.status === "done"}
            className="tick"
            onClick={() =>
              change("tasks", {
                ...t,
                status: t.status === "done" ? "open" : "done",
              })
            }
          >
            {t.status === "done" && <Check />}
          </button>
          <button className="grow" onClick={() => edit("task", t)}>
            <span>
              {t.prefix ? L(t.prefix) + " · " : ""}
              {label(t)}
            </span>
            <small>
              {t.time ? t.time + " · " : ""}
              {fmt(days.indexOf(t.date)) + " · "}
              {L(
                {
                  primary: "งานหลัก|Primary",
                  optional: "งานเสริม|Optional",
                  high: "ด่วน|High",
                }[t.priority],
              )}{" "}
              · {num(t.minutes)} {L("นาที|min")}
              {t.repeat === "monthend"
                ? " · " + L("รายเดือน · สิ้นเดือน|Monthly · month end")
                : ""}
              {t.status !== "open" ? " · " + L(statuses[t.status]) : ""}
            </small>
          </button>
          <button
            className="tag"
            style={{ "--c": goalColor(t.cat) }}
            onClick={() => go(goalPage(t.cat))}
          >
            {L(goalTitle(t.cat))}
          </button>
          <TaskMenu t={t} />
        </div>
      ))}
      {list.length > limit && (
        <button onClick={() => setMore(!more)}>
          {more ? "−" : "+ " + (list.length - limit)}
        </button>
      )}
    </>
  );
}
function newGoal(){
  edit("goal",{cat:s.goals.length,title:"",aim:"",custom:true,target:10,weight:1,type:"numeric",color:"#DED8FA",icon:"target"});
}
function updateGoalState(next,c){
  if (!goalActive(next,c) && pageGoal(page)===c) { page=3; tab=quarter(i); }
  if (!goalActive(next,filter)) filter=-1;
  save(next);
}
function GoalManager(){
  const goals=activeGoals(s), archived=s.goals.filter(g=>g.archived&&!g.deleted);
  const trash=g=>{if(confirm(L("ลบเป้าหมายและงาน หมุดหมาย นิสัย และบันทึกที่เกี่ยวข้องอย่างถาวรหรือไม่?|Permanently delete this goal and its related tasks, milestones, habits and records? Export a backup first if needed."))) updateGoalState(deleteGoal(s,g.cat),g.cat);};
  return <Box title="จัดการเป้าหมาย|Manage life areas" right={<button className="primary" onClick={newGoal}><Plus/>{L("เพิ่มเป้าหมาย|Add goal")}</button>}>
    {!goals.length&&<p>{L("ยังไม่มีเป้าหมาย เพิ่มเป้าหมายแรกของคุณ|No active goals. Add your first goal.")}</p>}
    <div className="goal-management">{goals.map((g,n)=><div key={g.cat} className="goal-management-row">
      <Badge c={g.cat}/><button className="grow goalname" onClick={()=>go(goalPage(g.cat))}>{label(g)}</button>
      <span className="goal-actions">
        <button disabled={n===0} title={L("เลื่อนขึ้น|Move up")} aria-label={L("เลื่อนขึ้น|Move up")} onClick={()=>save(moveGoal(s,g.cat,-1))}>↑</button>
        <button disabled={n===goals.length-1} title={L("เลื่อนลง|Move down")} aria-label={L("เลื่อนลง|Move down")} onClick={()=>save(moveGoal(s,g.cat,1))}>↓</button>
        <button onClick={()=>edit("goal",g)}><Pencil/>{L("แก้ไข|Edit")}</button>
        <button onClick={()=>updateGoalState(archiveGoal(s,g.cat),g.cat)}>{L("ซ่อน|Archive")}</button>
        <button className="danger-text" onClick={()=>trash(g)}><Trash2/>{L("ลบ|Delete")}</button>
      </span>
    </div>)}</div>
    {archived.length>0&&<details className="archived-goals"><summary>{L("เป้าหมายที่ซ่อน|Archived goals")} ({archived.length})</summary>{archived.map(g=><div className="goal-management-row" key={g.cat}><Badge c={g.cat}/><span className="grow">{label(g)}</span><button onClick={()=>save(archiveGoal(s,g.cat,false))}>{L("คืนค่า|Restore")}</button><button className="danger-text" onClick={()=>trash(g)}><Trash2/>{L("ลบ|Delete")}</button></div>)}</details>}
  </Box>
}
function CustomHub({cat}){
  const g=s.goals[cat], value=outcomes(s,i)[cat];
  if(!goalActive(s,cat))return <GoalManager/>;
  const tasks=visibleTasks(s).filter(t=>t.cat===cat);
  const milestones=visibleMilestones(s).filter(t=>t.cat===cat);
  const logs=visibleRecords(s).filter(r=>r.cat===cat&&r.kind==="goalProgress").sort((a,b)=>b.date.localeCompare(a.date));
  return <>
    <section className="line"><div><h2>{label(g)}</h2><p>{g.aim}</p><small>{L(goalTypes[g.type])}</small></div><button onClick={()=>edit("goal",g)}><Pencil/>{L("แก้ไขเป้าหมาย|Edit goal")}</button></section>
    <section className="line wrap"><Ring p={value} size={90} color={goalAccent(cat)}/><div className="grow"><h3>{L("ความคืบหน้า|Progress")}</h3><strong>{pct(value)}</strong><BarLine p={value} color={goalColor(cat)}/></div>
      {["numeric","percentage"].includes(g.type)&&<button className="primary" onClick={()=>edit("goalProgress",{cat})}><Plus/>{L("บันทึกความคืบหน้า|Log progress")}</button>}
    </section>
    {["numeric","percentage"].includes(g.type)&&<Box title="ประวัติความคืบหน้า|Progress history"><Chart title="ความคืบหน้า|Progress" data={[...logs].reverse().map(r=>({name:fmt(days.indexOf(r.date)),v:r.value}))} target={g.type==="percentage"?100:g.target}/><Records k="goalProgress" list={logs} add={false}/></Box>}
    {g.type==="habit"&&<Box title="นิสัยประจำวัน|Daily habits" right={<Add k="habit" row={{cat}}/>}><Habits compact cat={cat}/>{!visibleHabits(s).some(h=>habitCat(h)===cat)&&<Empty/>}</Box>}
    <Box title="งาน|Tasks" right={<Add k="task" row={{cat}}/>}><TaskList list={tasks} limit={20}/></Box>
    <Box title="หมุดหมาย|Milestones" right={<Add k="milestone" row={{cat}}/>}><Milestones list={milestones}/></Box>
    <Box title="บันทึก|Notes" right={<Add k="goalNote" row={{cat}}/>}><Records k="goalNote" list={visibleRecords(s).filter(r=>r.kind==="goalNote"&&r.cat===cat)} add={false}/></Box>
  </>
}
function GoalCards() {
  const values = outcomes(s, i);
  return (
    <div className="goalgrid">
      {activeGoals(s).map((g) => {
        const c=g.cat;
        let p = values[c],
          a = taskRate(visibleTasks(s).filter((t) => t.cat === c && t.date <= days[i]));
        return (
          <section
            key={c}
            className="goalcard"
            style={{ "--c": goalColor(c), "--accent": goalAccent(c) }}
          >
            <div className="goalcard-main">
              <Badge c={c} />
              <div className="goalcard-copy">
                <button className="goalname" onClick={() => go(goalPage(c))}>
                  {label(g)}
                </button>
                <small title={g.aim ? L(g.aim) : undefined}>
                  {g.aim
                    ? L(g.aim)
                    : [
                        L("ฝึกทักษะสร้างสรรค์|Creative practice"),
                        L("Plan · Build · Share|Plan · Build · Share"),
                        L("การเขียน · การนำเสนอ|Writing · Presenting"),
                        L("สุขภาพและความแข็งแรง|Wellness & fitness"),
                        baht(g.target) + " / " + L("เดือน|month"),
                        L("ธรรมชาติ · เมือง|Nature · City"),
                        num(g.target) + " h",
                        num(g.target) + " " + L("เล่ม / ปี|books / year"),
                      ][c] || (g.type==="numeric" ? num(g.target)+" "+(g.unit||"") : L(goalTypes[g.type]||"เป้าหมาย|Goal"))}
                </small>
              </div>
              <Ring p={p} size={50} color={goalAccent(c)} />
            </div>
            <div className="goalcard-footer">
              <small>
                {L("ทำงานตามแผน|Actions")} {pct(a)}
              </small>
              <button
                className="goal-edit"
                aria-label={L("แก้ไขเป้าหมาย|Edit goal")}
                onClick={() => edit("goal", g)}
              >
                <Pencil />
              </button>
            </div>
          </section>
        );
      })}
    </div>
  );
}
function Milestones({ list, limit = 100 }) {
  return (
    <>
      {!list.length && <Empty />}
      {list.slice(0, limit).map((r) => (
        <div className="task" key={r.id}>
          <Badge c={r.cat} />
          <button className="grow" onClick={() => edit("milestone", r)}>
            {label(r)}
            <small>{fmt(days.indexOf(r.date))}</small>
          </button>
          <button
            className={"tick " + (r.done ? "checked" : "")}
            onClick={() => change("milestones", { ...r, done: !r.done })}
          >
            {r.done && <Check />}
          </button>
        </div>
      ))}
    </>
  );
}
function Habits({ compact = false, cat }) {
  let a = visibleHabits(s).filter(h=>!h.archive&&(cat==null||habitCat(h)===cat));
  return (
    <>
      {a.map((h) => {
        let k = h.id + "-" + i,
          v = s.log[k] || 0;
        return (
          <div key={k} className="task">
            <button className="grow" onClick={() => edit("habit", h)}>
              {label(h)}
            </button>
            <select
              style={{ width: "auto" }}
              value={v}
              onChange={(e) =>
                save({ ...s, log: { ...s.log, [k]: +e.target.value } })
              }
            >
              {[
                "ยังไม่บันทึก|Not logged",
                "✓ สำเร็จ|✓ Done",
                "พลาด|Missed",
                "พัก|Rest",
              ].map((x, n) => (
                <option key={n} value={n}>
                  {L(x)}
                </option>
              ))}
            </select>
            {!compact && (
              <button
                onClick={() => change("habits", { ...h, archive: !h.archive })}
              >
                {L(h.archive ? "คืนค่า|Restore" : "เก็บ|Archive")}
              </button>
            )}
          </div>
        );
      })}
    </>
  );
}
function trends() {
  let f = money(s, i);
  return (
    <div className="two">
      <Chart
        title="งานสำเร็จรายเดือน (%)|Monthly actions (%)"
        data={f.monthly.map((_, m) => ({
          name: mname(m),
          v: taskRate(
            visibleTasks(s).filter((t) => t.date <= days[i] && within(mr(m))(t)),
          ),
        }))}
      />
      {goalActive(s,4) && <Chart
        bar
        title="เงินออมรายเดือน (฿)|Monthly savings (฿)"
        color="#F9D98B"
        target={s.goals[4].target}
        data={f.monthly.map((r, m) => ({ name: mname(m), v: r.saved ?? null }))}
      />}
    </div>
  );
}
function NextEvents({ j }) {
  let events = visibleRecords(s).filter(
    (x) =>
      x.due === days[j] &&
      !x.done &&
      (filter < 0 || filter === (x.kind === "exam" ? 1 : 0)),
  );
  return events.map((r) => (
    <button key={r.id} className="soft" onClick={() => edit(r.kind, r)}>
      <Flag />
      {r.title || certs[r.group]}
    </button>
  ));
}
const presetImage = src => src ? import.meta.env.BASE_URL+src : "";
function selectedBannerImage(){
  return banner.id==="custom"?bannerUrl:presetImage(bannerPresets.find(p=>p.id===banner.id)?.src);
}
function setBannerMemory(next){
  const old=bannerUrl, oldImage=banner.image;
  banner=normalizeBanner(next);
  if(oldImage!==banner.image){
    bannerUrl=banner.image?URL.createObjectURL(banner.image):"";
    if(old)URL.revokeObjectURL(old);
  }else if(banner.image&&!bannerUrl)bannerUrl=URL.createObjectURL(banner.image);
}
async function persistBanner(value){
  if(bannerSaving)return;
  bannerSaving=true;bannerError="";refresh();
  try{const next=normalizeBanner(value);await set(BANNER_STORAGE_KEY,next);setBannerMemory(next);}
  catch{bannerError=L("ไม่สามารถบันทึกรูปในเบราว์เซอร์ได้ โปรดตรวจสอบพื้นที่จัดเก็บ|Could not save the banner. Check your browser storage.");}
  finally{bannerSaving=false;refresh();}
}
async function uploadBanner(event){
  const file=event.target.files?.[0];event.target.value="";
  if(!file||bannerSaving)return;
  bannerSaving=true;bannerError="";refresh();
  try{
    const image=await optimizeBanner(file);
    const next=normalizeBanner({...banner,id:"custom",image,imageName:file.name,position:"center"});
    await set(BANNER_STORAGE_KEY,next);setBannerMemory(next);
  }catch(e){
    bannerError=e.message==="type"?L("รองรับ JPG, PNG และ WebP เท่านั้น|Choose a JPG, PNG or WebP image."):e.message==="size"?L("รูปต้องไม่เกิน 10 MB หรือไม่สามารถลดขนาดได้|Choose an image under 10 MB that can be optimized."):L("ไม่สามารถเปิดหรือบันทึกรูปนี้ได้|Could not read or save this image. Please check browser storage.");
  }finally{bannerSaving=false;refresh();}
}
function jumpToBannerSettings(){
  go(14);
  requestAnimationFrame(()=>document.getElementById("banner-settings")?.scrollIntoView({behavior:"smooth",block:"start"}));
}
function Dashboard() {
  let today = todayTasks(),
    primary =
      today.find(
        (t) =>
          t.status !== "done" &&
          t.status !== "rest" &&
          t.priority !== "optional",
      ) || today.find((t) => t.status === "open"),
    d = taskRate(today),
    a = visibleTasks(s).filter((t) => t.date <= days[i]),
    w = taskRate(visibleTasks(s).filter(within(wr()))),
    m = visibleMilestones(s).filter(within(mr())),
    mp = rate(m.filter((x) => x.done).length, m.length),
    h = consistency(s, dates.slice(0, i + 1));
  const result = outcomes(s,i);
  const yearProgress = weightedProgress(s,result);
  let events = visibleRecords(s)
    .filter((r) => r.due >= days[i] && !r.done)
    .sort((a, b) => a.due.localeCompare(b.due));
  return (
    <>
      <div className="hero" data-banner={banner.id} style={{backgroundImage:selectedBannerImage()?'url("'+selectedBannerImage()+'")':"none",backgroundPosition:"center "+banner.position}}>
        <button className="banner-edit" onClick={jumpToBannerSettings} title={L("เปลี่ยนรูปแบนเนอร์|Change banner image")} aria-label={L("เปลี่ยนรูปแบนเนอร์|Change banner image")}><Pencil/></button>
        <div className="heroText">
          <div className="eyebrow">
            <Sun />
            {fmt(i, {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>
          <h1>{L("สวัสดี ปี 2027|Hello, 2027")}</h1>
          <p className="hero-day">
            {L("วันที่|Day")} {i + 1} {L("จาก|of")} 365 ·{" "}
            {today.filter((t) => !["done", "rest"].includes(t.status)).length}{" "}
            {L("งานที่เหลือวันนี้|tasks remaining today")}
          </p>
          <button className="primary" onClick={() => go(1)}>
            {L("โฟกัสวันนี้|Today’s focus")} <ArrowRight />
          </button>
        </div>
        <div className="daycount">
          {364 - i} {L("วันในปีที่เหลือ|days left in 2027")}
        </div>
      </div>
      <div className="metrics dashboard-metrics">
        {[
          [
            "ความสำเร็จของปี|Year progress",
            yearProgress,
            "งานสะสม|Overall actions",
            taskRate(a),
            Target,
            13,
          ],
          [
            "โฟกัสวันนี้|Today’s focus",
            d,
            "งานสัปดาห์นี้|Weekly tasks",
            w,
            ListChecks,
            1,
          ],
          [
            "ความสม่ำเสมอ|Consistency",
            h,
            "หมุดหมายเดือนนี้|Monthly milestones",
            mp,
            Leaf,
            11,
          ],
        ].map(([name, p, sub, val, I, dest], n) => (
          <button
            key={name}
            style={{ "--c": "var(--theme-pastel)" }}
            onClick={() => go(dest)}
          >
            <div className="metric-icon">
              <I />
            </div>
            <div className="metric-copy">
              <small>{L(name)}</small>
              <strong>{pct(p)}</strong>
              <small className="metric-detail">
                {L(sub)} · {pct(val)}
              </small>
            </div>
            <Ring
              p={p}
              size={48}
              color="var(--theme-accent)"
            />
          </button>
        ))}
      </div>
      <div className="line goals-heading">
        <h2>{L("เป้าหมายของฉัน|My goals")}</h2>
        <button className="soft" onClick={() => go(3)}>
          {L("ดูทั้งหมด|View all")}
        </button>
      </div>
      <GoalCards />
      <div className="mainpair">
        <Box
          title="งานวันนี้|Today’s tasks"
          right={<Add k="task" text="เพิ่มงาน|Add task" />}
        >
          <div className="line">
            <small>
              {today.filter((t) => t.status === "done").length} /{" "}
              {today.filter((t) => t.status !== "rest").length}{" "}
              {L("เสร็จแล้ว|completed")}
            </small>
            <b>{pct(d)}</b>
          </div>
          <BarLine p={d} />
          <TaskList
            list={
              primary
                ? [primary, ...today.filter((x) => x.id !== primary.id)]
                : today
            }
            limit={12}
          />
        </Box>
        <div className="sidecards">
          <Box
            title={mname(month(i), true) + " 2027"}
            right={
              <button onClick={() => go(2)} aria-label="Calendar">
                <CalendarDays />
              </button>
            }
          >
            <Grid m={month(i)} mini dashboard />
          </Box>
          <Box
            title="กำลังจะมาถึง|Coming up"
            right={
              <button onClick={() => go(3)}>
                <ArrowUpRight />
              </button>
            }
          >
            {events.slice(0, 2).map((r) => (
              <button
                className="task"
                key={r.id}
                onClick={() => edit(r.kind, r)}
              >
                {fmt(days.indexOf(r.due))} · {r.title || certs[r.group]}
              </button>
            ))}
            <Milestones
              limit={3}
              list={visibleMilestones(s)
                .filter((x) => !x.done && x.date >= days[i])
                .sort((a, b) => a.date.localeCompare(b.date))}
            />
          </Box>
        </div>
      </div>
      {trends()}
      <Box title="ความสำเร็จล่าสุด|Recent achievements">
        {[
          ...a.filter((t) => t.status === "done"),
          ...visibleMilestones(s).filter((r) => r.done && r.date <= days[i]),
        ]
          .sort((a, b) => b.date.localeCompare(a.date))
          .slice(0, 5)
          .map((t) => (
            <p key={t.id}>
              ✓ {label(t)} · {fmt(days.indexOf(t.date))}
            </p>
          ))}
        {!a.some((t) => t.status === "done") &&
          !visibleMilestones(s).some((x) => x.done) && <Empty />}
      </Box>
    </>
  );
}
function Grid({ m, mini = false, habit = false, dashboard = false }) {
  let list = mr(m);
  return (
    <div
      className={"gridcal " + (mini ? "mini" : habit ? "habitcal" : "fullcal")}
    >
      {dates.slice(3, 10).map((j) => (
        <small key={j}>{fmt(j, { weekday: "short" })}</small>
      ))}
      {list.map((j, n) => {
        let a = visibleTasks(s).filter(
            (t) => t.date === days[j] && (dashboard || matches(t)),
          ),
          v = habit ? consistency(s, [j]) : taskRate(a);
        return (
          <div
            key={j}
            className={
              "calcell " +
              (i === j ? "chosen " : "") +
              (j === index() ? "current-day" : "")
            }
            onDragOver={habit ? undefined : allowDrop}
            onDrop={habit ? undefined : (e) => dropTask(e, j)}
            style={{ gridColumn: n ? undefined : dow(j) + 1 }}
          >
            <button
              className="daynum"
              title={fmt(j)}
              onClick={() => {
                jump(j);
                if (!habit) {
                  view = 3;
                  if (dashboard) go(2);
                  else refresh();
                }
              }}
            >
              {n + 1}
              {habit && <small>{pct(v)}</small>}
              {!habit &&
                visibleRecords(s).some((x) => x.due === days[j] && !x.done) && (
                  <span className="deadline">•</span>
                )}
              {mini && (
                <div className="dots">
                  {a.slice(0, 7).map((t) => (
                    <i
                      key={t.id}
                      style={{
                        background: goalAccent(t.cat),
                        opacity: t.status === "done" ? 0.35 : 1,
                      }}
                    />
                  ))}
                </div>
              )}
            </button>
            {!mini && !habit && (
              <div className="events">
                {a.slice(0, 7).map((t) => (
                  <EventCard key={t.id} t={t} />
                ))}
                {a.length > 7 && (
                  <button
                    className="moreevents"
                    onClick={() => {
                      jump(j);
                      view = 3;
                      refresh();
                    }}
                  >
                    +{a.length - 7}
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
function matches(t) {
  return (
    (filter < 0 || t.cat === filter) &&
    (statusFilter === "all" || t.status === statusFilter)
  );
}
function allowDrop(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
}
function dropTask(e, j) {
  e.preventDefault();
  const id = e.dataTransfer.getData("text/plain"),
    t = s.tasks.find((t) => t.id === id);
  if (t && days[j] !== t.date && days[j])
    change("tasks", { ...t, date: days[j] });
}
function EventCard({ t }) {
  return (
    <button
      className={"event " + t.status}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", t.id);
        e.dataTransfer.effectAllowed = "move";
      }}
      style={{ "--c": goalColor(t.cat) }}
      onClick={() => edit("task", t)}
      title={(t.prefix ? L(t.prefix) + " · " : "") + label(t)}
    >
      {t.status === "done" ? "✓ " : ""}
      {t.time ? t.time + " " : ""}
      {L(goalTitle(t.cat))}
      <span>{label(t)}</span>
    </button>
  );
}
function Calendar() {
  let list = visibleTasks(s).filter(matches);
  function step(n) {
    jump(
      view === 1
        ? mr(month(i) + n)[0]
        : Math.max(0, Math.min(364, i + (view === 2 ? 7 : 1) * n)),
    );
  }
  return (
    <>
      <div className="line wrap">
        <Tabs
          items={["ปี|Year", "เดือน|Month", "สัปดาห์|Week", "วัน|Day"]}
          value={view}
          select={(v) => {
            view = v;
            refresh();
          }}
        />
        <select
          style={{ width: "auto" }}
          value={filter}
          onChange={(e) => {
            filter = +e.target.value;
            refresh();
          }}
        >
          <option value="-1">{L("ทุกเป้าหมาย|All goals")}</option>
          {activeGoals(s).map(g => (
            <option key={g.cat} value={g.cat}>
              {label(g)}
            </option>
          ))}
        </select>
        <select
          aria-label={L("สถานะงาน|Task status")}
          style={{ width: "auto" }}
          value={statusFilter}
          onChange={(e) => {
            statusFilter = e.target.value;
            refresh();
          }}
        >
          <option value="all">{L("ทุกสถานะ|All statuses")}</option>
          {Object.entries(statuses).map(([k, v]) => (
            <option key={k} value={k}>
              {L(v)}
            </option>
          ))}
        </select>
        <button className="primary" onClick={() => edit("task")}>
          <Plus />
          {L("เพิ่มงาน|New task")}
        </button>
        <Add k="period" />
      </div>
      {view !== 0 && (
        <div className="line">
          <button onClick={() => step(-1)}>
            <ChevronLeft />
          </button>
          <h2>
            {view === 1
              ? mname(month(i), true)
              : view === 2
                ? fmt(wr()[0]) + " – " + fmt(wr().at(-1))
                : fmt(i)}
          </h2>
          <button onClick={() => step(1)}>
            <ChevronRight />
          </button>
        </div>
      )}
      {view === 0 ? (
        <div className="year">
          {Array.from({ length: 12 }, (_, m) => (
            <section key={m}>
              <h3>{mname(m, true)}</h3>
              <Grid m={m} mini />
            </section>
          ))}
        </div>
      ) : view === 1 ? (
        <section>
          <Grid m={month(i)} />
        </section>
      ) : view === 2 ? (
        <section className="weekwrap">
          <div className="weekgrid">
            {wr().map((j) => (
              <div
                className={"weekcolumn " + (j === i ? "selectedday" : "")}
                key={j}
                onDragOver={allowDrop}
                onDrop={(e) => dropTask(e, j)}
              >
                <button
                  className="weekhead"
                  onClick={() => {
                    jump(j);
                    view = 3;
                    refresh();
                  }}
                >
                  {fmt(j, { weekday: "short", day: "numeric" })}
                </button>
                <NextEvents j={j} />
                {list
                  .filter((t) => t.date === days[j])
                  .sort((a, b) =>
                    (a.time || "99").localeCompare(b.time || "99"),
                  )
                  .map((t) => (
                    <EventCard key={t.id} t={t} />
                  ))}
                <button
                  className="addday"
                  onClick={() => edit("task", { date: days[j] })}
                >
                  <Plus />
                </button>
              </div>
            ))}
          </div>
        </section>
      ) : (
        [i].map((j) => (
          <Box
            key={j}
            title={fmt(j, { weekday: "long", day: "numeric", month: "short" })}
          >
            <NextEvents j={j} />
            <TaskList
              list={list
                .filter((t) => t.date === days[j])
                .sort((a, b) => (a.time || "99").localeCompare(b.time || "99"))}
            />
          </Box>
        ))
      )}
      <div className="flex flex-wrap gap-3">
        {activeGoals(s).map(g => (
          <small key={g.cat}>
            <i style={{ background: goalColor(g.cat) }} />
            {label(g)}
          </small>
        ))}
      </div>
    </>
  );
}
function Records({ k, group = false, list, add = true }) {
  let a =
    list ||
    visibleRecords(s)
      .filter((x) => x.kind === k && (!group || +x.group === tab))
      .sort((a, b) => b.date.localeCompare(a.date));
  return (
    <Box title={kinds[k]} right={add && <Add k={k} text="เพิ่ม|Add" />}>
      {!a.length && <Empty />}
      {a.map((r) => (
        <div className="record" key={r.id}>
          <div className="line">
            <strong>
              {r.title ||
                fmt(days.indexOf(r.date), { month: "long", day: "numeric" })}
            </strong>
            <button onClick={() => edit(k, r)}>
              <Pencil />
              {L("แก้ไข|Edit")}
            </button>
          </div>
          {schema(k, r, s).map(([key, l, type]) => {
            let v = r[key];
            if (!has(v) || key === "title" || (!r.title && key === "date"))
              return null;
            if (key === "file")
              return <React.Fragment key={key}>{fileLink(v)}</React.Fragment>;
            return (
              <p key={key}>
                <small>{L(l)} </small>
                {typeof type === "object"
                  ? L(type[v]) || "—"
                  : type === "check"
                    ? v
                      ? "✓"
                      : "—"
                    : String(v)}
              </p>
            );
          })}
        </div>
      ))}
    </Box>
  );
}
function Checklist({ items, id }) {
  return (
    <Box
      title="รายการฝึกและทบทวน|Study checklist"
      right={
        <Ring
          size={50}
          p={rate(
            items.filter((_, j) => s.checks[id + j]).length,
            items.length,
          )}
        />
      }
    >
      {items.map((x, j) => (
        <label className="task" key={x}>
          <input
            type="checkbox"
            checked={!!s.checks[id + j]}
            onChange={() =>
              save({
                ...s,
                checks: { ...s.checks, [id + j]: !s.checks[id + j] },
              })
            }
          />
          {L(x)}
        </label>
      ))}
    </Box>
  );
}
function hours(a) {
  return num(sum(a, "minutes") / 60) + " h";
}
function trend(k, key, title, group = false) {
  return (
    <Chart
      title={title}
      color={colors[Math.max(0, page - 4)]}
      data={rows(s, k, i)
        .filter((r) => has(r[key]) && (!group || +r.group === tab))
        .map((r) => ({ name: fmt(days.indexOf(r.date)), v: +r[key] }))}
    />
  );
}
function Hub() {
  let c = page - 4,
    a = rows(s, "course", i),
    f = money(s, i),
    budget = f.monthly.at(-1),
    g = s.goals[c],
    selected = (k) => rows(s, k, i).filter((r) => +r.group === tab),
    exam = selected("exam").at(-1),
    trip = selected("trip").at(-1),
    h = rows(s, "health", i),
    plan = s.plans[tab] || {
      start: ["2027-01-01", "2027-05-01", "2027-10-01"][tab],
      end: ["2027-04-30", "2027-09-30", "2027-12-31"][tab],
    };
  let study = selected("cyber"),
    lang = selected("language"),
    p = outcomes(s, i)[c];
  return (
    <>
      <section className="line">
        <div>
          <h2>{label(g)}</h2>
          <p>{g.aim}</p>
          <small>
            {L("งานตามแผน|Planned actions")}{" "}
            {pct(
              taskRate(visibleTasks(s).filter((t) => t.cat === c && t.date <= days[i])),
            )}{" "}
            · {L("ผลลัพธ์|Outcome")} {pct(p)}
          </small>
        </div>
        <button onClick={() => edit("goal", g)}>
          <Pencil />
          {L("แก้ไขเป้าหมาย|Edit goal")}
        </button>
      </section>
      {c === 0 && (
        <>
          <Stats
            items={[
              ["GPA", num(gpa(a))],
              ["เป้าหมาย|Target", num(g.target)],
              ["เวลาเรียน|Study time", hours(rows(s, "study", i))],
              ["หน่วยกิต|Credits", sum(a, "credit")],
            ]}
          />
          <Chart
            title="GPA สะสม|Cumulative GPA"
            data={a.map((r, j) => ({
              name: r.title,
              v: gpa(a.slice(0, j + 1)),
            }))}
            target={g.target}
          />
          <div className="two">
            <Records k="semester" />
            <Records k="course" />
            <Records k="assignment" />
            <Records k="study" />
          </div>
          {rows(s, "semester").map((r) => (
            <section key={r.id}>
              {r.title} · GPA {num(gpa(a.filter((x) => x.semester === r.id)))}
            </section>
          ))}
        </>
      )}
      {c === 1 && (
        <>
          <Tabs items={certs} />
          <Box
            title={certs[tab]}
            right={
              <button onClick={() => edit("plan", plan)}>
                <Pencil />
                {L("แผนการเรียน|Study plan")}
              </button>
            }
          >
            <p>
              {plan.start} — {plan.end}
            </p>
            <p>
              {plan.objective ||
                L(
                  [
                    "เลือกขอบเขตและวางแผนโปรเจกต์|Define the scope and plan a project",
                    "สร้างต้นแบบและขอความคิดเห็น|Build a prototype and collect feedback",
                    "จัดทำสื่อสาธิตและสรุปบทเรียน|Prepare a demo and summarize lessons",
                  ][tab],
                )}
            </p>
            <p>
              {plan.resource} {plan.note}
            </p>
            <small>
              {L(
                "ข้อมูลเป็นตัวอย่างสมมติ|All records shown are fictional samples.",
              )}
            </small>
            {tab === 1 && (
              <p>
                {L(
                  "ตรวจความพร้อมก่อนแชร์โปรเจกต์|Review readiness before sharing the project.",
                )}
              </p>
            )}
          </Box>
          <Stats
            items={[
              ["เวลาเรียน|Study time", hours(study)],
              [
                "ความพร้อม|Readiness",
                pct(study.filter((x) => has(x.ready)).at(-1)?.ready),
              ],
              ["เสร็จแล้ว|Completed", exam?.result === "pass" ? "✓" : "—"],
              ["ตรวจแล้ว|Reviewed", exam?.certified ? "✓" : "—"],
            ]}
          />
          <div className="two">
            <Checklist id={"cert" + tab + "-"} items={topics[tab]} />
            {trend("cyber", "mock", "คะแนนสอบจำลอง|Practice scores", true)}
            <Records k="cyber" group />
            <Records k="exam" group />
          </div>
        </>
      )}
      {c === 2 && (
        <>
          <Tabs items={langs} />
          <Stats
            items={[
              ["เวลาเรียน|Study time", hours(lang)],
              ["จำนวนครั้ง|Sessions", lang.length],
              [
                "สนทนา|Conversations",
                lang.filter((x) => x.conversation).length,
              ],
            ]}
          />
          <div className="two">
            <Checklist id={"lang" + tab} items={skills[tab]} />
            {trend(
              "language",
              "minutes",
              "เวลาฝึก (นาที)|Practice minutes",
              true,
            )}
            <Records k="language" group />
            <Records k="languageGoal" group />
          </div>
        </>
      )}
      {c === 3 && (
        <>
          <Stats
            items={[
              ["เคลื่อนไหว|Movement", hours(h)],
              ["พักฟื้น|Recovery", h.filter((x) => x.rest).length],
              [
                "เป้าสุขภาพ|Wellness days",
                new Set(h.filter((x) => x.reached).map((x) => x.date)).size +
                  " / " +
                  num(g.target),
              ],
            ]}
          />
          <div className="two">
            {trend("health", "sleep", "เวลานอน|Sleep hours")}
            {trend("health", "energy", "พลังงาน|Energy")}
            {trend("health", "minutes", "การเคลื่อนไหว (นาที)|Active minutes")}
            {trend("health", "kg", "น้ำหนัก (กก.)|Weight (kg)")}
          </div>
          <Records k="health" />
        </>
      )}
      {c === 4 && (
        <>
          <div className="line">
            <h2>{mname(month(i), true)} · THB</h2>
            <button className="primary" onClick={() => edit("money", budget)}>
              <Pencil />
              {L("งบเดือนนี้|Monthly budget")}
            </button>
          </div>
          <Stats
            items={[
              ["รายได้|Income", baht(budget.income)],
              ["รายจ่าย|Expenses", baht(budget.expenses)],
              [
                "คงเหลือก่อนออม|Net income",
                has(budget.income) && has(budget.expenses)
                  ? baht(budget.income - budget.expenses)
                  : "—",
              ],
              [
                "ออมเดือนนี้|Monthly savings",
                baht(budget.saved),
                has(budget.saved) ? rate(budget.saved, g.target) : null,
              ],
              ["เป้าต่อเดือน|Monthly target", baht(g.target)],
              ["เป้าทั้งปี|Annual target", baht(12 * g.target)],
              [
                "เงินสำรอง|Emergency",
                baht(budget.emergency),
                has(budget.emergency)
                  ? rate(budget.emergency, g.emergencyTarget)
                  : null,
              ],
              [
                "เงินเที่ยว|Travel fund",
                baht(budget.travel),
                has(budget.travel) ? rate(budget.travel, g.travelTarget) : null,
              ],
            ]}
          />
          <Box title="งานออมเงินสิ้นเดือน · 12 เดือน|Month-end savings · 12 months">
            <p className="text-sm">
              {L(
                "บันทึกยอดออมจริงผ่านงบประจำเดือน แล้วติ๊กงานเมื่อทำเสร็จ|Record actual savings in the monthly budget, then check off the task when completed.",
              )}
            </p>
            <TaskList
              list={visibleTasks(s)
                .filter((t) => t.cat === 4 && t.repeat === "monthend")
                .sort((a, b) => a.date.localeCompare(b.date))}
              limit={12}
            />
          </Box>
          <div className="two">
            {[
              "เงินออมต่อเดือน ฿|Monthly savings ฿",
              "เงินออมสะสม ฿|Cumulative savings ฿",
              "เงินต้นคงเหลือ ฿|Outstanding principal ฿",
            ].map((title, n) => (
              <Chart
                key={n}
                color={colors[4]}
                title={title}
                target={!n ? g.target : undefined}
                bar={!n}
                data={f.monthly.map((r, m) => {
                  let a = money(s, Math.min(i, mr(m).at(-1)));
                  return {
                    name: mname(m),
                    v:
                      n === 2
                        ? a.balances.length
                          ? a.left
                          : null
                        : n === 1
                          ? a.monthly.some((x) => has(x.saved))
                            ? a.saved
                            : null
                          : has(r.saved)
                            ? r.saved
                            : null,
                  };
                })}
              />
            ))}
            <Box title="การชำระเงินต้น|Principal repayment">
              <h2>{f.balances.length ? baht(f.left) : "—"}</h2>
              <BarLine p={rate(f.start - f.left, f.start)} />
              <p>{pct(rate(f.start - f.left, f.start))}</p>
              {f.balances.map((d) => (
                <p key={d.id}>
                  {d.title} · {baht(d.left)}
                </p>
              ))}
              <small>
                {L(
                  "คำนวณจากเงินต้นที่บันทึก ไม่รวมดอกเบี้ยอัตโนมัติ|Based on principal entries. No automatic interest accrual.",
                )}
              </small>
            </Box>
            <Records k="debt" />
            <Records k="payment" />
          </div>
          <Records k="money" add={false} />
        </>
      )}
      {c === 5 && (
        <>
          <Tabs items={places} />
          <Stats
            items={[
              ["งบประมาณ|Budget", baht(trip?.budget)],
              [
                "พร้อมเดินทาง|Fund readiness",
                pct(has(trip?.fund) ? rate(trip.fund, trip.budget) : null),
              ],
              ["จ่ายจริง|Actual expenses", baht(trip?.spent)],
            ]}
          />
          <Records k="trip" group />
        </>
      )}
      {c === 6 && (
        <>
          <Tabs items={["Q1", "Q2", "Q3", "Q4"]} />
          <Stats
            items={[
              ["เวลาเรียน|Study time", hours(rows(s, "physics", i))],
              ["เป้ารายปี|Annual target", num(g.target) + " h"],
              ["ระดับนี้|This level", hours(selected("physics"))],
            ]}
          />
          <div className="two">
            <Checklist id={"phy" + tab} items={physics[tab]} />
            {trend(
              "physics",
              "minutes",
              "เวลาเรียน (นาที)|Learning minutes",
              true,
            )}
          </div>
          <Records k="physics" group />
        </>
      )}
      <div className="two">
        <Box title="งานสัปดาห์นี้|This week" right={<Add k="task" />}>
          <TaskList
            list={visibleTasks(s).filter((t) => t.cat === c && within(wr())(t))}
          />
        </Box>
        <Box
          title="หมุดหมายเดือนนี้|Monthly milestones"
          right={<Add k="milestone" />}
        >
          <Milestones
            list={visibleMilestones(s).filter((t) => t.cat === c && within(mr())(t))}
          />
        </Box>
      </div>
    </>
  );
}
function HabitPage() {
  return (
    <>
      <Stats
        items={[
          ["วันนี้|Today", pct(consistency(s, [i]))],
          ["เดือนนี้|This month", pct(consistency(s, mr()))],
          ["ปีนี้|Year", pct(consistency(s, dates))],
        ]}
      />
      <div className="two">
        <Box title="กิจวัตรประจำวัน|Daily habits" right={<Add k="habit" />}>
          <Habits />
          {visibleHabits(s)
            .filter((h) => h.archive)
            .map((h) => (
              <button
                key={h.id}
                onClick={() => change("habits", { ...h, archive: false })}
              >
                {label(h)} · {L("คืนค่า|Restore")}
              </button>
            ))}
        </Box>
        <Box title={mname(month(i), true)}>
          <Grid m={month(i)} habit />
        </Box>
      </div>
      <Box title="ความสม่ำเสมอ 365 วัน|365 days of consistency">
        <div className="heat">
          {dates.map((j) => {
            let p = consistency(s, [j]);
            return (
              <button
                key={j}
                title={fmt(j) + " " + pct(p)}
                onClick={() => jump(j)}
                style={{
                  gridRow: dow(j) + 1,
                  background: has(p)
                    ? p
                      ? "color-mix(in srgb,var(--theme-accent) " +
                        (20 + 0.8 * p) +
                        "%,var(--paper))"
                      : "#F5D5E1"
                    : undefined,
                }}
              />
            );
          })}
        </div>
        <small>
          {L("ไม่นับวันพักและวันที่ยังไม่บันทึก|Rest and unlogged days are excluded.")}
        </small>
      </Box>
      <Chart
        bar
        title="ความสม่ำเสมอรายเดือน (%)|Monthly consistency (%)"
        data={Array.from({ length: 12 }, (_, m) => ({
          name: mname(m),
          v: consistency(s, mr(m)),
        }))}
      />
    </>
  );
}
function Reports() {
  let range =
      tab === 0
        ? mr()
        : tab === 1
          ? dates.filter((j) => quarter(j) === quarter(i))
          : dates,
    last = range.at(-1),
    tasks = visibleTasks(s).filter(within(range)),
    ms = visibleMilestones(s).filter(within(range)),
    records = visibleRecords(s).filter(within(range)),
    a = (k) => records.filter((r) => r.kind === k),
    title =
      tab === 0
        ? mname(month(i), true)
        : tab === 1
          ? "Q" + (quarter(i) + 1)
          : "2027";
  let data = [
    [
      "งานสำเร็จ|Actions",
      [
        tasks.filter((x) => x.status === "done").length,
        tasks.filter((x) => x.status !== "rest").length,
      ].join(" / "),
    ],
    ["หมุดหมาย|Milestones", ms.filter((x) => x.done).length + " / " + ms.length],
    ["นิสัย|Habits", pct(consistency(s, range))],
    ["GPA", num(gpa(a("course")))],
    [
      "โปรเจกต์ที่เสร็จ|Completed projects",
      a("exam")
        .filter((x) => x.result === "pass")
        .map((x) => certs[x.group])
        .join(", ") || "—",
    ],
    ["เตรียมโปรเจกต์|Project practice", hours(a("cyber"))],
    ...langs.map((x, n) => [
      x,
      hours(a("language").filter((r) => +r.group === n)),
    ]),
    [
      "เงินออม|Savings",
      a("money").some((x) => has(x.saved))
        ? baht(sum(a("money"), "saved"))
        : "—",
    ],
    [
      "ชำระเงินต้น|Principal paid",
      a("payment").length ? baht(sum(a("payment"), "paid")) : "—",
    ],
    [
      "เดินทางแล้ว|Visited",
      a("trip")
        .filter((x) => x.visited)
        .map((x) => L(places[x.group]))
        .join(", ") || "—",
    ],
    ["งานอดิเรก|Hobbies", hours(a("physics"))],
    ["หนังสือที่อ่านจบ|Books finished", booksFinished(a("book"))],
  ];
  const statCats=[null,null,null,0,1,1,2,2,4,4,5,6,7];
  data=data.filter((_,n)=>statCats[n]==null||goalActive(s,statCats[n]));
  let results = outcomes(s,last);
  data.push(...activeGoals(s).filter(g=>g.cat>=8).map(g=>[label(g),pct(results[g.cat])]));
  let score=weightedProgress(s,results);
  let best = Array.from({ length: 12 }, (_, m) => ({
    m,
    p: taskRate(visibleTasks(s).filter(within(mr(m)))),
  }))
    .filter((x) => x.p != null)
    .sort((a, b) => b.p - a.p)[0];
  return (
    <>
      <Tabs items={["เดือน|Month", "ไตรมาส|Quarter", "ปี|Year"]} />
      <div className="line wrap">
        <h2>{title}</h2>
        <div className="flex gap-3 noPrint">
          <button onClick={() => window.print()}>PDF</button>
          <button
            onClick={() =>
              download(
                "report.csv",
                "\ufeff" +
                  data
                    .map(([l, x]) =>
                      [L(l), x]
                        .map((y) => '"' + String(y).replaceAll('"', '""') + '"')
                        .join(","),
                    )
                    .join("\n"),
                "text/csv",
              )
            }
          >
            CSV
          </button>
          <button
            onClick={() =>
              download(
                "report.json",
                JSON.stringify({ title, data, tasks, ms, records, results }),
              )
            }
          >
            JSON
          </button>
        </div>
      </div>
      <Stats items={data} />
      <Box title="ผลลัพธ์สะสมถึงสิ้นช่วง|Outcomes through period end">
        <h2>{pct(score)}</h2>
        <small>
          {L(
            "ผลลัพธ์ถ่วงน้ำหนัก · ยังไม่มีข้อมูลจะแสดง — และยังไม่ให้คะแนน|Weighted outcomes · missing results show — and earn no credit.",
          )}
        </small>
        {activeGoals(s).map(({cat:c}) => {const p=results[c];return (
          <div key={c} className="task">
            <Badge c={c} />
            <div className="grow">
              {label(s.goals[c])}
              <BarLine p={p} color={goalColor(c)} />
            </div>
            {pct(p)}
          </div>
        )})}
        {tab === 2 && (
          <p>
            {L("เดือนที่ดีที่สุด|Best month")} ·{" "}
            {best ? mname(best.m) + " " + pct(best.p) : "—"}
          </p>
        )}
      </Box>
      <Chart
        bar
        title="งานสำเร็จรายสัปดาห์ (%)|Weekly completion (%)"
        data={[...new Set(range.map(week))].map((w) => ({
          name: "W" + (w + 1),
          v: taskRate(tasks.filter((t) => week(days.indexOf(t.date)) === w)),
        }))}
      />
      <Records k="journal" list={a("journal")} add={false} />
    </>
  );
}
function isValid(x) {
  if (
    !x ||
    !Array.isArray(x.records) ||
    !Array.isArray(x.tasks) ||
    !Array.isArray(x.milestones)
  )
    return false;
  if (
    x.records.some(
      (r) =>
        !r ||
        !kinds[r.kind] ||
        (["language", "physics"].includes(r.kind) &&
          ![0, 1, 2, 3].includes(+r.group)),
    )
  )
    return false;
  if (
    [
      ...x.records,
      ...x.tasks,
      ...x.milestones,
      ...x.goals,
      ...x.habits,
      x.prefs,
    ].some((r) =>
      Object.entries(r).some(
        ([k, v]) =>
          v !== null &&
          typeof v === "object" &&
          !["file", "proof", "weekdays"].includes(k),
      ),
    )
  )
    return false;
  if (x.records.some((r) => r.file && typeof r.file.data !== "string"))
    return false;

  return (
    x?.version === 27 &&
    ["tasks", "habits", "records", "goals", "milestones"].every(
      (k) =>
        Array.isArray(x[k]) &&
        x[k].every(
          (a) =>
            a &&
            typeof a === "object" &&
            (!a.title || typeof a.title === "string"),
        ),
    ) &&
    x.goals.length >= 7 &&
    x.goals.every((g, j) => g.cat === j) &&
    [...x.tasks, ...x.milestones].every(
      (t) => Number.isInteger(t.cat) && x.goals[t.cat] && !x.goals[t.cat].deleted && days.includes(t.date),
    ) &&
    x.records.every(
      (r) => days.includes(r.date) && Object.hasOwn(kinds, r.kind),
    ) &&
    x.log &&
    x.checks &&
    x.plans &&
    x.prefs
  );
}
async function restore(e) {
  try {
    let x = JSON.parse(await e.target.files[0].text());
    if (!x.version && x.log && x.goals && x.tasks) x = fromOld(x);
    if (!isValid(x)) throw Error();
    if (
      confirm(
        L(
          "แทนข้อมูลในโหมดนี้ด้วยไฟล์สำรองหรือไม่|Replace this mode’s data with the backup?",
        ),
      )
    )
      { page=0; filter=-1; save(expandDailyPlan(x)); }
  } catch {
    alert(L("ไฟล์ไม่ถูกต้อง|Invalid backup"));
  }
  e.target.value = "";
}
function sampleData() {
  const x = initial();
  x.tasks.forEach((t,n) => { if (t.date < days[165] && n % 5 !== 0) t.status = "done"; });
  x.milestones.forEach((m,n) => { m.done = m.date < days[165] && n % 3 !== 0; });
  const add = (kind,date,fields) => x.records.push({id:uid(),kind,date,...fields});
  [1800,2350,3000,2100,2750,3000].forEach((saved,m)=>add("money",days[mr(m)[0]],{saved,income:12000,expenses:12000-saved}));
  add("semester","2027-01-01",{title:"Creative workshop series",end:"2027-06-30"});
  add("course","2027-02-20",{title:"Visual storytelling",credit:2,grade:3.2});
  add("course","2027-04-12",{title:"Design fundamentals",credit:2,grade:3.0});
  add("exam","2027-03-15",{group:0,result:"pass",certified:true,note:"Prototype brief approved"});
  for(let j=0;j<80;j+=4) add("language",days[j],{group:(j/4)%2,minutes:30,skill:0,note:"Sample communication practice"});
  for(let j=0;j<165;j+=3) add("health",days[j],{reached:true,minutes:25,movement:"Walk in the park",energy:4,sleep:8});
  add("trip","2027-03-20",{title:"Botanical garden",group:0,visited:true});
  for(let j=0;j<160;j+=5) add("physics",days[j],{minutes:30,title:"Creative workshop practice",topic:0});
  add("book","2027-02-11",{title:"The Imaginary Garden",author:"Demo Author",bookStatus:"finished"});
  add("book","2027-04-21",{title:"A Little Book of Color",author:"Demo Author",bookStatus:"finished"});
  add("journal","2027-06-14",{title:"A small creative win",note:"Finished a sketch and took a walk outdoors."});
  for(let j=0;j<=165;j++) x.habits.forEach((h,n)=>x.log[h.id+"-"+j]=(j+n)%6?1:2);
  return x;
}
async function switchMode() {
  if (saving || !confirm(L("เริ่มข้อมูลตัวอย่างใหม่หรือไม่|Reset this demo to its fictional sample data?"))) return;
  pop = ""; i = 165; go(0); save(sampleData());
}
function selectTheme(value){
  try { appearance=storeTheme(localStorage,value); }
  catch { appearance=value; }
  refresh();
}
function AppearanceSettings(){
  const activeName=themes.find(t=>t.id===appearance.id)?.name||"กำหนดเอง|Custom";
  return <Box title="รูปลักษณ์|Appearance" right={<button className="soft" onClick={()=>selectTheme(defaultTheme)}>{L("คืนค่าเริ่มต้น|Reset theme")}</button>}>
    <div className="line wrap appearance-intro"><div><h3>{L("สีของแอป|Theme colour")}</h3><small>{L("เลือกสีที่ชอบ ระบบจะจดจำบนเบราว์เซอร์นี้|Choose a colour. Your selection is saved on this browser.")}</small></div><span className="theme-current"><i style={{background:appearance.color}}/>{L(activeName)}</span></div>
    <div className="theme-grid" role="group" aria-label={L("สีธีม|Theme colours")}>
      {themes.map(t=><button type="button" key={t.id} className={"theme-option "+(appearance.id===t.id?"selected":"")} aria-pressed={appearance.id===t.id} onClick={()=>selectTheme(t)} style={{"--swatch":t.color}}>
        <span className="theme-mini" aria-hidden="true"><i/><span><b/><em/><em/></span></span>
        <span className="theme-option-label"><span>{L(t.name)}</span>{appearance.id===t.id&&<Check/>}</span>
      </button>)}
      <label className={"theme-option theme-custom "+(appearance.id==="custom"?"selected":"")}>
        <span className="theme-mini" style={{"--swatch":appearance.id==="custom"?appearance.color:"#B9ACF5"}} aria-hidden="true"><i/><span><b/><em/><em/></span></span>
        <span className="theme-option-label">{L("กำหนดสีเอง|Custom colour")}{appearance.id==="custom"&&<Check/>}</span>
        <input type="color" aria-label={L("เลือกสีเอง|Choose custom theme colour")} value={appearance.color} onChange={e=>selectTheme({id:"custom",color:e.target.value})}/>
      </label>
    </div>
    <div className="line wrap appearance-mode"><div><h3>{L("โหมดการแสดงผล|Display mode")}</h3><small>{L("ใช้ร่วมกับสีธีมที่เลือก|Works with your chosen colour")}</small></div><div className="tabs" role="group" aria-label={L("โหมดการแสดงผล|Display mode")}>
      <button type="button" className={!dark?"selected":""} aria-pressed={!dark} onClick={()=>setDarkMode(false)}><Sun/>{L("สว่าง|Light")}</button>
      <button type="button" className={dark?"selected":""} aria-pressed={dark} onClick={()=>setDarkMode(true)}><Moon/>{L("มืด|Dark")}</button>
    </div></div>
  </Box>
}
function setDarkMode(value){
  dark=!!value;
  try{localStorage.setItem("life-os-site-demo-dark",dark?"1":"0")}catch{}
  refresh();
}
function BannerSettings(){
  const image=selectedBannerImage();
  return <div id="banner-settings">
    <Box title="ภาพแบนเนอร์|Dashboard banner" right={<button className="soft" disabled={bannerSaving} onClick={()=>persistBanner({...banner,id:"morning",position:"center"})}>{L("คืนค่ารูปเริ่มต้น|Reset banner")}</button>}>
      <div className="banner-preview" data-banner={banner.id} style={{backgroundImage:image?'url("'+image+'")':"none",backgroundPosition:"center "+banner.position}}>
        <div><small>{L("ตัวอย่าง|Preview")}</small><h3>Hello, 2027</h3><span>{L("ภาพแบนเนอร์ของคุณ|Your dashboard banner")}</span></div>
      </div>
      <div className="banner-grid" role="group" aria-label={L("เลือกภาพแบนเนอร์|Choose banner image")}>
        {bannerPresets.map(p=><button type="button" key={p.id} disabled={bannerSaving} className={"banner-option "+(banner.id===p.id?"selected":"")} aria-pressed={banner.id===p.id} onClick={()=>persistBanner({...banner,id:p.id,position:"center"})}>
          <div className="banner-thumb" style={{backgroundImage:p.src?'url("'+presetImage(p.src)+'")':"none"}}/>
          <span>{L(p.name)}{banner.id===p.id&&<Check/>}</span>
        </button>)}
        {banner.image&&<button type="button" disabled={bannerSaving} className={"banner-option "+(banner.id==="custom"?"selected":"")} aria-pressed={banner.id==="custom"} onClick={()=>persistBanner({...banner,id:"custom"})}>
          <div className="banner-thumb" style={{backgroundImage:'url("'+bannerUrl+'")'}}/><span>{L("รูปของฉัน|My image")}{banner.id==="custom"&&<Check/>}</span>
        </button>}
      </div>
      <div className="banner-upload-row">
        <div className="grow"><h3>{L("ใช้รูปของคุณเอง|Upload your own")}</h3><small>{L("JPG, PNG, WebP สูงสุด 10 MB · ปรับขนาดอัตโนมัติ · เก็บในเบราว์เซอร์เท่านั้น|JPG, PNG, WebP up to 10 MB · Automatically optimized · Stored only in this browser")}</small></div>
        <label className={"primary banner-upload "+(bannerSaving?"disabled":"")}><Plus/>{bannerSaving?L("กำลังบันทึก…|Saving…"):L("อัปโหลดรูป|Upload image")}<input type="file" accept="image/jpeg,image/png,image/webp" disabled={bannerSaving} onChange={uploadBanner}/></label>
      </div>
      {banner.image&&<div className="line wrap"><small>{L("รูปที่เก็บไว้|Saved image")}: {banner.imageName||L("รูปที่อัปโหลด|Uploaded image")} · {bannerSizeLabel(banner.image.size)}</small><button className="soft danger-text" disabled={bannerSaving} onClick={()=>persistBanner({...banner,id:banner.id==="custom"?"morning":banner.id,image:null,imageName:""})}><Trash2/>{L("ลบรูปที่อัปโหลด|Remove uploaded image")}</button></div>}
      {banner.id!=="plain"&&<div className="line wrap"><span>{L("ตำแหน่งภาพ|Image position")}</span><div className="tabs" role="group" aria-label={L("ตำแหน่งภาพ|Image position")}>{[["top","ด้านบน|Top"],["center","กลาง|Center"],["bottom","ด้านล่าง|Bottom"]].map(([id,name])=><button key={id} disabled={bannerSaving} className={banner.position===id?"selected":""} aria-pressed={banner.position===id} onClick={()=>persistBanner({...banner,position:id})}>{L(name)}</button>)}</div></div>}
      {bannerError&&<p role="alert" className="danger-text">{bannerError}</p>}
      <small>{L("รูปที่อัปโหลดไม่ซิงก์ข้ามเครื่องและไม่อยู่ในไฟล์สำรอง Goal|Uploaded images do not sync across devices and are not included in goal JSON backups.")}</small>
    </Box>
  </div>
}
function SettingsPage() {
  return (
    <>
      <AppearanceSettings />
      <BannerSettings />
      <Box title="ข้อมูลส่วนตัว|Personal settings">
        <button className="soft" onClick={() => edit("prefs", s.prefs)}>
          {L("ชื่อเล่น|Preferred name")} · {s.prefs.title || "+"}
        </button>
        <button className="soft" disabled={saving} onClick={switchMode}>
          {L("รีเซ็ตข้อมูลตัวอย่าง|Reset demo")}
        </button>
      </Box>
      <Box title="สำรองและกู้คืน|Backup & restore">
        <p>
          {L(
            "เก็บบนเบราว์เซอร์นี้เท่านั้น ไม่มีการซิงก์บนคลาวด์ ไฟล์ JSON รวมข้อมูลและไฟล์แนบส่วนตัว โปรดเก็บในที่ปลอดภัย|Local to this browser. No cloud sync. Your JSON includes private records and attachments. Keep it safe.",
          )}
        </p>
        <button
          className="primary"
          onClick={() => download("life-2027.json", JSON.stringify(s))}
        >
          <Download />
          Export JSON
        </button>
        <label className="field">
          Import JSON
          <input type="file" accept=".json" onChange={restore} />
        </label>
      </Box>
      {s.legacy && (
        <Box title="ข้อมูลเดิม|Vision Board archive">
          <button
            onClick={() => download("vision27.json", JSON.stringify(s.legacy))}
          >
            Export Vision Board
          </button>
          {s.legacy.goals.map((g) => (
            <details key={g.id}>
              <summary>{g.name}</summary>
              <pre>{JSON.stringify(g.history, null, 2)}</pre>
            </details>
          ))}
        </Box>
      )}
    </>
  );
}
function MonthPicker() {
  return (
    <select
      aria-label="Month"
      className="monthpicker"
      value={month(i)}
      onChange={(e) => jump(mr(+e.target.value).at(-1))}
    >
      {Array.from({ length: 12 }, (_, m) => (
        <option value={m} key={m}>
          {mname(m, true)} 2027
        </option>
      ))}
    </select>
  );
}
function ReadingHub() {
  const g = s.goals[7],
    completed = booksFinished(rows(s, "book", i)),
    all = visibleRecords(s).filter((r) => r.kind === "book"),
    today = visibleTasks(s).filter((t) => t.cat === 7 && t.date === days[i]),
    readDays = new Set(
      visibleTasks(s)
        .filter((t) => t.cat === 7 && t.date <= days[i] && t.status === "done")
        .map((t) => t.date),
    ).size;
  const finish = (r) =>
    change("records", { ...r, bookStatus: "finished", date: days[i] });
  return (
    <>
      <section className="reading-intro">
        <div>
          <small>
            {L(
              "อ่านเพื่อความสุข · ลดเวลาหน้าจอ|Read for pleasure · Make space away from screens",
            )}
          </small>
          <h2>{L("ชั้นหนังสือปี 2027|2027 Reading shelf")}</h2>
          <p>
            {L(
              "เลือกหนังสือเรื่องอะไรก็ได้ แล้วใช้เวลาอ่านแบบไม่ใช้จอ 15 นาทีต่อวัน (วันอาทิตย์ 5 นาที)|Choose any book and enjoy 15 minutes of screen-free reading daily (5 minutes on Sundays).",
            )}
          </p>
          <button className="primary" onClick={() => edit("book")}>
            <Plus />
            {L("เพิ่มหนังสือ|Add book")}
          </button>
        </div>
        <div className="reading-ring">
          <Ring p={rate(completed, g.target)} size={105} color={colors[7]} />
          <strong>
            {completed} / {g.target} {L("เล่ม|books")}
          </strong>
          <button className="soft" onClick={() => edit("goal", g)}>
            <Pencil />
            {L("แก้เป้าหมาย|Edit target")}
          </button>
        </div>
      </section>
      <Stats
        items={[
          [L("อ่านจบแล้ว|Finished"), completed, rate(completed, g.target)],
          [
            L("กำลังอ่าน|Reading"),
            all.filter((r) => r.bookStatus === "reading").length,
          ],
          [L("วันที่อ่านตามแผน|Reading days"), readDays],
        ]}
      />
      <Box
        title="ชั้นหนังสือของฉัน|My bookshelf"
        right={<Add k="book" text="เพิ่มหนังสือ|Add book" />}
      >
        {!all.length && <Empty />}
        <div className="reading-shelf">
          {all.map((r, n) => (
            <div key={r.id} className="book-card">
              <div
                className="book-cover"
                style={{ background: colors[(n + 2) % colors.length] }}
              >
                <BookOpen />
              </div>
              <div className="book-info">
                <strong>{r.title}</strong>
                {r.author && <small>{r.author}</small>}
                <small>
                  {L(
                    {
                      wishlist: "อยากอ่าน|Want to read",
                      reading: "กำลังอ่าน|Reading",
                      finished: "อ่านจบแล้ว|Finished",
                    }[r.bookStatus] || "—",
                  )}
                  {r.bookStatus === "finished"
                    ? " · " + fmt(days.indexOf(r.date))
                    : ""}
                </small>
                {has(r.pages) && +r.pages > 0 && (
                  <>
                    <BarLine
                      p={rate(
                        r.bookStatus === "finished" ? r.pages : r.pagesRead,
                        r.pages,
                      )}
                      color={colors[7]}
                    />
                    <small>
                      {num(r.bookStatus === "finished" ? r.pages : r.pagesRead)}{" "}
                      / {num(r.pages)} {L("หน้า|pages")}
                    </small>
                  </>
                )}
                {r.note && <small>{r.note}</small>}
                <div className="flex gap-2 flex-wrap">
                  <button className="soft" onClick={() => edit("book", r)}>
                    <Pencil />
                    {L("แก้ไข|Edit")}
                  </button>
                  {r.bookStatus !== "finished" && (
                    <button className="soft" onClick={() => finish(r)}>
                      <Check />
                      {L("อ่านจบแล้ว|Finished")}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Box>
      <div className="two">
        <Box title="วันนี้ · อ่านแบบไม่ใช้จอ|Today · Screen-free reading">
          <TaskList list={today} />
          {visibleHabits(s).some((h) => h.id === "screen-free" && !h.archive) && (
            <div className="task">
              <span className="grow">{L("พักหน้าจอ|Screen-free break")}</span>
              <select
                aria-label={L("บันทึกการพักหน้าจอ|Log screen-free break")}
                style={{ width: "auto" }}
                value={s.log["screen-free-" + i] || 0}
                onChange={(e) =>
                  save({
                    ...s,
                    log: { ...s.log, ["screen-free-" + i]: +e.target.value },
                  })
                }
              >
                {[
                  "ยังไม่บันทึก|Not logged",
                  "✓ สำเร็จ|✓ Done",
                  "พลาด|Missed",
                  "พัก|Rest",
                ].map((x, n) => (
                  <option key={n} value={n}>
                    {L(x)}
                  </option>
                ))}
              </select>
            </div>
          )}
        </Box>
        <Box title="หมุดหมายการอ่าน|Reading milestones">
          <Milestones list={visibleMilestones(s).filter((t) => t.cat === 7)} />
        </Box>
      </div>
      <Chart
        title="หนังสือที่อ่านจบสะสม|Cumulative books finished"
        color={colors[7]}
        target={g.target}
        data={Array.from({ length: month(i) + 1 }, (_, m) => ({
          name: mname(m),
          v: booksFinished(rows(s, "book", Math.min(i, mr(m).at(-1)))),
        }))}
      />
    </>
  );
}
function Body() {
  if (!page) return <Dashboard />;
  if (page === 1)
    return (
      <>
        <Box
          title={fmt(i, { weekday: "long", day: "numeric", month: "long" })}
          right={<Add k="task" />}
        >
          <TaskList />
        </Box>
        <Box title="นิสัยวันนี้|Daily habits">
          <Habits compact />
        </Box>
        <Add k="journal" row={{ group: "0" }} />
      </>
    );
  if (page === 2) return <Calendar />;
  if (page === 3)
    return (
      <>
        <GoalManager />
        <GoalCards />
        <h2>{L("แผนรายไตรมาส|Quarterly roadmap")}</h2>
        <Tabs items={phases.map((p, j) => "Q" + (j + 1) + " · " + L(p))} />
        <div className="year">
          {[0, 1, 2].map((n) => (
            <Box key={n} title={mname(tab * 3 + n, true)}>
              <Milestones list={visibleMilestones(s).filter(within(mr(tab * 3 + n)))} />
            </Box>
          ))}
        </div>
        <Add k="milestone" />
      </>
    );
  if (page <= 10) return <Hub />;
  if (page === 11) return <HabitPage />;
  if (page === 12)
    return (
      <>
        <Tabs items={[...periods, "วันแรกกับวันสุดท้าย|Day 1 vs 365"]} />
        {tab === 5 ? (
          <div className="two">
            {[0, 364].map((j) => (
              <Box
                key={j}
                title={fmt(j)}
                right={<Add k="journal" row={{ date: days[j], group: "0" }} />}
              >
                <Records
                  k="journal"
                  add={false}
                  list={visibleRecords(s).filter(
                    (r) => r.kind === "journal" && r.date === days[j],
                  )}
                />
              </Box>
            ))}
          </div>
        ) : (
          <Records k="journal" group />
        )}
      </>
    );
  if (page === 13) return <Reports />;
  if (page === 15) return <ReadingHub />;
  if (page >= 108) return <CustomHub cat={pageGoal(page)} />;
  return <SettingsPage />;
}
function SearchResults({ query }) {
  const q = query.trim().toLowerCase(),
    hit = (x) =>
      String(x || "")
        .toLowerCase()
        .includes(q);
  let links = navPages()
    .map(n => ({ title: L(pageTitle(n)), n }))
    .filter((x) => !q || hit(x.title))
    .slice(0, 6);
  let tasks = q
    ? visibleTasks(s)
        .filter((t) => [t.title, t.prefix, goalTitle(t.cat), t.date].some(hit))
        .sort(
          (a, b) =>
            Math.abs(days.indexOf(a.date) - i) -
            Math.abs(days.indexOf(b.date) - i),
        )
        .slice(0, 15)
    : [];
  let records = q
    ? visibleRecords(s)
        .filter((r) => [r.title, r.note, kinds[r.kind], r.date].some(hit))
        .slice(0, 8)
    : [];
  return (
    <div className="searchresults">
      {links.map((r) => (
        <button key={r.n} onClick={() => go(r.n)}>
          {React.createElement(pageIcon(r.n))}
          {r.title}
          <ArrowRight />
        </button>
      ))}
      {tasks.map((t) => (
        <button
          key={t.id}
          onClick={() => {
            jump(days.indexOf(t.date));
            edit("task", t);
          }}
        >
          <Badge c={t.cat} />
          <span>
            {label(t)}
            <small>
              {fmt(days.indexOf(t.date))} · {L(goalTitle(t.cat))}
            </small>
          </span>
        </button>
      ))}
      {records.map((r) => (
        <button key={r.id} onClick={() => edit(r.kind, r)}>
          <BookOpen />
          {r.title || L(kinds[r.kind])} · {r.date}
        </button>
      ))}
      {!links.length && !tasks.length && !records.length && <Empty />}
    </div>
  );
}
function Notifications() {
  const remaining = todayTasks().filter(
    (t) => !["done", "rest"].includes(t.status),
  ).length;
  const upcoming = [
    ...visibleRecords(s)
      .filter((r) => r.due >= days[i] && !r.done)
      .map((r) => ({
        date: r.due,
        title: r.title || certs[r.group],
        kind: r.kind,
        r,
      })),
    ...visibleMilestones(s)
      .filter((r) => r.date >= days[i] && !r.done)
      .map((r) => ({ date: r.date, title: label(r), kind: "milestone", r })),
  ]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 6);
  return (
    <>
      <button onClick={() => go(1)}>
        <ListChecks />
        {remaining} {L("งานที่ยังไม่เสร็จวันนี้|tasks remaining today")}
      </button>
      {upcoming.map((x) => (
        <button key={x.r.id} onClick={() => edit(x.kind, x.r)}>
          <CalendarDays />
          <span>
            {x.title}
            <small>{fmt(days.indexOf(x.date))}</small>
          </span>
        </button>
      ))}
      {!upcoming.length && <Empty />}
    </>
  );
}
function App() {
  let [, render] = useState(0),
    [query, Q] = useState("");
  useEffect(() => {
    let listener = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        pop = "search";
        refresh();
        setTimeout(() => document.getElementById("global-search")?.focus(), 30);
      }
      if (e.key === "Escape" && pop) {
        pop = "";
        refresh();
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
  const togglePop = (name) => {
    pop = pop === name ? "" : name;
    refresh();
    if (name === "search")
      setTimeout(() => document.getElementById("global-search")?.focus(), 30);
  };

  refresh = () => render((x) => x + 1);
  useEffect(() => {
    const timer = setInterval(() => {
      if (!mode && !modal && index() !== home) {
        if (i === home) i = index();
        home = index();
        refresh();
      }
    }, 30000);
    return () => clearInterval(timer);
  }, []);
  document.documentElement.lang = en ? "en" : "th";
  document.body.className = dark ? "dark" : "";
  document.body.dataset.theme = appearance.id;
  for(const [key,value] of Object.entries(themeTokens(appearance,dark))) document.body.style.setProperty(key,value);
  return (
    <div
      className={
        "shell " + (collapsed ? "collapsed " : "") + (mobile ? "mobile" : "")
      }
    >
      {mobile && (
        <div
          className="scrim"
          onClick={() => {
            mobile = false;
            refresh();
          }}
        />
      )}
      <aside>
        <button className="brand" onClick={() => go(0)}>
          <span className="brandmark">
            <Leaf />
          </span>
          <span>
            2027 <b>LIFE OS</b>
          </span>
        </button>
        <nav>
          {[["พื้นที่ของฉัน|Workspace",[0,1,2,3]],["ด้านต่าง ๆ ของชีวิต|Life areas",activeGoals(s).map(g=>goalPage(g.cat))],["การทบทวน|Reflection",[11,12,13,14]]].map(([heading,items],idx)=>(
            <React.Fragment key={heading}>
              <div className="navlabel">{L(heading)}</div>
              {items.map(n=>{const I=pageIcon(n), title=pageTitle(n);return <button key={n} title={L(title)} className={page===n?"active":""} onClick={()=>go(n)}><I/><span>{L(title)}</span></button>})}
              {idx===1 && <button title={L("เพิ่มเป้าหมาย|Add goal")} onClick={newGoal}><Plus/><span>{L("เพิ่มเป้าหมาย|Add goal")}</span></button>}
            </React.Fragment>
          ))}
        </nav>
        <div className="local">
          <CloudOff />
          <span>{L("เก็บในอุปกรณ์นี้|Local storage")}</span>
        </div>
      </aside>
      <main>
        <header>
          <div className="flex items-center gap-3">
            <button
              aria-label="Menu"
              onClick={() => {
                if (innerWidth < 960) mobile = !mobile;
                else collapsed = !collapsed;
                refresh();
              }}
            >
              <PanelLeft />
            </button>
            <h2>{L(pageTitle(page))}</h2>
          </div>
          <div className="tools">
            <button className="searchbtn" onClick={() => togglePop("search")}>
              <Search />
              <span>{L("ค้นหา|Search")}</span>
              <kbd>Ctrl K</kbd>
            </button>

            <div className="date">
              <button onClick={() => jump(i - 1)} disabled={!i}>
                <ChevronLeft />
              </button>
              <label>
                {fmt(i)} 2027
                <input
                  aria-label="Date"
                  type="date"
                  min={days[0]}
                  max={days[364]}
                  value={days[i]}
                  onChange={(e) => jump(days.indexOf(e.target.value))}
                />
              </label>
              <button onClick={() => jump(i + 1)} disabled={i === 364}>
                <ChevronRight />
              </button>
            </div>
            <button
              className="lang"
              onClick={() => {
                en = !en;
                refresh();
                localStorage.setItem("life-os-site-demo-language", en ? "en" : "th");
              }}
            >
              {en ? "TH" : "EN"}
            </button>
            <button
              aria-label={L("สลับโหมดสว่างหรือมืด|Toggle light or dark mode")}
              onClick={() => setDarkMode(!dark)}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              className="iconbtn notification"
              aria-label={L("การแจ้งเตือน|Notifications")}
              onClick={() => togglePop("notifications")}
            >
              <Bell />
              {visibleRecords(s).some((r) => r.due >= days[i] && !r.done) && <i />}
            </button>
            <button
              className="avatar"
              aria-label={L("โปรไฟล์|Profile")}
              onClick={() => togglePop("profile")}
            >
              {s.prefs.title?.[0] || <UserRound />}
            </button>
          </div>
        </header>
        {pop === "search" && (
          <div
            className="overlay search-overlay"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                pop = "";
                refresh();
              }
            }}
          >
            <section className="searchpanel">
              <div className="line">
                <Search />
                <input
                  id="global-search"
                  autoFocus
                  placeholder={L(
                    "ค้นหางาน เป้าหมาย และบันทึก|Search tasks, goals and records",
                  )}
                  value={query}
                  onChange={(e) => Q(e.target.value)}
                />
                <button
                  onClick={() => {
                    pop = "";
                    refresh();
                  }}
                >
                  <X />
                </button>
              </div>
              <SearchResults query={query} />
            </section>
          </div>
        )}
        {pop === "notifications" && (
          <div className="menu-panel header-pop">
            <div className="line">
              <h3>{L("การแจ้งเตือน|Notifications")}</h3>
              <button onClick={() => togglePop("notifications")}>
                <X />
              </button>
            </div>
            <Notifications />
          </div>
        )}
        {pop === "profile" && (
          <div className="menu-panel header-pop profile">
            <strong>{s.prefs.title || L("พื้นที่ส่วนตัว|My workspace")}</strong>
            <small>{L("ข้อมูลในอุปกรณ์นี้|Local workspace")}</small>
            <button onClick={() => edit("prefs", s.prefs)}>
              <UserRound />
              {L("แก้ไขโปรไฟล์|Edit profile")}
            </button>
            <button onClick={() => go(14)}>
              <Settings />
              {L("ตั้งค่าและสำรองข้อมูล|Settings & backup")}
            </button>
            <button
              disabled={saving}
              onClick={() => {
                pop = "";
                switchMode();
              }}
            >
              <Sparkles />
              {L("รีเซ็ตข้อมูลตัวอย่าง|Reset demo")}
            </button>
          </div>
        )}
        {mode && (
          <div className="soft" role="status">{L("โหมดตัวอย่าง · ข้อมูลสมมติทั้งหมด|DEMO · All sample data is fictional")}</div>
        )}
        {error && <button onClick={() => go(14)}>{L(error)}</button>}
        {i !== (mode ? 165 : index()) && (
          <button onClick={() => jump(mode ? 165 : index())}>
            ↶ {L("กลับวันนี้|Today")}
          </button>
        )}
        <article key={page}>
          {[8, 11, 13].includes(page) && <MonthPicker />}
          <Body />
        </article>
        <footer>
          {new Intl.DateTimeFormat(loc(), {
            dateStyle: "long",
            timeZone: "Asia/Bangkok",
          }).format(new Date())}{" "}
          · 2027 LIFE OS · 365 Days of Becoming a Better Me ·{" "}
          {saving ? "…" : L("เฉพาะเครื่องนี้|Local only")} · Asia/Bangkok
        </footer>
      </main>
      {modal && <Editor />}
    </div>
  );
}
async function boot() {
  try {
    s = await get(db());
    if (!s) { s = sampleData(); await set(db(),s); }
    const expanded = expandDailyPlan(s);
    if (expanded !== s) {
      s = expanded;
      await set(db(), s);
    }
  } catch {
    error = "เปิดฐานข้อมูลไม่ได้ โปรดตรวจการจัดเก็บ|Storage unavailable";
    s = s || sampleData();
  }
  try{setBannerMemory(await get(BANNER_STORAGE_KEY));}catch{banner={...defaultBanner};}
  createRoot(document.getElementById("root")).render(<App />);
}
boot();

