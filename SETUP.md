# FitVibe - Setup & Installation Guide

## Prerequisites

Before you begin, make sure you have:

- **Node.js 16+** ([download here](https://nodejs.org/))
- **npm 8+** (comes with Node.js)
- **Expo CLI**: Run `npm install -g expo-cli`
- **Supabase Account** (free at [supabase.com](https://supabase.com))
- **Text Editor**: VS Code recommended

### Verify Installation

```bash
node --version
npm --version
expo --version
```

## Step 1: Set Up Supabase

1. **Create a Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Click "Start your project"
   - Sign up with GitHub or email

2. **Create a New Project**
   - Name: `fitvibe`
   - Password: Create a strong password
   - Region: Choose closest to you
   - Wait for project to initialize (takes ~2 min)

3. **Get API Credentials**
   - Navigate to Settings → API
   - Copy:
     - **Project URL**: (Looks like `https://xxxxx.supabase.co`)
     - **Anon Key**: (Long string starting with `eyJ...`)

4. **Create Database Tables**
   - Go to SQL Editor
   - Click "New Query"
   - Copy and run this SQL:

```sql
-- User Profiles
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  age INTEGER NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female')),
  height_cm INTEGER NOT NULL,
  weight_kg INTEGER NOT NULL,
  goal TEXT NOT NULL CHECK (goal IN ('weight_loss', 'maintenance', 'weight_gain')),
  activity_level TEXT NOT NULL,
  target_calories INTEGER NOT NULL,
  target_protein_g INTEGER NOT NULL,
  target_carbs_g INTEGER NOT NULL,
  target_fats_g INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Policies (users can only see their own data)
CREATE POLICY "Users can view own profile" 
  ON user_profiles FOR SELECT 
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
  ON user_profiles FOR UPDATE 
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" 
  ON user_profiles FOR INSERT 
  WITH CHECK (auth.uid() = id);
```

## Step 2: Clone & Setup Project

```bash
# Navigate to project
cd c:\Users\26088109\fitvibe

# Install dependencies
npm install
```

⚠️ **First install may take 3-5 minutes and show warnings** - this is normal!

## Step 3: Configure Environment Variables

1. **Copy example file**
   ```bash
   # Windows (PowerShell)
   Copy-Item .env.example .env
   
   # Or create manually:
   # 1. Open .env.example
   # 2. Save As → .env
   ```

2. **Edit `.env` with your Supabase credentials**
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```

3. **Verify file exists**: `ls .env` (or check file explorer)

## Step 4: Start Development Server

```bash
npm start
```

You should see:
```
› Metro Bundler ready.
› Waiting on exp://XXXX.ngrok.io
```

### Run on Different Platforms

**Web Browser** (easiest for testing):
- Press `w` in terminal, or
- Click link in Expo Go app

**Android Emulator**:
```bash
npm run android
```
Requires Android Studio + emulator running

**iOS Simulator** (Mac only):
```bash
npm run ios
```

**Physical Device**:
- Install [Expo Go](https://expo.dev/tools/dev-app) app
- Scan QR code in terminal
- Run on your phone

## Step 5: Test Onboarding

1. Open the app (web or device)
2. You should see the FitVibe welcome screen
3. Click "Next" to proceed through 5 onboarding steps
4. Fill in your information:
   - Name & Email
   - Age, Gender
   - Height & Weight
   - Goal & Activity Level
5. View your calculated macro targets
6. Click "Complete Setup"

## Troubleshooting

### ❌ "Module not found" errors
```bash
# Clear cache and reinstall
npm install --force
expo doctor --fix-dependencies
```

### ❌ Supabase connection fails
- Check `.env` file exists and has correct values
- Verify you copied the ENTIRE Anon Key (not truncated)
- Check project is active on Supabase dashboard

### ❌ Port 8081 already in use
```bash
# Kill existing process
npx lsof -i :8081
kill -9 <PID>

# Or use different port
expo start --port 3000
```

### ❌ TypeScript errors in editor
- Restart VS Code
- Click "Use Workspace Version" if prompted
- Run `npm run lint` to check for real issues

### ❌ Blank white screen after start
- Try reloading: Press `R` in terminal
- Clear cache: `expo start --clear`
- Check browser console for errors (web version)

## Project Layout

```
fitvibe/
├── src/
│   ├── screens/        ← Onboarding screen
│   ├── components/     ← Form inputs, buttons
│   ├── services/       ← Supabase integration
│   ├── utils/          ← TDEE calculations
│   ├── constants/      ← Theme colors & fonts
│   ├── types/          ← TypeScript definitions
│   └── contexts/       ← Onboarding state
├── App.tsx             ← Main entry point
├── app.json            ← Expo config
├── package.json        ← Dependencies
├── .env                ← Your credentials (never commit)
└── README.md           ← Feature overview
```

## Next Steps

Now that onboarding is working:

1. **Add Navigation**
   - Implement login/signup screens
   - Add tab navigation (Home, Nutrition, Workouts, Progress)

2. **Implement Food Tracking**
   - Camera integration for food photos
   - Barcode scanner
   - Daily calorie logging

3. **Add Workout Features**
   - Workout program selector
   - Exercise logging
   - Progress tracking

4. **Create Analytics Dashboard**
   - Weight progress chart
   - Weekly macro distribution
   - Workout statistics

## Development Tips

- **Hot Reload**: Changes auto-reload in app (press `R` if not)
- **Debug**: Press `D` in terminal for debugging options
- **Logs**: Press `L` to open in VS Code
- **Theme**: All colors in `src/constants/theme.ts`
- **Forms**: Use components from `src/components/OnboardingComponents.tsx`

## Useful Commands

```bash
npm start           # Start development server
npm run android     # Open in Android emulator
npm run ios         # Open in iOS simulator
npm run web         # Open in web browser
npm run lint        # Check TypeScript errors
expo doctor         # Diagnose environment issues
```

## Security Checklist

- ✅ Never commit `.env` with real credentials
- ✅ Use `.env.example` for template only
- ✅ Enable Row-Level Security (RLS) in Supabase
- ✅ Test RLS policies in Supabase dashboard
- ✅ Rotate credentials if leaked
- ✅ Use strong database passwords

---

**You're all set! 🎉 Start building your fitness app!**

Questions? Check:
- [Expo Documentation](https://docs.expo.dev)
- [Supabase Documentation](https://supabase.com/docs)
- [React Native Documentation](https://reactnative.dev)
