# Plant Diary

A mobile app (Expo + React Native) to keep a diary of your plants: their photo, their place and the date of their last watering, so you never forget to water them.

## Features

- **My plants**: list of the plants with photo, name and place. Plants that need water show "Needs water" and come first. A message is shown when the list is empty.
- **Add a plant**: name, place, watering frequency (every N days) and a photo from the camera or the gallery. The form refuses an empty name or place, and a refused camera permission shows a message without stopping the app.
- **Plant page**: photo and details, a **Watered today** button, **Share** and **Remove** (with confirmation).
- Plants are saved on the phone (AsyncStorage) and are still there when the app is reopened.

## Screenshots

TODO: add 2 or 3 screenshots here, for example `![My plants](screenshots/home.png)`

## Video demonstration

TODO: add the link to the 2-3 minute video (unlisted YouTube or Google Drive).

## Installation

```
git clone https://github.com/lolosbatata-ctrl/plant-diary.git
cd plant-diary
npm install
npx expo start
```

Then press `a` for the Android emulator or `w` for the browser.

## Code overview

- `src/context/PlantsContext.tsx`: the list of plants shared by all screens, saved and loaded with AsyncStorage
- `src/lib/plants.ts`: the rule that decides if a plant needs water
- `src/components/PlantCard.tsx`: the card shown in the list (typed props)
- `src/app/index.tsx`, `add.tsx`, `plant/[id].tsx`: the three screens
