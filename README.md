<div align="center">

# 2027 LIFE OS

**365 days of intentional growth.**

**This project created from my personal use, as I pay for subscription and new template for Habit tracker every year so I created this application for personal use and to reduce my own expense from buysing new templates and yaerly subscriptions** 
A pastel, bilingual personal productivity web app designed to turn annual resolutions into small, achievable daily actions.

`React` · `Vite` · `Tailwind CSS` · `Recharts` · `IndexedDB` · `Vibe Coding`

</div>

![2027 LIFE OS dashboard design preview — lavender workspace with eight pastel goal cards, daily tasks and calendar](docs/dashboard-preview.png)

*Visual design preview (AI-generated mockup). The running app uses the same lavender design system; exact layout, tasks and values are dynamic.*

## ✨ About the project

**2027 LIFE OS** is a single-user, local-first goal and habit tracker for January 1–December 31, 2027. It brings planning, progress tracking and reflection into one calm workspace — without requiring a backend, external accounts or API keys.

I built this small project through **vibe coding**: turning a personal vision board into a functional React application, iterating on the interface and logic with AI-assisted development.

The aim is to make long-term goals manageable by combining measurable outcomes with repeatable actions. Instead of treating a completed habit as the same thing as reaching a goal, the app tracks both separately.

## 🌷 Eight life areas

| Goal | Focus | Default color |
|---|---|---|
| 🎓 Academic | GPA 4.00; coursework and daily review | Lavender `#DED8FA` |
| 🛡️ Cybersecurity | Security+, CISSP and OSCP learning roadmaps | Blue `#C9DEF5` |
| 🗣️ Languages | Mandarin and French practice | Pink `#F5D5E1` |
| 🌿 Health & Fitness | Wellness, activity and health journal | Mint `#BCE5CE` |
| 💰 Monthly Savings | ฿25,000 per month; scheduled on the last day of each month | Yellow `#F9D98B` |
| ✈️ Travel | Japan and China trip planning | Peach `#F5DAC4` |
| ⚛️ Quantum & Physics | Topic-based daily study and learning roadmap | Lilac `#D8CCF5` |
| 📚 Reading & Digital Detox | Read at least five books in 2027 and make time away from screens | Rose `#F4E0EB` |

The saved state starts without personal records. The example goal targets are customizable where supported in the app.

## 💜 Features

- **Dashboard:** weighted annual outcome, daily task progress, consistency, upcoming milestones and goal progress rings.
- **Daily planning:** a preconfigured 365-day roadmap with 2,567 planned tasks, including 12 month-end savings actions and screen-free reading. Add, edit, complete or reschedule tasks, and mark rest days.
- **Calendar:** annual, monthly, weekly and daily views, category and status filters, and drag-and-drop scheduling.
- **Goal workspaces:** coursework and GPA, cybersecurity certification records, language study logs, wellness, savings, trips, physics study and a personal bookshelf.
- **Habit tracker & journal:** record routines, notes, reflections and supporting attachments.
- **Reports:** progress and completion charts, milestones, period summaries and report exports.
- **Local-first storage:** IndexedDB preserves records between visits, with JSON backup/import and a separate demonstration mode.
- **Accessibility & navigation:** Thai/English interface, dark mode, responsive layout and keyboard search (`Ctrl/Cmd + K`).

## 🎨 Design system

The design is inspired by a soft, minimal productivity planner: rounded 24–28px cards, full-color pastel categories, subtle borders, a scenic lavender hero, compact navigation and a readable typography system.

| Role | Color |
|---|---|
| Primary / accent | `#B9ACF5` |
| Hover | `#A699E9` |
| Soft lavender | `#DED8FA` |
| Background | `#FAF9FD` |
| Surface | `#FFFFFF` |
| Text | `#252139` |

**Typography:** Inter, Plus Jakarta Sans and Noto Sans Thai.  
**Icons:** Lucide.

## 🛠️ Tech stack

| Tool | Purpose |
|---|---|
| React 19 | Component-based application UI |
| Vite | Development and production build |
| Tailwind CSS 4 + custom CSS | Responsive design and theme |
| Recharts | Progress charts and analytics |
| idb-keyval / IndexedDB | Local persistence |
| Lucide React | Interface icons |
| Fontsource | Self-hosted fonts |
| Node.js test assertions | Tests for scheduling, calculations and migration |

## 🚀 Run locally

