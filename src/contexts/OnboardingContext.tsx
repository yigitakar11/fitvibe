import React, { createContext, useCallback, useReducer } from 'react';
import {
  ActivityLevel,
  Goal,
  Gender,
  MacroTargets,
} from '../types';

export interface OnboardingState {
  fullName: string;
  email: string;
  age: number;
  gender: Gender | null;
  heightCm: number;
  weightKg: number;
  goal: Goal | null;
  activityLevel: ActivityLevel | null;
  macroTargets: MacroTargets | null;
  currentStep: number;
}

export interface OnboardingContextType {
  state: OnboardingState;
  updateField: (field: keyof OnboardingState, value: any) => void;
  nextStep: () => void;
  previousStep: () => void;
  reset: () => void;
  setMacroTargets: (targets: MacroTargets) => void;
}

const initialState: OnboardingState = {
  fullName: '',
  email: '',
  age: 25,
  gender: null,
  heightCm: 170,
  weightKg: 70,
  goal: null,
  activityLevel: null,
  macroTargets: null,
  currentStep: 0,
};

type Action =
  | { type: 'UPDATE_FIELD'; field: keyof OnboardingState; value: any }
  | { type: 'NEXT_STEP' }
  | { type: 'PREVIOUS_STEP' }
  | { type: 'RESET' }
  | { type: 'SET_MACRO_TARGETS'; targets: MacroTargets };

function onboardingReducer(state: OnboardingState, action: Action): OnboardingState {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return { ...state, [action.field]: action.value };
    case 'NEXT_STEP':
      return { ...state, currentStep: state.currentStep + 1 };
    case 'PREVIOUS_STEP':
      return { ...state, currentStep: Math.max(0, state.currentStep - 1) };
    case 'RESET':
      return initialState;
    case 'SET_MACRO_TARGETS':
      return { ...state, macroTargets: action.targets };
    default:
      return state;
  }
}

export const OnboardingContext = createContext<OnboardingContextType | undefined>(
  undefined
);

interface OnboardingProviderProps {
  children: React.ReactNode;
}

export const OnboardingProvider: React.FC<OnboardingProviderProps> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(onboardingReducer, initialState);

  const updateField = useCallback((field: keyof OnboardingState, value: any) => {
    dispatch({ type: 'UPDATE_FIELD', field, value });
  }, []);

  const nextStep = useCallback(() => {
    dispatch({ type: 'NEXT_STEP' });
  }, []);

  const previousStep = useCallback(() => {
    dispatch({ type: 'PREVIOUS_STEP' });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const setMacroTargets = useCallback((targets: MacroTargets) => {
    dispatch({ type: 'SET_MACRO_TARGETS', targets });
  }, []);

  const value: OnboardingContextType = {
    state,
    updateField,
    nextStep,
    previousStep,
    reset,
    setMacroTargets,
  };

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = (): OnboardingContextType => {
  const context = React.useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within OnboardingProvider');
  }
  return context;
};
