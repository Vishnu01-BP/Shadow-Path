import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useLocation } from 'wouter';

interface NavigationGuardContextType {
  showConfirmDialog: boolean;
  pendingNavigation: (() => void) | null;
  pendingPath: string | null;
  hasUnsavedChanges: () => boolean;
  registerUnsavedChangesChecker: (checker: () => boolean) => void;
  navigateWithConfirmation: (navigationFunction: () => void, targetPath?: string) => void;
  setShowConfirmDialog: (show: boolean) => void;
  confirmNavigation: () => void;
  cancelNavigation: () => void;
}

const NavigationGuardContext = createContext<NavigationGuardContextType | undefined>(undefined);

// Global state for unsaved changes checker
let globalUnsavedChangesChecker: (() => boolean) | null = null;

export function NavigationGuardProvider({ children }: { children: React.ReactNode }) {
  const [, setLocation] = useLocation();
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<(() => void) | null>(null);
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  // Function to check if there are unsaved changes
  const hasUnsavedChanges = useCallback(() => {
    return globalUnsavedChangesChecker ? globalUnsavedChangesChecker() : false;
  }, []);

  // Function to register the unsaved changes checker (from write page)
  const registerUnsavedChangesChecker = useCallback((checker: () => boolean) => {
    console.log('📝 Registering global unsaved changes checker');
    globalUnsavedChangesChecker = checker;
  }, []);

  // Function to handle protected navigation
  const navigateWithConfirmation = useCallback((navigationFunction: () => void, targetPath?: string) => {
    const hasChanges = hasUnsavedChanges();
    console.log('🔒 Navigation Protection Check:', { 
      hasChanges, 
      globalChecker: !!globalUnsavedChangesChecker,
      showConfirmDialog: showConfirmDialog,
      targetPath 
    });
    
    if (hasChanges) {
      console.log('🚫 Blocking navigation - showing confirmation dialog');
      setPendingNavigation(() => navigationFunction);
      setPendingPath(targetPath || null);
      setShowConfirmDialog(true);
      console.log('📋 Dialog state after setting to true');
    } else {
      console.log('✅ Allowing navigation - no unsaved changes');
      navigationFunction();
    }
  }, [hasUnsavedChanges, showConfirmDialog]);

  // Function to confirm navigation (discard changes)
  const confirmNavigation = useCallback(() => {
    if (pendingNavigation) {
      // Clear the global checker when navigating away
      globalUnsavedChangesChecker = null;
      
      // Special handling for journal navigation - clear session data and navigate to journal
      if (pendingPath === '/journal') {
        sessionStorage.removeItem('editingEntry');
        sessionStorage.removeItem('journalSession');
        sessionStorage.removeItem('preservedJournalState');
        sessionStorage.removeItem('draftContent');
        console.log('🗑️ Cleared all journal session data before navigating to journal');
      }
      
      pendingNavigation();
    }
    setShowConfirmDialog(false);
    setPendingNavigation(null);
    setPendingPath(null);
  }, [pendingNavigation, pendingPath]);

  // Function to cancel navigation (stay on page)
  const cancelNavigation = useCallback(() => {
    setShowConfirmDialog(false);
    setPendingNavigation(null);
    setPendingPath(null);
  }, []);

  // Handle browser navigation (back button, refresh, etc.)
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges()) {
        e.preventDefault();
        e.returnValue = '';
        return '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const value = {
    showConfirmDialog,
    pendingNavigation,
    pendingPath,
    hasUnsavedChanges,
    registerUnsavedChangesChecker,
    navigateWithConfirmation,
    setShowConfirmDialog,
    confirmNavigation,
    cancelNavigation,
  };

  return (
    <NavigationGuardContext.Provider value={value}>
      {children}
    </NavigationGuardContext.Provider>
  );
}

export function useNavigationGuard() {
  const context = useContext(NavigationGuardContext);
  if (context === undefined) {
    throw new Error('useNavigationGuard must be used within a NavigationGuardProvider');
  }
  return context;
}

// Hook for creating protected navigation function
export function useProtectedNavigation() {
  const [, setLocation] = useLocation();
  const { navigateWithConfirmation } = useNavigationGuard();

  const navigate = useCallback((path: string) => {
    navigateWithConfirmation(() => setLocation(path), path);
  }, [navigateWithConfirmation, setLocation]);

  return navigate;
}