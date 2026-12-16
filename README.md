# TaskMate – React Native To-Do Application

A beginner-friendly mobile To-Do application built with **React Native, Expo and TypeScript**. It demonstrates reusable UI components, multi-screen navigation, input validation, task categories, local storage and basic tests.

## Features

- Add tasks with a title and category.
- Delete tasks.
- Mark tasks as completed or active.
- Filter tasks by All, Personal, College and Work.
- View task details on a separate screen.
- Validate empty, too-short and too-long task titles.
- Save tasks locally with AsyncStorage.
- Responsive layouts using React Native Flexbox.

## Tech stack

- React Native + Expo
- TypeScript
- React Navigation (native stack)
- AsyncStorage
- Jest + jest-expo

## Project structure

```text
TaskMate_React_Native/
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── babel.config.js
├── jest.config.js
├── README.md
├── assets/                  # Add app icons and other image assets here
├── docs/
│   └── screenshots/         # UI preview images for project documentation
├── src/
│   ├── components/
│   │   ├── CategoryPill.tsx
│   │   └── TaskCard.tsx
│   ├── context/
│   │   └── TaskContext.tsx
│   ├── navigation/
│   │   ├── AppNavigator.tsx
│   │   └── types.ts
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── AddTaskScreen.tsx
│   │   └── TaskDetailsScreen.tsx
│   ├── types/
│   │   └── task.ts
│   └── utils/
│       └── validation.ts
└── tests/
    └── validation.test.ts
```

## Requirements

- Node.js LTS
- npm
- Android Studio emulator or Expo Go on a compatible phone
- Git (for GitHub upload)

## Run the project

1. Download or clone this repository.
2. Open a terminal inside the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start Expo:

   ```bash
   npx expo start
   ```

5. To run on Android, press `a` in the Expo terminal (with an emulator running), or scan the QR code using Expo Go.
6. To run on iOS, use a Mac with the iOS Simulator and press `i`.

## Run tests

```bash
npm test
```

The included tests cover:
- Empty task title validation
- Minimum title length
- Valid task title
- Maximum title length
- Supported and unsupported categories

## Screenshots

See [`docs/screenshots/`](docs/screenshots/) for UI preview images.

### Home screen
![TaskMate home screen preview](docs/screenshots/home-screen-preview.png)

### Add task screen
![Add task screen preview](docs/screenshots/add-task-screen-preview.png)

### Input validation preview
![Validation message preview](docs/screenshots/validation-error-preview.png)

**Note:** The included images are design previews created for documentation. They are not screenshots captured from a running emulator or a completed device test. After running the app, capture real screenshots from your emulator/device and replace or supplement the previews.

## Main navigation routes

| Route | Purpose |
|---|---|
| `Home` | View, filter, complete and delete tasks |
| `AddTask` | Enter a task title and choose a category |
| `TaskDetails` | View task details and change its status |

## Validation rules

- Task title cannot be empty.
- Task title must contain at least 2 characters.
- Task title must not exceed 80 characters.

## GitHub upload

1. Create a new repository on GitHub, for example `taskmate-react-native`.
2. Extract this project ZIP.
3. Open a terminal in the extracted folder.
4. Run:

   ```bash
   git init
   git add .
   git commit -m "Add TaskMate React Native To-Do app"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/taskmate-react-native.git
   git push -u origin main
   ```

Replace `YOUR-USERNAME` with your GitHub username.

## Future improvements

- Add due dates and reminders.
- Add task search.
- Add dark mode.
- Add cloud sync and user accounts.

## License

This project is provided for learning and educational use.
