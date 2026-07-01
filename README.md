# ⚡ WorkFlow — Employee Management System

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![LocalStorage](https://img.shields.io/badge/Storage-LocalStorage-orange?style=for-the-badge)

> A clean, minimal, and fully functional Employee Management System built with React and Tailwind CSS. No backend, no database — just pure frontend logic that actually works.

---

## What is this?

I built WorkFlow because I wanted to challenge myself to create something that feels like a real product — not just another tutorial todo app. The idea was simple: give admins a place to manage their team and tasks, and give employees a personal dashboard to track their work. Everything runs on localStorage so you can clone it, open it, and it just works.

---

## What it does

The app has two completely separate experiences depending on who logs in.

**Admin side** — you can create tasks with a title, description, due date, category, priority level, estimated hours, and tags. You assign each task to a specific employee and you can track everyone's progress from one place. There's a team view that shows each employee's completion rate with a progress bar, and a task table with search and filter so you're not drowning in data.

**Employee side** — when you log in as an employee you only see your own tasks. Each task shows you the full details and gives you action buttons depending on where the task is. New tasks can be accepted or rejected. Active tasks can be marked complete or failed. Once a task is done it shows a clean status label. Simple and to the point.

The whole thing is responsive so it works on mobile too.

---

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@company.com | admin123 |
| Employee | alex@company.com | emp123 |
| Employee | maya@company.com | emp123 |
| Employee | james@company.com | emp123 |
| Employee | priya@company.com | emp123 |

---

## How to run it locally

```bash
git clone https://github.com/AnkitPrashar/EMS--Employee-Management-System.git
cd  ems
npm install
npm run dev
```

Open `http://localhost:5173` and you're good to go.

---

## What I learned building this

Context API finally made sense to me on this project. I knew what it was but never really needed it until I had to share the logged-in user's data across 10 different components. Once I set up AuthContext properly, everything just clicked.

Breaking the app into small components was another big one. I started messy — and slowly pulled things apart into TaskCard, Badge, StatCard and so on. That process taught me more about component design than any tutorial did.

Writing a custom `useLocalStorage` hook was something about but turned out simpler than expected. Using it felt clean and I finally understood why hooks exist beyond just useState.

---

## Challenges I ran into

**Folder names breaking imports** — I named folders with capital letters like `Admin` and `Auth` but wrote import paths in lowercase. Windows didn't complain but Vite did. Spent way too long staring at the same error before realising the folder name and the import path didn't match. Fixed it by making everything consistent.

**Two dashboards, one app** — figuring out how to show the admin dashboard to admins and the employee dashboard to employees without React Router was confusing at first. I ended up checking the logged-in user's role in App.jsx and rendering the right component from there. Sounds simple but getting the session to survive a page refresh took some thinking.

**Task updates not syncing** — when an employee changed a task status it wasn't showing up on the admin side. The fix was lifting the tasks state up to App.jsx and passing it down properly. Before that I had state living in the wrong place and components weren't talking to each other correctly.

**Small UI things took the longest** — the hover-to-show delete button on the task table took me way longer than it should have. Turns out I just needed to put `group` on the parent element and `group-hover` on the button. Ten minutes of actual fix, two hours of confusion getting there.

---

 ## How AI helped me in this project

I used AI as a coding partner throughout this build, not to write everything for me but to move faster and learn while doing it.

When my component structure was getting messy, I described what I was trying to do and got back a cleaner way to organize things. When a bug had me stuck for an hour, talking it through with AI got me to the fix in minutes. It's like having someone to rubber duck debug with at 2am who actually knows the answer.

The UI improved a lot because of it too. I had the layout working but it looked basic. AI suggested better spacing, color combinations, hover states and little details like progress bars and badge styles that made it feel like a real product instead of a practice project.

The biggest thing I got from using AI was understanding *why* something works, not just copying code. I'd ask it to explain the fix and that's where the actual learning happened.

It didn't build this for me — but it made me build it better.

---

## Author

Built by someone who learns best by actually building things and breaking them along the way.

If you want to connect or just say hi — find me on **[LinkedIn](
https://www.linkedin.com/in/ankitprashar15)** or drop a ⭐ on the repo. It genuinely makes my day.

> *"The best way to learn is to build something you'd actually use."*
