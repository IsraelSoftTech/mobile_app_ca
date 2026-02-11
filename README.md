 Student Task Manager (Mobile App)

A simple task management mobile app built with **React Native** and **Expo**. Add, view, mark complete, delete, and edit daily tasks. Data persists using AsyncStorage.

## Requirements
- Node.js (v18+)
- npm or yarn
- Expo Go app on your phone (optional, for device testing)

## Setup & Run
```bash
npm install
npx expo start
```
Then scan the QR code with Expo Go (Android) or the Camera app (iOS), or press `w` for web.

## Project Structure
```
├── App.js                    # Entry: navigation + TaskProvider
├── src/
│   ├── context/
│   │   └── TaskContext.jsx    # Task state & actions (useState, useEffect)
│   ├── storage/
│   │   └── taskStorage.js    # AsyncStorage load/save
│   └── screens/
│       ├── HomeScreen.jsx & HomeScreen.styles.js
│       ├── AddTaskScreen.jsx & AddTaskScreen.styles.js
│       └── EditTaskScreen.jsx & EditTaskScreen.styles.js
├── REPORT.md                 # 1-page project report
└── package.json
```

## Features
- **Home:** List tasks (title, status, creation date), filter (All / Pending / Completed), mark complete, Edit, Delete
- **Add Task:** Input + validation (title required), Add button
- **Edit Task:** Update task title with same validation
- **Persistence:** AsyncStorage (tasks kept after app close)

## Screenshots
Take screenshots of:
1. Home screen (with at least one task)
2. Add Task screen

Place them in a `screenshots` folder when submitting.

## Deliverables
- Source code (this folder as ZIP or GitHub repo)
- Short report: `REPORT.md`
- Screenshots: Home screen, Add task screen
