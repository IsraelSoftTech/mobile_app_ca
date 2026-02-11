# Student Task Manager – Project Report

## App Purpose
Student Task Manager is a simple mobile application that helps users manage daily tasks. Users can add new tasks, view them on a home screen, mark tasks as completed or pending, and delete tasks. Optional features include editing tasks, filtering by status, and viewing task creation dates.

## Tools Used
- **Expo** (managed workflow) – for building and running the React Native app
- **React Native** – UI framework
- **React Navigation** (@react-navigation/native and @react-navigation/native-stack) – screen navigation
- **AsyncStorage** (@react-native-async-storage/async-storage) – local data persistence so tasks survive app restarts
- **React Hooks** – useState and useEffect in functional components

## Key Features Implemented
1. **Home Screen** – Lists all tasks with title and status (Completed/Pending). Filter chips: All, Pending, Completed. Each task shows creation date. Actions: mark complete (tap task), Edit, Delete.
2. **Add Task Screen** – Text input for task title and “Add Task” button. Validation: empty title is rejected with an error message.
3. **Task Actions** – Mark as completed (toggle by tapping task), Delete (with confirmation dialog), and Edit (navigate to Edit Task screen).
4. **Data Persistence** – Tasks are stored with AsyncStorage and loaded on app start; any change is saved automatically.
5. **Navigation** – Stack navigation between Home, Add Task, and Edit Task screens.
6. **Bonus** – Edit task, filter (All/Completed/Pending), task creation date display, and Expo splash screen (configured in app.json).

## File Structure
- `App.js` – Root: TaskProvider, NavigationContainer, Stack navigator
- `src/context/TaskContext.jsx` – Global task state and actions (hooks)
- `src/storage/taskStorage.js` – AsyncStorage load/save helpers
- `src/screens/HomeScreen.jsx` + `HomeScreen.styles.js`
- `src/screens/AddTaskScreen.jsx` + `AddTaskScreen.styles.js`
- `src/screens/EditTaskScreen.jsx` + `EditTaskScreen.styles.js`

Styling is in separate `.styles.js` files using React Native’s StyleSheet (one file per screen/component).
