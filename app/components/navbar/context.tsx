"use client";

import React, { createContext, useState, useContext, ReactNode } from "react";

// Define the context value type
interface AppContextType {
  isSubmenuOpen: boolean;
  toggleSubmenu: () => void;
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

interface AppProviderProps {
  children: ReactNode;
}

const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleSubmenu = () => setIsSubmenuOpen((prev) => !prev);
  const toggleMobileMenu = () =>
    setIsMobileMenuOpen((prev) => {
      return !prev;
    });

  return (
    <AppContext.Provider
      value={{
        isSubmenuOpen,
        toggleSubmenu,
        isMobileMenuOpen,
        toggleMobileMenu,
      }}>
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useGlobalContext must be used within an AppProvider");
  }
  return context;
};

export { AppProvider, AppContext };
