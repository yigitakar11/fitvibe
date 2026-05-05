import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Text } from 'react-native-paper';
import {
  BorderRadius,
  Colors,
  Spacing,
  Typography,
} from '../constants/theme';
import {
  MacroDisplay,
  PrimaryButton,
  SecondaryButton,
  SelectButtonGroup,
  SliderField,
  StepIndicator,
  TextInputField,
} from '../components/OnboardingComponents';
import { useOnboarding } from '../contexts/OnboardingContext';
import {
  calculateBMI,
  calculateMacroTargets,
  calculateTDEE,
} from '../utils/nutrition';

const TOTAL_STEPS = 5;

export const OnboardingScreen: React.FC = () => {
  const { state, nextStep, previousStep, setMacroTargets } = useOnboarding();
  const [isComplete, setIsComplete] = useState(false);

  const canProceedToNext = () => {
    switch (state.currentStep) {
      case 0:
        return true;
      case 1:
        return (
          state.fullName.trim().length > 1 &&
          state.email.includes('@') &&
          state.gender !== null
        );
      case 2:
        return state.heightCm > 0 && state.weightKg > 0;
      case 3:
        return state.goal !== null && state.activityLevel !== null;
      case 4:
        return state.macroTargets !== null;
      default:
        return false;
    }
  };

  const calculateTargets = () => {
    if (!state.gender || !state.goal || !state.activityLevel) return;

    const tdee = calculateTDEE(
      state.age,
      state.gender,
      state.heightCm,
      state.weightKg,
      state.activityLevel
    );
    setMacroTargets(calculateMacroTargets(tdee, state.weightKg, state.goal));
  };

  const handleNext = () => {
    if (state.currentStep === 3) {
      calculateTargets();
    }

    if (state.currentStep === TOTAL_STEPS - 1) {
      setIsComplete(true);
      return;
    }

    nextStep();
  };

  if (isComplete) {
    return (
      <View style={[styles.container, styles.completeContainer]}>
        <Text style={styles.headerTitle}>FitVibe</Text>
        <Text style={styles.stepTitle}>Profile ready</Text>
        <Text style={styles.stepDescription}>
          Your onboarding data and macro targets are prepared. The next module
          can persist this profile to Supabase and open the main dashboard.
        </Text>
        {state.macroTargets && (
          <MacroDisplay
            calories={state.macroTargets.calories}
            protein={state.macroTargets.protein}
            carbs={state.macroTargets.carbs}
            fats={state.macroTargets.fats}
          />
        )}
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>FitVibe</Text>
          <Text style={styles.headerSubtitle}>
            Nutrition, training, and progress in one calm workflow
          </Text>
        </View>

        <StepIndicator currentStep={state.currentStep} totalSteps={TOTAL_STEPS} />

        <View style={styles.content}>
          {state.currentStep === 0 && <Step1Welcome />}
          {state.currentStep === 1 && <Step2PersonalInfo />}
          {state.currentStep === 2 && <Step3PhysicalMetrics />}
          {state.currentStep === 3 && <Step4GoalAndActivity />}
          {state.currentStep === 4 && <Step5MacroTargets />}
        </View>

        <View style={styles.buttonContainer}>
          {state.currentStep > 0 && (
            <SecondaryButton title="Back" onPress={previousStep} />
          )}
          <PrimaryButton
            title={
              state.currentStep === TOTAL_STEPS - 1 ? 'Complete Setup' : 'Next'
            }
            onPress={handleNext}
            disabled={!canProceedToNext()}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const Step1Welcome: React.FC = () => (
  <View style={styles.stepContainer}>
    <Text style={styles.stepTitle}>Welcome to FitVibe</Text>
    <Text style={styles.stepDescription}>
      Build a lightweight profile so FitVibe can estimate your calorie needs,
      macro targets, and training direction.
    </Text>

    <View style={styles.featureContainer}>
      <FeatureCard
        title="Smart Nutrition"
        description="Estimate meals from photos and scan packaged foods by barcode"
      />
      <FeatureCard
        title="Structured Training"
        description="Start from PPL, Upper/Lower, or full-body templates"
      />
      <FeatureCard
        title="Progress Insights"
        description="Follow weight trends, weekly macros, and workout consistency"
      />
    </View>
  </View>
);

const Step2PersonalInfo: React.FC = () => {
  const { state, updateField } = useOnboarding();

  return (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Personal Information</Text>

      <TextInputField
        label="Full Name"
        value={state.fullName}
        onChangeText={(value) => updateField('fullName', value)}
        placeholder="Enter your name"
      />

      <TextInputField
        label="Email"
        value={state.email}
        onChangeText={(value) => updateField('email', value)}
        placeholder="your.email@example.com"
        keyboardType="email-address"
      />

      <SliderField
        label="Age"
        value={state.age}
        onValueChange={(value) => updateField('age', value)}
        min={13}
        max={100}
        unit="years"
      />

      <SelectButtonGroup
        label="Gender"
        options={[
          { label: 'Male', value: 'male' },
          { label: 'Female', value: 'female' },
        ]}
        selectedValue={state.gender}
        onSelect={(value) => updateField('gender', value)}
        columns={2}
      />
    </View>
  );
};

const Step3PhysicalMetrics: React.FC = () => {
  const { state, updateField } = useOnboarding();
  const bmi = calculateBMI(state.heightCm, state.weightKg);

  return (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Physical Metrics</Text>

      <SliderField
        label="Height"
        value={state.heightCm}
        onValueChange={(value) => updateField('heightCm', value)}
        min={140}
        max={220}
        unit="cm"
      />

      <SliderField
        label="Current Weight"
        value={state.weightKg}
        onValueChange={(value) => updateField('weightKg', value)}
        min={30}
        max={200}
        unit="kg"
      />

      <View style={styles.bmiCard}>
        <Text style={styles.bmiLabel}>Your BMI</Text>
        <Text style={[styles.bmiValue, { color: getBMIColor(bmi) }]}>{bmi}</Text>
        <Text style={styles.bmiCategory}>{getBMICategoryLabel(bmi)}</Text>
      </View>
    </View>
  );
};

const Step4GoalAndActivity: React.FC = () => {
  const { state, updateField } = useOnboarding();

  return (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Your Goals</Text>

      <SelectButtonGroup
        label="Primary Goal"
        options={[
          { label: 'Weight Loss', value: 'weight_loss' },
          { label: 'Maintenance', value: 'maintenance' },
          { label: 'Weight Gain', value: 'weight_gain' },
        ]}
        selectedValue={state.goal}
        onSelect={(value) => updateField('goal', value)}
        columns={1}
      />

      <SelectButtonGroup
        label="Activity Level"
        options={[
          { label: 'Sedentary (little exercise)', value: 'sedentary' },
          { label: 'Light (1-3 days/week)', value: 'light' },
          { label: 'Moderate (3-5 days/week)', value: 'moderate' },
          { label: 'Active (6-7 days/week)', value: 'active' },
          { label: 'Very Active (training 2x/day)', value: 'very_active' },
        ]}
        selectedValue={state.activityLevel}
        onSelect={(value) => updateField('activityLevel', value)}
        columns={1}
      />
    </View>
  );
};

const Step5MacroTargets: React.FC = () => {
  const { state } = useOnboarding();

  if (!state.macroTargets) {
    return (
      <View style={styles.stepContainer}>
        <Text style={styles.stepTitle}>Preparing targets...</Text>
      </View>
    );
  }

  const { calories, protein, carbs, fats } = state.macroTargets;

  return (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Your Macro Targets</Text>
      <Text style={styles.stepDescription}>
        These daily targets use your profile, activity level, and goal.
      </Text>

      <MacroDisplay calories={calories} protein={protein} carbs={carbs} fats={fats} />

      <View style={styles.macroDescriptionCard}>
        <Text style={styles.macroDescriptionTitle}>Target split</Text>
        <Text style={styles.macroDescriptionText}>
          Daily Calories: {calories} kcal
        </Text>
        <Text style={styles.macroDescriptionText}>
          Protein: {protein}g ({Math.round(((protein * 4) / calories) * 100)}%)
        </Text>
        <Text style={styles.macroDescriptionText}>
          Carbs: {carbs}g ({Math.round(((carbs * 4) / calories) * 100)}%)
        </Text>
        <Text style={styles.macroDescriptionText}>
          Fats: {fats}g ({Math.round(((fats * 9) / calories) * 100)}%)
        </Text>
      </View>
    </View>
  );
};

const FeatureCard: React.FC<{ title: string; description: string }> = ({
  title,
  description,
}) => (
  <View style={styles.featureCard}>
    <Text style={styles.featureTitle}>{title}</Text>
    <Text style={styles.featureDescription}>{description}</Text>
  </View>
);

const getBMIColor = (bmi: number) => {
  if (bmi < 18.5) return Colors.dark.info;
  if (bmi < 25) return Colors.dark.success;
  if (bmi < 30) return Colors.dark.warning;
  return Colors.dark.error;
};

const getBMICategoryLabel = (bmi: number) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal Weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  completeContainer: {
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  header: {
    marginBottom: Spacing.xl,
    marginTop: Spacing.lg,
  },
  headerTitle: {
    ...Typography.displaySmall,
    color: Colors.dark.primary,
    marginBottom: Spacing.sm,
  },
  headerSubtitle: {
    ...Typography.bodyLarge,
    color: Colors.dark.surfaceVariant,
  },
  content: {
    marginVertical: Spacing.lg,
  },
  stepContainer: {
    marginBottom: Spacing.lg,
  },
  stepTitle: {
    ...Typography.headlineMedium,
    color: Colors.dark.onSurface,
    marginBottom: Spacing.md,
  },
  stepDescription: {
    ...Typography.bodyLarge,
    color: Colors.dark.surfaceVariant,
    marginBottom: Spacing.lg,
  },
  buttonContainer: {
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  featureContainer: {
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  featureCard: {
    backgroundColor: Colors.dark.surface,
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: Colors.dark.primary,
  },
  featureTitle: {
    ...Typography.titleMedium,
    color: Colors.dark.onSurface,
    marginBottom: Spacing.xs,
  },
  featureDescription: {
    ...Typography.bodySmall,
    color: Colors.dark.surfaceVariant,
  },
  bmiCard: {
    alignItems: 'center',
    backgroundColor: Colors.dark.surface,
    borderColor: Colors.dark.surfaceVariant,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginTop: Spacing.lg,
    padding: Spacing.lg,
  },
  bmiLabel: {
    ...Typography.labelMedium,
    color: Colors.dark.surfaceVariant,
    marginBottom: Spacing.sm,
  },
  bmiValue: {
    ...Typography.displaySmall,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  bmiCategory: {
    ...Typography.labelLarge,
    color: Colors.dark.surfaceVariant,
  },
  macroDescriptionCard: {
    backgroundColor: Colors.dark.surface,
    borderColor: Colors.dark.surfaceVariant,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginTop: Spacing.lg,
    padding: Spacing.md,
  },
  macroDescriptionTitle: {
    ...Typography.titleMedium,
    color: Colors.dark.onSurface,
    marginBottom: Spacing.md,
  },
  macroDescriptionText: {
    ...Typography.bodySmall,
    color: Colors.dark.onSurface,
    marginBottom: Spacing.xs,
  },
});
