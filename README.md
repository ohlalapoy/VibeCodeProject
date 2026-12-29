<div align="center">

# 2027 LIFE OS

**A calm, bilingual planner — shown with fictional demo data.**

**A personal project, 100% vibe-coded with AI. Built to replace the templates and habit tracker subscription I was paying for every year, and to give me an app I can customize whenever I need.**

A local-first React app for goals, habits, projects, budgets, and reflection.

`React` · `Vite` · `Tailwind CSS` · `Recharts` · `IndexedDB` · `Vibe Coding`

</div>

**Application Architect**
![Illustrative LIFE OS demo dashboard — all goals and sample records are fictional](docs/App_Architecture.png)

**DEMO Application**

Dashboard to summarize your goals
![Illustrative LIFE OS demo dashboard — all goals and sample records are fictional](docs/Dashboard.jpg)

You can Track small tasks for each goals
![Illustrative LIFE OS demo dashboard — all goals and sample records are fictional](docs/Habit_Track_calendar.jpg)

Track your progress, what have you done so far !! :)
![Illustrative LIFE OS demo dashboard — all goals and sample records are fictional](docs/goal_tracks.jpg)

Customize your goal at anytime 
![Illustrative LIFE OS demo dashboard — all goals and sample records are fictional](docs/customize_goal.jpg)


## ✨ About

**2027 LIFE OS** is a single-user, local-first planner covering January–December 2027. It tracks goal outcomes separately from daily actions, and offers a calendar, journal, habit tracker, reports, and JSON backup.

This publicly shareable repository uses **fictional sample goals, tasks, milestones, budget figures, and demo records**. The examples are not the developer's personal 2027 plans.

## 🌷 Example life areas (fictional)

| Area | Example activity |
|---|---|
| 🎨 Creative Learning | Explore creative skills and make small projects |
| 🧩 Digital Projects | Plan, build, test and share a mini project |
| 💬 Communication Skills | Practice writing and presentations |
| 🌿 Wellness | Log movement, rest and wellbeing |
| 💰 Budgeting | Track a fictional ฿3,000 monthly budgeting target |
| 🗺️ Weekend Adventures | Plan a nature outing or a city day trip |
| ✨ Hobbies & Ideas | Try crafts, photography, and creative experiments |
| 📚 Reading & Screen-Free Time | Read five example books and make time off-screen |

Goal labels, targets, records and schedules can be adjusted in the app.

### Dynamic Life Areas

Go to **Goals → Manage life areas** to add, edit, reorder, archive, restore, or permanently delete a goal. The sidebar, dashboard, calendar, task filters and progress calculations follow the active goals automatically. New goals support numeric targets, manual percentages, checklist progress and habit-day targets. Existing specialized workspaces retain their own trackers. Archive keeps related records; delete removes associated data after confirmation. Export a JSON backup before deleting if you want to keep a copy.
 The sample figures are **illustrative only**.

## 💜 Features

- **Dashboard:** weighted annual outcome, daily progress, habit consistency, milestones and customizable pastel goal cards.
- **Daily focus:** generated 2027 tasks with completion, deferral, rescheduling and rest days.
- **Calendar:** year, month, week and day views with filtering and drag-and-drop.
- **Goal workspaces:** customizable goals plus specialized course, project-study, communication, wellness, budget, outing and hobby logs.
- **Habit tracker, journal and reading:** daily habits, reflections, notes, attachments and books.
- **Reports:** progress charts, activity metrics and export options.
- **Local-first:** records persist in browser IndexedDB; JSON import/export is supported.
- **Demo-first:** opens with fictional, editable examples in a separate browser storage key. Settings → Reset demo restores the sample dataset after confirmation.
- **Accessibility:** Thai/English interface, dark mode, responsive layout and quick search (`Ctrl/Cmd + K`).

### A note about specialized workspaces

Some workspace forms keep their original underlying schema (such as grade calculations, exam records and study logs) for compatibility with existing saves. Their public **default goals and example content are synthetic**; the tracker is a customizable template, not a promise that every form has been generalized.

