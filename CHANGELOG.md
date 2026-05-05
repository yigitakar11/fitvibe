# FitVibe - Comprehensive Health & Fitness Application
# React Native (Expo) + Supabase + TypeScript

## 📋 Project Overview

**FitVibe** is a modern, lightweight fitness and health tracking application built with:
- ⚡ React Native (Expo 51) for cross-platform mobile
- 🔐 Supabase for backend + authentication
- 🎨 Modern dark-mode UI with Material Design 3
- 📱 Lightweight, modular architecture (no complex local setup)

---

## 🎯 Completed Features (Phase 1)

### ✅ Project Foundation
- [x] Modular folder structure
- [x] TypeScript configuration
- [x] Theme system (colors, typography, spacing)
- [x] Supabase integration setup
- [x] Type definitions for all features

### ✅ Onboarding Flow (5-Step Wizard)
- [x] Step 1: Welcome introduction
- [x] Step 2: Personal info (name, email, age, gender)
- [x] Step 3: Physical metrics (height, weight, BMI)
- [x] Step 4: Goals & activity level
- [x] Step 5: Macro targets display

### ✅ Nutrition Utilities
- [x] TDEE calculation (Mifflin-St Jeor formula)
- [x] BMI calculator
- [x] Macro distribution engine
- [x] BMI category classification
- [x] Calorie adjustment for goals

### ✅ UI Components
- [x] Text input fields with validation
- [x] Button groups (gender, goal, activity level selection)
- [x] Slider controls (age, height, weight)
- [x] Step indicators
- [x] Macro display cards
- [x] Primary & secondary buttons
- [x] Responsive dark-mode styling

---

## 🚀 Getting Started

### Prerequisites
```bash
node --version  # v16+
npm --version   # v8+
expo --version  # Latest
```

### Quick Setup
```bash
# 1. Navigate to project
cd c:\Users\26088109\fitvibe

# 2. Install dependencies
npm install

# 3. Copy environment template
copy .env.example .env

# 4. Add Supabase credentials to .env
# EXPO_PUBLIC_SUPABASE_URL=...
# EXPO_PUBLIC_SUPABASE_ANON_KEY=...

# 5. Start development server
npm start

# 6. Open in browser (press 'w') or scan QR with Expo Go app
```

### First Run
1. See the FitVibe onboarding screen
2. Walk through 5-step setup wizard
3. View calculated macro targets
4. Data ready to save to Supabase (next phase)

---

## 📁 Project Structure

```
fitvibe/
├── src/
│   ├── screens/
│   │   └── OnboardingScreen.tsx       ← 5-step wizard
│   ├── components/
│   │   └── OnboardingComponents.tsx   ← Form inputs, buttons, macros
│   ├── services/
│   │   └── supabase.ts                ← Auth & database
│   ├── utils/
│   │   └── nutrition.ts               ← TDEE, BMI, macro calculations
│   ├── contexts/
│   │   └── OnboardingContext.tsx      ← Onboarding state
│   ├── types/
│   │   └── index.ts                   ← TypeScript definitions
│   ├── constants/
│   │   └── theme.ts                   ← Colors, typography, spacing
│   └── hooks/                         ← (For future features)
├── App.tsx                            ← Main entry point
├── app.json                           ← Expo configuration
├── package.json                       ← Dependencies
├── tsconfig.json                      ← TypeScript config
├── .env.example                       ← Template for secrets
├── README.md                          ← Full documentation
├── SETUP.md                           ← Installation guide
└── STRUCTURE.md                       ← Architecture guide
```

---

## 🎨 Key Features Implemented

### Theme System
- **Dark Mode**: Optimized for readability
- **Material Design 3**: Professional color palette
- **Spacing Scale**: Consistent 4px base unit
- **Typography**: 11-level text hierarchy
- **Responsive**: Adaptive to all screen sizes

### TDEE Calculation
```typescript
// Mifflin-St Jeor Formula
// Input: Age, Gender, Height, Weight, Activity Level
// Output: Daily calorie target

Example: 25yo Male, 180cm, 80kg, Moderate Activity
→ BMR: 1800 kcal
→ TDEE: 2790 kcal (1800 × 1.55)
→ Weight Loss Goal: 2232 kcal (20% deficit)
```

