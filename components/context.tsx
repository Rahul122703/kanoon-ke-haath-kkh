"use client";

import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

interface AppContextType {
  isDropdownOpen: boolean | null;
  setIsDropdownOpen: Dispatch<SetStateAction<boolean | null>>;
}

const AppContext = createContext<AppContextType | null>(null);

interface AppProviderProps {
  children: ReactNode;
}

const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean | null>(false);

  return (
    <AppContext.Provider
      value={{
        isDropdownOpen,
        setIsDropdownOpen,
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
