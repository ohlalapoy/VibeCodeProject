<div align="center">

# 2027 LIFE OS

**A calm, bilingual planner — shown with fictional demo data.**

**A personal project, 100% vibe-coded with AI. Built to replace the templates and habit tracker subscription I was paying for every year, and to give me an app I can customize whenever I need.**

A local-first React app for goals, habits, projects, budgets, and reflection.

`React` · `Vite` · `Tailwind CSS` · `Recharts` · `IndexedDB` · `Vibe Coding`

</div>

## 🖼️ Application preview

### Application architecture

![Local-first LIFE OS application architecture](docs/App_Architecture.png)

### Demo screenshots

**Dashboard — an overview of your goals and progress**

![Illustrative demo dashboard](docs/Dashboard.jpg)

**Daily tasks and habit calendar**

![Illustrative demo daily tasks and habit calendar](docs/Habit_Track_calendar.jpg)

**Goal tracking and progress**

![Illustrative demo goal tracking](docs/goal_tracks.jpg)

**Customize your goals**

![Illustrative demo goal customization](docs/customize_goal.jpg)

> These existing screenshots illustrate the demo experience; appearance and banner options may differ in the latest version.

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

All sample figures are illustrative only. Rename or replace these areas to make the planner your own.

## 💜 Current features

| Feature | What you can do |
|---|---|
| Dashboard | View weighted annual goal outcomes, daily progress, habit consistency, milestones and active goal cards. |
| Dynamic life areas | Add, edit, reorder, archive, restore or permanently delete goals; customize title, target, weight, colour and icon. |
| Goal tracking | Choose numeric targets, manual percentages, checklists or habit-day targets for new goals; log progress, tasks, milestones and notes. |
| Daily focus | Complete, defer and reschedule generated tasks; schedule rest days. |
| Calendar | Switch between year, month, week and day views, filter tasks and use drag-and-drop. |
| Specialized workspaces | Use existing course, project-study, communication, wellness, budget, outing and hobby trackers. |
| Habits, journal and reading | Track daily habits, reflections, notes, attachments and books. |
| Reports | Visualize outcome and activity metrics, with export options. |
| Theme customization | Choose six colour presets or a custom colour, independently of Light/Dark mode. |
| Dashboard banner | Choose a landscape, use theme colour only, or add a personal image kept locally. |
| Local-first storage | Save planner records to IndexedDB, with JSON export/import and no account or cloud database required. |
| Demo mode | Start with fictional editable examples, and reset demo records after confirmation. |
| Bilingual interface | Thai/English, responsive layout and quick search (`Ctrl/Cmd + K`). |

### 1. Dynamic goals and sidebar

Open **Goals → Manage life areas**:

- Select **Add goal** and choose a tracking type: numeric target, percentage, checklist or habit days.
- Edit the goal's title, target, weight, colour and icon; move active goals up or down.
- **Archive** hides a goal from active navigation and calculations while retaining its records. Restore it from **Archived goals**.
- **Delete** permanently removes the goal's associated tasks, milestones, habits and records after confirmation. Export a backup first if needed.
- Active goals automatically populate the sidebar, dashboard, calendar, task filters and weighted outcome calculations. New goals get their own workspace.

Some existing specialized forms retain their underlying schema (including grade calculations, exam records and study logs) for compatibility with existing saves. Their public defaults are synthetic; not every specialized form has been generalized.

### 2. Personalize the theme

Open **Settings → Appearance**:

- Six presets: Lavender, Rose, Mint, Ocean, Peach and Slate.
- Pick a custom colour or reset to the default lavender.
- Switch between Light and Dark modes independently of the selected colour.
- Shared charts, navigation and progress indicators follow the theme; individual goal colours remain independent.
- Theme preferences are saved in browser localStorage without changing planner records.

### 3. Customize the dashboard banner

Open **Settings → Dashboard banner**, or select the pencil icon on the dashboard banner.

- Five landscapes: Lavender morning, Quiet lake, Ocean coast, Misty forest and Sunset dunes.
- Theme-colour-only mode, live preview and Top / Center / Bottom positioning.
- Upload your own JPG, PNG or WebP (up to 10 MB). The browser optimizes it to fit within 1800 × 1000 pixels and 768 KiB before saving a single image locally.
- Replace or remove the saved image, or switch back to a preset. No upload to a server is needed.

Uploaded banner images do not sync across devices and are not included in the goal JSON backup.

