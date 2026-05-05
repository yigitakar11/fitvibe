import React from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Text } from 'react-native-paper';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';

interface TextInputFieldProps {
  label: string;
  value: string | number;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'decimal-pad';
  unit?: string;
}

export const TextInputField: React.FC<TextInputFieldProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  unit,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={String(value)}
          onChangeText={onChangeText}
          placeholder={placeholder}
          keyboardType={keyboardType}
          placeholderTextColor={Colors.dark.surfaceVariant}
        />
        {unit && <Text style={styles.unit}>{unit}</Text>}
      </View>
    </View>
  );
};

interface SelectButtonProps {
  label: string;
  options: Array<{ label: string; value: any }>;
  selectedValue: any;
  onSelect: (value: any) => void;
  columns?: number;
}

export const SelectButtonGroup: React.FC<SelectButtonProps> = ({
  label,
  options,
  selectedValue,
  onSelect,
  columns = 2,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.buttonGroup,
          { flexDirection: 'row', flexWrap: 'wrap' },
        ]}
      >
        {options.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.optionButton,
              { flex: 1 / columns },
              selectedValue === option.value && styles.optionButtonSelected,
            ]}
            onPress={() => onSelect(option.value)}
          >
            <Text
              style={[
                styles.optionButtonText,
                selectedValue === option.value &&
                  styles.optionButtonTextSelected,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

interface SliderFieldProps {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
}

export const SliderField: React.FC<SliderFieldProps> = ({
  label,
  value,
  onValueChange,
  min,
  max,
  step = 1,
  unit,
}) => {
  const range = max - min;
  const percentage = ((value - min) / range) * 100;
  const decrease = () => onValueChange(Math.max(min, value - step));
  const increase = () => onValueChange(Math.min(max, value + step));

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>
          {value}
          {unit ? ` ${unit}` : ''}
        </Text>
      </View>
      <View style={styles.stepperRow}>
        <TouchableOpacity style={styles.stepperButton} onPress={decrease}>
          <Text style={styles.stepperButtonText}>-</Text>
        </TouchableOpacity>
        <View style={styles.sliderContainer}>
          <View style={styles.sliderTrack}>
            <View style={[styles.sliderFill, { width: `${percentage}%` }]} />
            <View style={[styles.sliderThumb, { left: `${percentage}%` }]} />
          </View>
        </View>
        <TouchableOpacity style={styles.stepperButton} onPress={increase}>
          <Text style={styles.stepperButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.minMaxLabels}>
        <Text style={styles.minMaxLabel}>{min}</Text>
        <Text style={styles.minMaxLabel}>{max}</Text>
      </View>
    </View>
  );
};

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  totalSteps,
}) => {
  return (
    <View style={styles.stepIndicatorContainer}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.stepDot,
            {
              backgroundColor:
                index <= currentStep
                  ? Colors.dark.primary
                  : Colors.dark.surfaceVariant,
            },
          ]}
        />
      ))}
    </View>
  );
};

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.primaryButton,
        disabled && styles.primaryButtonDisabled,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      <Text style={styles.primaryButtonText}>
        {loading ? 'Loading...' : title}
      </Text>
    </TouchableOpacity>
  );
};

interface SecondaryButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  title,
  onPress,
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.secondaryButton,
        disabled && styles.secondaryButtonDisabled,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.secondaryButtonText}>{title}</Text>
    </TouchableOpacity>
  );
};

interface MacroDisplayProps {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export const MacroDisplay: React.FC<MacroDisplayProps> = ({
  calories,
  protein,
  carbs,
  fats,
}) => {
  const macros = [
    { label: 'Calories', value: calories, color: Colors.dark.accent, unit: 'kcal' },
    { label: 'Protein', value: protein, color: Colors.dark.success, unit: 'g' },
    { label: 'Carbs', value: carbs, color: Colors.dark.info, unit: 'g' },
    { label: 'Fats', value: fats, color: Colors.dark.warning, unit: 'g' },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.macroContainer}
    >
      {macros.map((macro) => (
        <View key={macro.label} style={styles.macroCard}>
          <View
            style={[
              styles.macroCircle,
              { backgroundColor: macro.color },
            ]}
          >
            <Text style={styles.macroValue}>{macro.value}</Text>
          </View>
          <Text style={styles.macroLabel}>{macro.label}</Text>
          <Text style={styles.macroUnit}>{macro.unit}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  label: {
    ...Typography.titleMedium,
    color: Colors.dark.onSurface,
    marginBottom: Spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.surface,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.dark.surfaceVariant,
  },
  input: {
    flex: 1,
    height: 50,
    color: Colors.dark.onSurface,
    ...Typography.bodyLarge,
  },
  unit: {
    ...Typography.labelMedium,
    color: Colors.dark.surfaceVariant,
    marginLeft: Spacing.sm,
  },
  buttonGroup: {
    gap: Spacing.md,
  },
  optionButton: {
    backgroundColor: Colors.dark.surface,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
    alignItems: 'center',
  },
  optionButtonSelected: {
    backgroundColor: Colors.dark.primary,
    borderColor: Colors.dark.primary,
  },
  optionButtonText: {
    ...Typography.labelMedium,
    color: Colors.dark.surfaceVariant,
    textAlign: 'center',
  },
  optionButtonTextSelected: {
    color: Colors.dark.background,
    fontWeight: '600',
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  value: {
    ...Typography.titleMedium,
    color: Colors.dark.primary,
  },
  sliderContainer: {
    flex: 1,
    height: 60,
    justifyContent: 'center',
    marginHorizontal: Spacing.md,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.sm,
  },
  stepperButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dark.surface,
    borderWidth: 1,
    borderColor: Colors.dark.surfaceVariant,
  },
  stepperButtonText: {
    ...Typography.titleLarge,
    color: Colors.dark.onSurface,
  },
  sliderTrack: {
    height: 8,
    borderRadius: BorderRadius.sm,
    justifyContent: 'center',
    backgroundColor: Colors.dark.surfaceVariant,
    overflow: 'visible',
  },
  sliderFill: {
    height: 8,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.dark.primary,
  },
  sliderThumb: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.circle,
    backgroundColor: Colors.dark.primary,
    position: 'absolute',
    marginLeft: -12,
    ...{
      shadowColor: Colors.dark.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
  },
  minMaxLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  minMaxLabel: {
    ...Typography.labelSmall,
    color: Colors.dark.surfaceVariant,
  },
  stepIndicatorContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    justifyContent: 'center',
    marginVertical: Spacing.lg,
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: BorderRadius.circle,
  },
  primaryButton: {
    backgroundColor: Colors.dark.primary,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  primaryButtonDisabled: {
    opacity: 0.5,
  },
  primaryButtonText: {
    ...Typography.labelLarge,
    color: Colors.dark.background,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.dark.primary,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  secondaryButtonDisabled: {
    opacity: 0.5,
  },
  secondaryButtonText: {
    ...Typography.labelLarge,
    color: Colors.dark.primary,
  },
  macroContainer: {
    marginVertical: Spacing.lg,
  },
  macroCard: {
    alignItems: 'center',
    marginRight: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  macroCircle: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.circle,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  macroValue: {
    ...Typography.headlineSmall,
    color: Colors.dark.background,
    fontWeight: '700',
  },
  macroLabel: {
    ...Typography.labelMedium,
    color: Colors.dark.onSurface,
    marginBottom: Spacing.xs,
  },
  macroUnit: {
    ...Typography.labelSmall,
    color: Colors.dark.surfaceVariant,
  },
});
