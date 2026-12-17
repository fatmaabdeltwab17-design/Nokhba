import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

interface AccessibilityContextValue {
  largeText: boolean;
  toggleLargeText: () => void;
}

const STORAGE_KEY = 'nokhbat_alasema_text_scale';
const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined);

function readInitialScale(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'lg';
  } catch {
    return false;
  }
}

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [largeText, setLargeText] = useState<boolean>(readInitialScale);

  useEffect(() => {
    const root = document.documentElement;
    if (largeText) {
      root.classList.add('text-scale-lg');
    } else {
      root.classList.remove('text-scale-lg');
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, largeText ? 'lg' : 'base');
    } catch {
      // Ignore storage write errors
    }
  }, [largeText]);

  const value = useMemo(
    () => ({
      largeText,
      toggleLargeText: () => setLargeText((prev) => !prev),
    }),
    [largeText]
  );

  return (
    <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility must be used within AccessibilityProvider');
  return ctx;
}
