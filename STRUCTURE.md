# FitVibe Folder Structure

FitVibe is organized as a lightweight Expo + React Native app. The structure keeps feature work modular without requiring heavy local tooling.

```text
fitvibe/
  app/                         Expo Router placeholder for future routing
  src/
    assets/
      fonts/                   App fonts
      icons/                   Static icons
      images/                  Static images and illustrations
    components/                Reusable UI components
      OnboardingComponents.tsx
    constants/                 Theme, spacing, colors, app constants
      theme.ts
    contexts/                  React Context providers
      OnboardingContext.tsx
    features/                  Domain modules
      barcode/                 Expo barcode scanner + Open Food Facts
      nutrition/               Food photo analysis + meal logging
      progress/                Charts, tables, and health metrics
      workouts/                PPL, Upper/Lower, exercise catalog
    hooks/                     Shared custom hooks
    lib/                       Lightweight app clients/helpers
    navigation/                Navigation setup
    screens/                   Top-level app screens
      OnboardingScreen.tsx
    services/                  External services and APIs
      supabase.ts
    store/                     Zustand or future local stores
    types/                     Shared TypeScript types
      index.ts
    utils/                     Pure calculations and formatters
      nutrition.ts
  App.tsx                      App entry point
  app.json                     Expo configuration
  package.json                 Scripts and dependencies
  tsconfig.json                TypeScript configuration
```

## Current First Step

- Onboarding collects name, email, age, gender, height, weight, activity level, and goal.
- `src/utils/nutrition.ts` calculates BMI, TDEE, and calorie/macro targets.
- `src/contexts/OnboardingContext.tsx` keeps onboarding state isolated from the rest of the app.
- `src/components/OnboardingComponents.tsx` provides dark, minimal inputs, buttons, steppers, and macro cards.

## Next Feature Slots

- `src/features/nutrition`: OpenAI Vision meal estimation and food logs.
- `src/features/barcode`: Barcode scan flow and Open Food Facts lookup.
- `src/features/workouts`: Program templates, muscle group metadata, and exercise alternatives.
- `src/features/progress`: Weight charts and weekly macro summaries.
