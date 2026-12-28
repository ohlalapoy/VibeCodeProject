import assert from "node:assert/strict";
import {
  initial,
  days,
  dates,
  consistency,
  gpa,
  taskRate,
  outcomes,
  money,
  fromOld,
  expandDailyPlan,
  pairs,
  legacyDailyTask,
  dailyTask,
  monthEnd,
  dow,
  booksFinished,
} from "./life.js";
import { fresh } from "./model.js";
const s = initial();
assert.equal(s.milestones.length, 89);
assert.equal(s.tasks.length, 2567);
assert.equal(s.tasks.filter((t) => t.cat === 4).length, 12);
assert.deepEqual(
  s.tasks.filter((t) => t.cat === 4).map((t) => t.date),
  dates.filter(monthEnd).map((i) => days[i]),
);
for (const date of days) {
  const tasks = s.tasks.filter((t) => t.date === date);
  assert.equal(
    new Set(tasks.map((t) => t.cat)).size,
    monthEnd(days.indexOf(date)) ? 8 : 7,
  );
  for (const cat of [0, 1, 6, 7])
    assert.equal(tasks.filter((t) => t.cat === cat).length, 1);
}
assert.notEqual(dailyTask(0, 0).title, dailyTask(1, 0).title);
assert.match(dailyTask(0, 1).prefix, /Security/);
assert.match(dailyTask(160, 1).prefix, /CISSP/);
assert.match(dailyTask(320, 1).prefix, /OSCP/);
let previous = {
  ...initial(),
  prefs: { title: "Mine", dailyPlan7: true },
  goals: initial().goals.slice(0, 7),
  milestones: initial().milestones.filter((m) => m.cat !== 7),
  habits: initial().habits.filter((h) => h.id !== "screen-free"),
  tasks: dates.flatMap((i) =>
    Array.from({ length: 7 }, (_, c) => legacyDailyTask(i, c)),
  ),
};
previous.tasks[0] = { ...previous.tasks[0], status: "done", note: "my record" };
let oldCompleted = structuredClone(previous.tasks[0]);
let upgraded = expandDailyPlan(previous);
assert.equal(upgraded.tasks.length, 2567);
assert.deepEqual(
  upgraded.tasks.find((t) => t.id === oldCompleted.id),
  oldCompleted,
);
assert.equal(upgraded.prefs.title, "Mine");
assert.equal(expandDailyPlan(upgraded), upgraded);
let deleted = { ...upgraded, tasks: upgraded.tasks.slice(1) };
assert.equal(expandDailyPlan(deleted).tasks.length, 2566);
let edited = previous.tasks.find((t) => t.cat === 1 && t.date === days[2]);
let altered = {
  ...previous,
  tasks: previous.tasks.map((t) =>
    t.id === edited.id
      ? { ...t, title: "my revised topic", custom: true, note: "kept" }
      : t,
  ),
};
assert.equal(
  expandDailyPlan(altered).tasks.find((t) => t.id === edited.id).title,
  "my revised topic",
);
let oldFinance = previous.tasks.find((t) => t.cat === 4 && t.date === days[7]);
let prior = {
  ...previous,
  tasks: previous.tasks.map((t) =>
    t.id === oldFinance.id ? { ...t, status: "done", note: "past entry" } : t,
  ),
};
assert.equal(
  expandDailyPlan(prior).tasks.find((t) => t.id === oldFinance.id).note,
  "past entry",
);
let restState = {
  ...previous,
  tasks: previous.tasks.map((t) =>
    t.date === days[30] ? { ...t, status: "rest" } : t,
  ),
};
assert.equal(
  expandDailyPlan(restState).tasks.find(
    (t) => t.id === "monthly-savings-2027-01",
  ).status,
  "rest",
);
let older = {
  ...previous,
  prefs: {},
  tasks: previous.tasks.filter((t) => !t.id.startsWith("daily27-")),
};
assert.equal(expandDailyPlan(older).tasks.length, 2567);
let scheduled = previous.tasks.find((t) => t.date === days[2] && t.cat === 0);
let moved = {
  ...previous,
  tasks: previous.tasks.map((t) =>
    t.id === scheduled.id ? { ...t, date: days[3] } : t,
  ),
};
let result = expandDailyPlan(moved);
assert.equal(result.tasks.filter((t) => t.id === scheduled.id).length, 1);
assert.equal(result.tasks.find((t) => t.id === scheduled.id).date, days[3]);

assert.equal(upgraded.goals.length, 8);
assert.equal(upgraded.goals[7].target, 5);
assert.equal(upgraded.habits.filter((h) => h.id === "screen-free").length, 1);
assert.equal(upgraded.tasks.filter((t) => t.cat === 7).length, 365);
assert.equal(upgraded.milestones.filter((m) => m.cat === 7).length, 5);
assert.ok(
  expandDailyPlan(restState)
    .tasks.filter((t) => t.date === days[30] && t.cat === 7)
    .every((t) => t.status === "rest"),
);
let old7 = {
  ...s,
  goals: s.goals.slice(0, 7),
  tasks: s.tasks.filter((t) => t.cat !== 7),
  prefs: { ...s.prefs, readingPlan: false },
  milestones: s.milestones.filter((m) => m.cat !== 7),
  habits: s.habits.filter((h) => h.id !== "screen-free"),
};
assert.deepEqual(expandDailyPlan(old7).tasks.slice(0, 2202), old7.tasks);
let readingRecords = [
  {
    id: "a",
    kind: "book",
    title: "A",
    author: "Author",
    date: days[0],
    bookStatus: "finished",
  },
  { id: "b", kind: "book", title: "B", date: days[1], bookStatus: "reading" },
  {
    id: "c",
    kind: "book",
    title: "A",
    author: "Author",
    date: days[2],
    bookStatus: "finished",
  },
];
assert.equal(booksFinished(readingRecords), 1);
assert.equal(outcomes({ ...s, records: readingRecords }, 2)[7], 20);
assert.equal(outcomes({ ...s, records: readingRecords }, 0)[7], 20);
assert.equal(outcomes(s, 0)[7], 0);
assert.equal(taskRate([{ status: "rest" }]), null);
assert.equal(
  taskRate([{ status: "rest" }, { status: "done" }, { status: "later" }]),
  50,
);
assert.equal(consistency(s, dates), null);
s.log = { "h0-0": 1, "h1-0": 3, "h2-0": 2 };
assert.equal(consistency(s, dates), 50);
assert.equal(
  gpa([
    { kind: "course", credit: 1, grade: 2 },
    { kind: "course", credit: 3, grade: 4 },
    { kind: "course", credit: 5 },
  ]),
  3.5,
);
assert.equal(outcomes(s, 30)[4], null);
s.records = [
  { kind: "money", date: days[0], saved: 0 },
  { kind: "money", date: days[31], saved: 50000 },
  { kind: "debt", id: "1", balance: 900, date: days[1] },
  { kind: "payment", account: "1", paid: 100, date: days[31] },
];
assert.equal(money(s, 0).balances.length, 0);
assert.equal(money(s, 30).left, 900);
assert.equal(money(s, 31).left, 800);
assert.equal(outcomes(s, 30)[4], 0);
assert.ok(Math.abs(outcomes(s, 31)[4] - 100 / 12) < 1e-6);
let old = fresh();
old.goals[4].history[10] = { saved: 12500 };
assert.equal(money(fromOld(old), 10).saved, 12500);
console.log(
  "Plan, grading, progress, savings, migration and debt checks passed",
);