**Requirements:** Node.js 22.12+ (Node.js 24 recommended) and npm.

After cloning or extracting the repository, open the project folder in VS Code and run:

```bash
npm ci
npm run dev
```

Open the URL shown in your terminal (usually `http://localhost:5173`).

Other useful commands:

```bash
npm test        # Run scheduling, progress, migration and calculation tests
npm run build   # Generate production files in dist/
npm run preview # Preview the production build locally
```

No API key, .env file, server database or login setup is required.

## 📁 Project structure

```text
2027-life-os/
├── .github/workflows/pages.yml   # Optional GitHub Pages deployment
├── docs/
│   └── dashboard-preview.png    # Design preview for this README
├── public/
│   ├── lavender-lake.png
│   └── lavender-morning.png
├── src/
│   ├── os.jsx                   # React application and feature components
│   ├── os.css                   # Theme, layout and responsive styles
│   ├── life.js                  # Goal logic, schedule and calculations
│   ├── fields.js                # Form and data-field definitions
│   ├── milestones.js            # Monthly learning and goal roadmaps
│   ├── model.js                 # Date helpers and legacy migration
│   └── life.test.js             # Logic tests
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### How the logic works

- `initial()` in `life.js` builds an empty personal workspace and its 2027 schedule.
- `monthEnd()` makes savings tasks occur only on the final day of each month.
- `taskRate()` measures completed actions; rest days do not count against progress.
- `outcomes()` calculates measurable goal results separately from task completion. The report uses the configured goal weights for the annual outcome.
- `booksFinished()` counts distinct completed books; five completed books meet the default reading goal.
- `expandDailyPlan()` migrates older saves while preserving recorded completion and applicable records.

## 🔒 Data and privacy

The application stores personal records in the browser (IndexedDB), and preference settings in localStorage. Data is not synced between devices or sent to a backend. Clearing browser/site storage may remove saved records.

- Use **Settings → Export JSON** to make a backup.
- Import an existing backup through **Settings → Import JSON**. Import replaces the active mode's data after confirmation.
- **Open demo** displays synthetic examples in separate storage; exit demo to return to personal data.
- The repository does **not** contain exported personal records, real completion history, passwords or private hosting configuration.
- An independent GitHub Pages deployment is a different browser origin: it does not automatically import records from the existing website.
- Keep JSON backups private and outside the repository. They can contain private entries and attachments.

This is a personal single-user browser app, not a server-authenticated or multi-user service. If published through GitHub Pages, the app code and preset goal plan may be publicly visible, depending on repository/Pages settings.

## 🌐 Publish on GitHub Pages (optional)

1. Create an empty GitHub repository named `2027-life-os`.
2. Extract the project ZIP and open the extracted **2027-life-os** folder.
3. Initialize Git and push the files (including `.github`) to your repository:

```bash
git init
git add .
git commit -m "Initial release of 2027 LIFE OS"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/2027-life-os.git
git push -u origin main
```

4. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
5. Open **Actions → Deploy LIFE OS to GitHub Pages → Run workflow** if the initial push did not deploy.
6. After successful deployment, GitHub will display your Pages URL.

The workflow installs dependencies, runs tests, builds the app and deploys the `dist/` output. Relative asset paths allow the app to run under a repository subdirectory.

## 🇹🇭 เกี่ยวกับโปรเจกต์

2027 LIFE OS คือเว็บแอปส่วนตัวสำหรับวางแผนและติดตามเป้าหมายตลอดปี 2027 มีเป้าหมาย 8 ด้าน พร้อม Task รายวัน ปฏิทิน Habit Tracker ชั้นหนังสือ บันทึกการเงิน และรายงานความก้าวหน้า ธีม Lavender แบบการ์ดพาสเทลขอบมน รองรับภาษาไทยและอังกฤษ และเก็บข้อมูลในเบราว์เซอร์ของผู้ใช้

โปรเจกต์นี้สร้างขึ้นเพื่อทดลอง Vibe Coding และนำ AI มาช่วยพัฒนาไอเดียให้กลายเป็นเว็บแอปที่ใช้งานได้จริง

## 🤖 Development note

This is an AI-assisted personal project, designed and refined through iterative user feedback. The landscape artwork and README design preview are AI-generated. This export contains source code and a starter plan, not anyone's private tracker history.

No explicit source-code license has been selected for this repository yet. Choose a license before inviting others to reuse or redistribute the project.