### 4. Backup and restore

Open **Settings → Backup & restore** to export or import planner records as JSON. **Reset demo** restores the fictional sample planner after confirmation. Back up your data before deleting goals, resetting the demo or clearing browser storage.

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

## 💾 Where your data lives

| Data | Storage | Included in planner JSON backup? |
|---|---|---|
| Goals, tasks, habits, milestones, notes and planner records | Browser IndexedDB | Yes |
| Theme colour and display mode | Browser localStorage | No |
| Banner selection and custom image | Separate IndexedDB entry | No |

Data is specific to the browser profile and site origin. Clearing site data or switching browsers can remove or separate your local workspace; there is no automatic cross-device sync. JSON backups may contain sensitive records and attachments and are not encrypted by the app. Keep them somewhere safe.

## 📁 Project structure

```text
VibeCodeProject/
├── docs/                          # Architecture and demo screenshots
├── public/                        # Preset landscape images (including banners/)
├── src/
│   ├── os.jsx                      # UI and demo mode
│   ├── os.css                      # Styling
│   ├── life.js                     # Fictional defaults and goal logic
│   ├── milestones.js               # Demo-friendly annual roadmap
│   ├── fields.js                    # Forms and data fields
│   ├── model.js                     # Dates and migration
│   ├── goals.js                     # Dynamic goals and outcome helpers
│   ├── theme.js                     # Theme presets and colour tokens
│   ├── banner.js                    # Banner presets, validation and optimization
│   └── life.test.js                 # Goal, theme and banner logic assertions
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 🔒 Privacy and demo safety

- The repository's default labels, targets, generated tasks, and milestones are **fictional**. The illustration is also fictional.
- Personal records are stored **locally in your own browser** (IndexedDB). This repository does not sync them to GitHub.
- This demo uses an isolated IndexedDB key. Older personal browser data is not opened automatically; export JSON from the old version and import intentionally if needed.
- Existing browser data is **not automatically overwritten** when you update the source. Previously created local records can still include private goals.
- JSON exports can contain sensitive notes and attachments. Keep backups outside the public repository.
- Publishing source code publicly also exposes **past commits**. Updating current files does **not** remove content from Git history, forks, caches, existing deployments or screenshots. Review your commit history and published Pages before sharing.

## 🗺️ Planned work (not implemented yet)

The current release is a browser-based web application, not an App Store release. Future work under consideration includes a mobile-first UI, iOS packaging with Capacitor, dependency / supply-chain review aligned with OWASP Mobile, hardened local storage, encrypted backups and on-device testing. These are roadmap items, not existing security guarantees or completed features.

## 🇹🇭 เกี่ยวกับโปรเจกต์

**2027 LIFE OS** เป็นเว็บแอปติดตามเป้าหมายและกิจวัตรประจำวัน พัฒนาด้วย React ผ่านกระบวนการ Vibe Coding เก็บข้อมูลไว้ในเบราว์เซอร์ รองรับภาษาไทย/อังกฤษ และมีโหมด Demo แยกจากข้อมูลที่ใช้งานจริง

**ฟีเจอร์ล่าสุด:** เพิ่ม/แก้ไข/จัดลำดับ/ซ่อน/กู้คืน/ลบ Goal ได้ โดย Sidebar และ Dashboard ปรับตาม Goal ที่เปิดใช้งาน เปลี่ยนสีธีมและ Light/Dark Mode ได้ รวมถึงเลือกภาพ Banner หรืออัปโหลดภาพของตัวเอง ภาพที่อัปโหลดจะถูกย่อขนาดและเก็บในเบราว์เซอร์ ไม่ส่งขึ้นเซิร์ฟเวอร์ และไม่รวมอยู่ในไฟล์สำรอง Goal

**ข้อมูลเป้าหมาย ตัวเลข งบประมาณ งาน และตัวอย่างภาพใน Repository นี้เป็นข้อมูลสมมติสำหรับสาธิต** ไม่ใช่แผนชีวิตหรือเป้าหมายส่วนตัวของผู้พัฒนา

> หมายเหตุ: ข้อมูลในเบราว์เซอร์เดิมและ Git history ไม่ได้ถูกลบโดยการปรับข้อมูลตัวอย่างในโค้ด ควรตรวจสอบก่อนแชร์

## 🤖 Development note

AI-assisted, single-user local-first experiment. README images are provided for project demonstration. No explicit source-code license has been selected.
