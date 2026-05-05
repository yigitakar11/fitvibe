# FitVibe - Comprehensive Health & Fitness App

A modern, lightweight React Native (Expo) and Supabase-based fitness application with nutrition tracking, workout programming, and progress visualization.

## 🎯 Features

### Nutrition & AI
- **Food Photo Analysis**: OpenAI Vision API integration for automatic calorie and macro estimation
- **Barcode Scanner**: Product lookup via Expo Barcode Scanner + Open Food Facts API
- **Daily Tracking**: Log meals, track calories, protein, carbs, and fats

### Personalization
- **Profile Setup**: Onboarding with user metrics (age, height, weight, gender)
- **TDEE Calculation**: Mifflin-St Jeor formula for personalized calorie targets
- **Macro Goals**: Automatic macro distribution based on fitness goals (weight loss/gain/maintenance)

### Workout Programs
- **Pre-built Plans**: PPL, Upper/Lower splits with customizable difficulty
- **Exercise Library**: Muscle group mapping and exercise alternatives
- **Progress Tracking**: Log sets, reps, weight, and duration

### Data Visualization
- **Progress Charts**: Weight trend graphs, weekly macro distribution
- **Performance Analytics**: Workout volume, frequency, and improvement tracking
- **Dark Mode**: Modern, minimalist UI optimized for readability

## 🏗️ Project Structure

```
fitvibe/
├── app/                          # Expo app directory (if using new router)
├── src/
│   ├── screens/                 # Screen components
│   │   ├── OnboardingScreen.tsx # User onboarding flow
│   │   └── ...
│   ├── components/              # Reusable UI components
│   │   ├── OnboardingComponents.tsx
│   │   └── ...
│   ├── services/                # API integrations
│   │   ├── supabase.ts         # Supabase auth & DB
│   │   ├── nutrition.ts        # Nutrition APIs (future)
│   │   └── ...
│   ├── contexts/                # Context providers
│   │   └── OnboardingContext.tsx
│   ├── hooks/                   # Custom React hooks
│   ├── utils/                   # Utility functions
│   │   └── nutrition.ts         # TDEE, BMI, macro calculations
│   ├── types/                   # TypeScript type definitions
│   ├── constants/               # App constants
│   │   └── theme.ts            # Colors, typography, spacing
│   └── assets/                  # Images, icons, fonts
├── App.tsx                      # Main app entry point
├── app.json                     # Expo configuration
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── .env.example                # Environment variables template
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Expo CLI: `npm install -g expo-cli`
- A Supabase account (free tier available at supabase.com)

### Installation

1. **Clone the repository**
   ```bash
   cd fitvibe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your Supabase credentials:
   - Go to [supabase.com](https://supabase.com) → Create a new project
   - Find Settings → API → Project URL and Anon Key
   - Paste them in `.env`

4. **Start the development server**
   ```bash
   npm start
   ```
   
   For specific platforms:
   ```bash
   npm run ios     # iOS simulator
   npm run android # Android emulator
   npm run web     # Web browser
   ```

## 📱 Onboarding Flow

The app guides users through 5 steps:

1. **Welcome**: Introduction to FitVibe features
2. **Personal Information**: Name, email, age, gender
3. **Physical Metrics**: Height, weight, BMI calculation
4. **Goals & Activity**: Primary fitness goal and activity level
5. **Macro Targets**: Personalized calorie and macro breakdown

### Calculations Used

- **BMR**: Mifflin-St Jeor formula
- **TDEE**: BMR × Activity Level Multiplier
- **Calorie Adjustment**: ±20% based on goal (loss/gain)
- **Macro Split**: 
  - Weight Loss: 40% carbs, 30% fat, 2.0g protein/kg
  - Maintenance: 45% carbs, 25% fat, 1.6g protein/kg
  - Weight Gain: 45% carbs, 25% fat, 1.8g protein/kg

## 🛠️ Tech Stack

- **React Native 0.74**: Cross-platform mobile framework
- **Expo 51**: Simplified React Native development
- **TypeScript**: Type-safe development
- **Supabase**: Backend, authentication, real-time database
- **React Navigation**: Screen routing
- **React Native Paper**: Material Design UI components
- **Zustand** (future): Lightweight state management
- **React Native Reanimated**: Smooth animations

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `react-native-paper` | Material Design UI components |
| `@react-navigation/*` | Screen navigation |
| `@supabase/supabase-js` | Backend & database |
| `expo-barcode-scanner` | Barcode scanning |
| `expo-camera` | Food photo capture |
| `react-native-reanimated` | Animations |
| `react-native-svg` | Vector graphics |

## 🔐 Security Notes

- Never commit `.env` with real credentials
- Supabase anon key is safe for public exposure (use Row-Level Security)
- Sensitive API keys should be in backend functions only
- Enable Supabase RLS policies for data protection

## 📊 Database Schema (Supabase)

Key tables to set up:
- `user_profiles`: User demographic and goal data
- `food_entries`: Daily food/meal tracking
- `user_workouts`: Workout logs
- `workout_programs`: Pre-built programs
- `workout_exercises`: Exercise library
- `progress_metrics`: Weight and metrics history

## 🎨 Dark Mode & Theming

All UI uses a centralized theme system with:
- **Colors**: Indigo primary, violet secondary, pink accent
- **Typography**: Material 3 scale (11 levels)
- **Spacing**: 4px base unit (xs, sm, md, lg, xl, xxl, xxxl)
- **Shadows**: Elevation system (sm, md, lg)

## 🔄 State Management

Currently using:
- **React Context**: Onboarding state
- **Supabase**: Persistent user data
- **Future**: Zustand for app-wide state

## 📝 Development Notes

### Adding New Screens
1. Create in `src/screens/NewScreen.tsx`
2. Add navigation routing in main navigation setup
3. Use existing theme constants from `@constants/theme`

### Adding New Components
1. Create reusable components in `src/components/`
2. Export from component file
3. Import with path aliases (e.g., `@components/Button`)

### TypeScript Paths
```json
{
  "@/*": "src/*",
  "@screens/*": "src/screens/*",
  "@components/*": "src/components/*",
  "@utils/*": "src/utils/*"
}
```

## 🚧 Next Steps / Roadmap

- [ ] Complete authentication screens (login/signup)
- [ ] Main dashboard with daily tracking
- [ ] Food photo AI integration
- [ ] Barcode scanner implementation
- [ ] Workout program selector
- [ ] Exercise logging interface
- [ ] Progress charts (Victory Native)
- [ ] Notifications & reminders
- [ ] Export/backup user data

## 🤝 Contributing

Feel free to extend this template with:
- Additional screens and features
- More robust error handling
- Testing (Jest + React Native Testing Library)
- CI/CD setup

## 📄 License

MIT License - Feel free to use this template for personal or commercial projects

## 🆘 Troubleshooting

### Expo not starting?
```bash
npm install --force
expo doctor
```

### TypeScript errors?
```bash
npm run lint
```

### Supabase connection issues?
- Check `.env` variables are correct
- Verify Supabase project is active
- Check RLS policies allow anon access

---

**Happy coding! 🚀 Feel free to ask for help with specific features.**