- **Appearance:** Settings → Appearance offers six colour presets (Lavender, Rose, Mint, Ocean, Peach, Slate), a custom colour picker, and independent Light/Dark modes. Colours apply to the application chrome, shared charts and progress indicators; goal-specific colours remain separate. Appearance is saved in browser localStorage without changing planner records.

- **Dashboard banner:** choose five landscape images or theme-only mode, set the vertical image position, or upload a JPG/PNG/WebP (up to 10 MB). Custom images are optimized to at most 1800×1000 and 768 KiB before being saved as one local IndexedDB image; the original is not uploaded to a server. Banner preferences persist on this browser and are independent of goal backups. Removing or replacing the custom image frees its logical storage entry.

## 🎨 Design system

Soft lavender and pastel category cards, rounded surfaces and readable typography. Main accent `#B9ACF5`; background `#FAF9FD`; text `#252139`. Typography: Inter, Plus Jakarta Sans and Noto Sans Thai. Icons: Lucide.

## 🛠️ Tech stack

React 19, Vite, Tailwind CSS 4 + custom CSS, Recharts, idb-keyval / IndexedDB, Lucide React, Fontsource and Node.js assertions.

## 🚀 Run locally

Requires Node.js 22.12+ (Node.js 24 recommended) and npm.

```bash
npm ci
npm run dev
```

Open the local URL (usually `http://localhost:5173`). You can also run:

```bash
npm test
npm run build
npm run preview
```

No account, API key or backend is required.

## 📁 Project structure

```text
VibeCodeProject/
├── docs/dashboard-preview-demo.svg  # Fictional demo illustration
├── public/                         # Lavender scenery assets
├── src/
│   ├── os.jsx                      # UI and demo mode
│   ├── os.css                      # Styling
│   ├── life.js                     # Fictional defaults and goal logic
│   ├── milestones.js               # Demo-friendly annual roadmap
│   ├── fields.js                    # Forms and data fields
│   ├── model.js                     # Dates and migration
│   └── life.test.js                 # Logic assertions
├── index.html
├── package.json
└── README.md
```

## 🔒 Privacy and demo safety

- The repository's default labels, targets, generated tasks, and milestones are **fictional**. The illustration is also fictional.
- Personal records are stored **locally in your own browser** (IndexedDB). This repository does not sync them to GitHub.
- This demo uses an isolated IndexedDB key. Older personal browser data is not opened automatically; export JSON from the old version and import intentionally if needed.
- Existing browser data is **not automatically overwritten** when you update the source. Previously created local records can still include private goals.
- JSON exports can contain sensitive notes and attachments. Keep backups outside the public repository.
- Publishing source code publicly also exposes **past commits**. Updating current files does **not** remove content from Git history, forks, caches, existing deployments or screenshots. Review your commit history and published Pages before sharing.

## 🇹🇭 เกี่ยวกับโปรเจกต์

**2027 LIFE OS** เป็นเว็บแอปติดตามเป้าหมายและกิจวัตรประจำวัน พัฒนาด้วย React ผ่านกระบวนการ Vibe Coding เก็บข้อมูลไว้ในเบราว์เซอร์ รองรับภาษาไทย/อังกฤษ และมีโหมด Demo แยกจากข้อมูลที่ใช้งานจริง

**ข้อมูลเป้าหมาย ตัวเลข งบประมาณ งาน และตัวอย่างภาพใน Repository นี้เป็นข้อมูลสมมติสำหรับสาธิต** ไม่ใช่แผนชีวิตหรือเป้าหมายส่วนตัวของผู้พัฒนา

> หมายเหตุ: ข้อมูลในเบราว์เซอร์เดิมและ Git history ไม่ได้ถูกลบโดยการปรับข้อมูลตัวอย่างในโค้ด ควรตรวจสอบก่อนแชร์

## 🤖 Development note

AI-assisted, single-user local-first experiment. README images are provided for project demonstration. No explicit source-code license has been selected.
