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
assert.match(dailyTask(0, 1).prefix, /Plan/);
assert.match(dailyTask(160, 1).prefix, /Build/);
assert.match(dailyTask(320, 1).prefix, /Share/);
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


// Dynamic categories are stable across modifications and old plan upgrades.
const {activeGoals,visibleTasks,visibleMilestones,visibleRecords,visibleHabits,weightedProgress, createGoal,archiveGoal,moveGoal,deleteGoal}=await import("./goals.js");
let dynamic=initial();
dynamic.records.push({id:"book-example",kind:"book",title:"Demo",date:days[0],bookStatus:"finished"});
dynamic=archiveGoal(dynamic,7);
assert.equal(activeGoals(dynamic).length,7);
assert.ok(!visibleTasks(dynamic).some(t=>t.cat===7));
assert.ok(!visibleMilestones(dynamic).some(t=>t.cat===7));
assert.equal(visibleRecords(dynamic).length,0);
assert.ok(!visibleHabits(dynamic).some(h=>h.id==="screen-free"));
assert.equal(outcomes(dynamic,0)[7],null);
dynamic=archiveGoal(dynamic,7,false);
assert.equal(activeGoals(dynamic).length,8);
assert.equal(visibleRecords(dynamic).length,1);
dynamic=createGoal(dynamic,{title:"Demo project",type:"numeric",target:20,weight:1});
assert.equal(activeGoals(dynamic).at(-1).cat,8);
dynamic.records.push({id:"progress",kind:"goalProgress",cat:8,value:5,date:days[0]});
assert.equal(outcomes(dynamic,0)[8],25);
dynamic=moveGoal(dynamic,8,-1);
assert.equal(activeGoals(dynamic).at(-2).cat,8);
dynamic=createGoal(dynamic,{title:"Checklist",type:"checklist",weight:1});
dynamic.tasks.push({id:"custom-a",cat:9,date:days[0],status:"done"},{id:"custom-b",cat:9,date:days[0],status:"open"});
assert.equal(outcomes(dynamic,0)[9],50);
dynamic=createGoal(dynamic,{title:"Habit",type:"habit",weight:1,target:5});
dynamic.habits.push({id:"custom-habit",cat:10,title:"Practice"});
dynamic.log["custom-habit-0"]=1;
assert.equal(outcomes(dynamic,0)[10],20);
dynamic=createGoal(dynamic,{title:"Percentage",type:"percentage",weight:1});
dynamic.records.push({id:"p2",kind:"goalProgress",cat:11,value:80,date:days[0]});
assert.equal(outcomes(dynamic,0)[11],80);
dynamic=deleteGoal(dynamic,7);
assert.equal(dynamic.goals[7].deleted,true);
assert.ok(!dynamic.tasks.some(t=>t.cat===7));
assert.ok(!dynamic.milestones.some(t=>t.cat===7));
assert.ok(!dynamic.records.some(r=>r.kind==="book"));
assert.ok(!expandDailyPlan(JSON.parse(JSON.stringify(dynamic))).tasks.some(t=>t.cat===7));
assert.equal(activeGoals(dynamic).find(g=>g.cat===8).title,"Demo project");
dynamic=deleteGoal(dynamic,10);
assert.equal(dynamic.log["custom-habit-0"],undefined);
assert.equal(weightedProgress(dynamic, outcomes(dynamic,0))!=null,true);
console.log("Dynamic goal creation, archive, restore, ordering, progress, deletion and persistence tests passed");

// Appearance preferences are validated and isolated from planner data.
const {themes,defaultTheme,normalizeTheme,loadTheme,storeTheme,themeTokens,contrast}=await import("./theme.js");
const fakeStorage={value:null,getItem(){return this.value},setItem(_key,value){this.value=value}};
assert.deepEqual(loadTheme(fakeStorage),defaultTheme);
assert.equal(storeTheme(fakeStorage,{id:"rose"}).id,"rose");
assert.equal(loadTheme(fakeStorage).color, themes[1].color);
assert.deepEqual(normalizeTheme({id:"custom",color:"bad"}),defaultTheme);
assert.equal(storeTheme(fakeStorage,{id:"custom",color:"#0066aa"}).color,"#0066AA");
assert.equal(loadTheme(fakeStorage).id,"custom");
for(const theme of [...themes,{id:"custom",color:"#000000"},{id:"custom",color:"#FFFFFF"}]){
  for(const dark of [true,false]) {
    const tokens=themeTokens(theme,dark);
    assert.ok(Object.values(tokens).every(v=>/^#[0-9a-f]{6}$/i.test(v)));
    assert.ok(tokens["--bg"]!==tokens["--ink"]);
    assert.ok(contrast(tokens["--lavender"],tokens["--theme-button-ink"])>=4.5);
    assert.ok(contrast(tokens["--theme-accent"],tokens["--paper"])>=4.5);
    assert.ok(contrast(tokens["--theme-active"],tokens["--theme-active-ink"])>=4.5);
  }
  assert.notEqual(themeTokens(theme,false)["--bg"],themeTokens(theme,true)["--bg"]);
}
console.log("Theme presets, custom colour, persistence and dark/light tokens passed");

// Local banner preference: built-in options, custom upload constraints and dimensions.
const {bannerPresets,defaultBanner,normalizeBanner,imageSize,validateBannerFile,MAX_STORED_BYTES,MAX_UPLOAD_BYTES}=await import("./banner.js");
assert.ok(bannerPresets.length>=5);
assert.deepEqual(normalizeBanner({id:"unknown"}),defaultBanner);
assert.equal(normalizeBanner({id:"coast",position:"bottom"}).position,"bottom");
assert.equal(normalizeBanner({id:"custom",image:null}).id,"morning");
const bannerBlob=new Blob(["demo"],{type:"image/webp"});
assert.equal(normalizeBanner({id:"custom",image:bannerBlob,imageName:"banner.webp"}).image,bannerBlob);
assert.equal(normalizeBanner({id:"custom",image:new Blob([new Uint8Array(MAX_STORED_BYTES+1)],{type:"image/webp"})}).id,"morning");
assert.deepEqual(imageSize(3600,1200),{width:1800,height:600});
assert.deepEqual(imageSize(1200,3000),{width:400,height:1000});
assert.deepEqual(imageSize(200,100),{width:200,height:100});
assert.throws(()=>validateBannerFile({type:"image/svg+xml",size:12}));
assert.throws(()=>validateBannerFile({type:"image/png",size:MAX_UPLOAD_BYTES+1}));
assert.doesNotThrow(()=>validateBannerFile({type:"image/jpeg",size:1000}));
console.log("Banner options, local image validation, size limits and resizing checks passed");
