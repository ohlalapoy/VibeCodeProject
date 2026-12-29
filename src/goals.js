// Keep original numeric categories stable so old backups and specialized pages remain compatible.
export const goalTypes = {
  numeric: "ตัวเลข|Numeric target",
  percentage: "เปอร์เซ็นต์|Percentage",
  checklist: "รายการงาน|Checklist",
  habit: "จำนวนวันที่ทำได้|Habit days",
};
export const goalColors = {
  "#DED8FA": "ลาเวนเดอร์|Lavender", "#C9DEF5": "ฟ้า|Sky",
  "#F5D5E1": "ชมพู|Rose", "#BCE5CE": "เขียว|Mint",
  "#F9D98B": "เหลือง|Honey", "#F5DAC4": "พีช|Peach",
  "#D8CCF5": "ม่วง|Violet", "#F4E0EB": "ชมพูอ่อน|Blush",
};
export const goalIcons = {
  target: "เป้าหมาย|Target", book: "หนังสือ|Book", leaf: "ใบไม้|Leaf",
  sparkles: "ประกาย|Sparkles", heart: "หัวใจ|Heart", wallet: "กระเป๋าเงิน|Wallet",
  plane: "เดินทาง|Travel", code: "โปรเจกต์|Project", checklist: "รายการ|Checklist",
};
export const goalActive = (s, c) => !!s.goals[c] && !s.goals[c].archived && !s.goals[c].deleted;
export const activeGoals = (s) => s.goals.filter(g => goalActive(s,g.cat)).sort((a,b)=>(a.order??a.cat)-(b.order??b.cat));
export const goalName = (s,c) => s.goals[c]?.title || "";
export const recordCat = (r) => {
  if (Number.isInteger(r.cat) && (r.kind === "goalProgress" || r.kind === "goalNote")) return r.cat;
  return { course:0, semester:0, assignment:0, study:0, exam:1, cyber:1, language:2, languageGoal:2, health:3, money:4, debt:4, payment:4, trip:5, physics:6, book:7 }[r.kind];
};
export const habitCat = (h) => Number.isInteger(h.cat) ? h.cat : ({h0:0,h1:1,h2:2,h3:3,h4:3,h5:4,h7:3,"screen-free":7})[h.id];
export const visibleTasks = (s) => s.tasks.filter(t => goalActive(s,t.cat));
export const visibleMilestones = (s) => s.milestones.filter(t => goalActive(s,t.cat));
export const visibleRecords = (s) => s.records.filter(r => recordCat(r) == null || goalActive(s,recordCat(r)));
export const visibleHabits = (s) => s.habits.filter(h => habitCat(h) == null || goalActive(s,habitCat(h)));
export const goalWeight = (s) => activeGoals(s).reduce((sum,g)=>sum+(+g.weight||0),0);
export const weightedProgress = (s, values) => {
  const goals = activeGoals(s), weight = goalWeight(s);
  return weight && goals.some(g=>values[g.cat]!=null) ? goals.reduce((sum,g)=>sum+(values[g.cat]||0)*(+g.weight||0),0)/weight : null;
};
export function createGoal(s, fields) {
  const cat = Math.max(8,s.goals.length);
  const order = Math.max(-1,...s.goals.map(g=>g.order??g.cat))+1;
  const goal = {...fields,cat,order,custom:true,archived:false,deleted:false};
  return {...s,goals:[...s.goals,goal]};
}
export function archiveGoal(s,c,archived=true) {
  return {...s,goals:s.goals.map(g=>g.cat===c&&!g.deleted?{...g,archived}:g)};
}
export function moveGoal(s,c,delta) {
  const list=activeGoals(s), index=list.findIndex(g=>g.cat===c), destination=index+delta;
  if(index<0||destination<0||destination>=list.length)return s;
  [list[index],list[destination]]=[list[destination],list[index]];
  const orders=new Map(list.map((g,i)=>[g.cat,i]));
  return {...s,goals:s.goals.map(g=>orders.has(g.cat)?{...g,order:orders.get(g.cat)}:g)};
}
export function deleteGoal(s,c) {
  const ids=new Set(s.habits.filter(h=>habitCat(h)===c).map(h=>h.id));
  const log=Object.fromEntries(Object.entries(s.log).filter(([k])=>![...ids].some(id=>k.startsWith(id+"-"))));
  const checks=c===1?Object.fromEntries(Object.entries(s.checks).filter(([k])=>!k.startsWith("cert"))):s.checks;
  return {...s,goals:s.goals.map(g=>g.cat===c?{cat:c,title:"",target:0,weight:0,deleted:true,archived:true}:g),
    tasks:s.tasks.filter(t=>t.cat!==c),milestones:s.milestones.filter(t=>t.cat!==c),
    records:s.records.filter(r=>recordCat(r)!==c),habits:s.habits.filter(h=>habitCat(h)!==c),log,checks,plans:c===1?{}:s.plans};
}
export function customOutcome(s,g,date,days) {
  const pct=(n,d)=>d>0?Math.max(0,Math.min(100,100*n/d)):null;
  if(g.type==="habit"){
    const ids=s.habits.filter(h=>habitCat(h)===g.cat).map(h=>h.id);
    const count=days.filter((d,i)=>d<=date&&ids.some(id=>s.log[id+"-"+i]===1)).length;
    return pct(count,+g.target);
  }
  if(g.type==="checklist"){
    const entries=[...s.tasks.filter(t=>t.cat===g.cat&&t.date<=date&&t.status!=="rest").map(t=>t.status==="done"),...s.milestones.filter(t=>t.cat===g.cat&&t.date<=date).map(t=>!!t.done)];
    return pct(entries.filter(Boolean).length,entries.length);
  }
  const latest=s.records.filter(r=>r.kind==="goalProgress"&&r.cat===g.cat&&r.date<=date).sort((a,b)=>a.date.localeCompare(b.date)).at(-1);
  return latest ? pct(+latest.value,g.type==="percentage"?100:+g.target) : null;
}