### Macro Distribution
- **Weight Loss**: Higher protein to preserve muscle
- **Maintenance**: Balanced macros
- **Weight Gain**: Carb-focused for energy

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| UI Framework | React Native + Expo 51 |
| Language | TypeScript |
| Navigation | React Navigation |
| Components | React Native Paper |
| Backend | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| State | React Context (+ Zustand for future) |
| Animations | React Native Reanimated |
| Forms | Custom components + React Hook Form (future) |

---

## 📱 Platform Support

- ✅ **iOS** (iPhone, iPad)
- ✅ **Android** (phones, tablets)
- ✅ **Web** (browsers)
- ✅ **Expo Go** (for instant testing)

---

## 🔐 Security

- Supabase Row-Level Security (RLS) enabled
- Type-safe TypeScript throughout
- Environment variables for secrets
- User data isolated per user ID

---

## 🔄 State Management

### Current
- **React Context**: Onboarding state
- **Component State**: Form inputs, UI state

### Future
- **Zustand**: App-wide user state
- **Supabase Subscriptions**: Real-time updates

---

## 📊 Calculations Reference

### BMR (Basal Metabolic Rate)
**Men**: `10×W + 6.25×H - 5×A + 5`
**Women**: `10×W + 6.25×H - 5×A - 161`

Where: W=weight(kg), H=height(cm), A=age(years)

### Activity Multipliers
- Sedentary: 1.2
- Light: 1.375
- Moderate: 1.55
- Active: 1.725
- Very Active: 1.9

### Goal Adjustments
- Weight Loss: TDEE × 0.8 (20% deficit)
- Maintenance: TDEE × 1.0
- Weight Gain: TDEE × 1.15 (15% surplus)

---

## 🎯 Next Phases

### Phase 2: Authentication & Dashboard
- [ ] Login/signup screens
- [ ] Profile persistence to Supabase
- [ ] Main dashboard layout
- [ ] Tab navigation setup

### Phase 3: Food Tracking
- [ ] Camera integration
- [ ] Barcode scanner (Open Food Facts API)
- [ ] Daily food logging
- [ ] Calorie counter

### Phase 4: Workouts
- [ ] Workout program selector (PPL, Upper/Lower)
- [ ] Exercise library with muscle groups
- [ ] Workout logging interface
- [ ] Performance tracking

### Phase 5: Analytics
- [ ] Weight progress charts
- [ ] Weekly macro distribution
- [ ] Workout volume tracking
- [ ] Export/backup functionality

---

## 🆘 Troubleshooting

### Common Issues

**1. "Module not found"**
```bash
npm install --force
expo doctor --fix-dependencies
```

**2. ".env not being read"**
- Ensure file is named exactly `.env` (no extension)
- Restart development server after changing
- Check variables start with `EXPO_PUBLIC_`

**3. Blank screen**
- Press `R` in terminal to reload
- Check browser console for errors
- Run `expo start --clear`

**4. Supabase connection fails**
- Verify URL and Anon Key in `.env`
- Check project is active on supabase.com
- Test in Supabase SQL editor

---

## 📚 Documentation Files

- **[README.md](README.md)** - Feature overview & usage
- **[SETUP.md](SETUP.md)** - Detailed installation guide
- **[STRUCTURE.md](STRUCTURE.md)** - Architecture & best practices

---

## 🤝 Contributing

To extend this project:

1. **New Feature**: Create screen in `src/screens/`
2. **New Component**: Add to `src/components/`
3. **New Logic**: Add service in `src/services/`
4. **New Types**: Add to `src/types/index.ts`
5. **Utilities**: Add functions to `src/utils/`

---

## 📄 License

MIT License - Feel free to use for any purpose

---

## 🎓 Learning Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Supabase Docs](https://supabase.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Last Updated**: May 5, 2026
**Version**: 1.0.0 (Alpha)
**Status**: ✅ Onboarding Complete | 🚧 Phase 2 In Progress

---

**Happy building! 🚀**
