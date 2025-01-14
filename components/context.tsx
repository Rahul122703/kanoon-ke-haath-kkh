"use client";

import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

import { Montserrat } from "@next/font/google";

interface AppContextType {
  isDropdownOpen: boolean | null;
  setIsDropdownOpen: Dispatch<SetStateAction<boolean | null>>;
  montserrat?: {
    className: string;
  };
}

const AppContext = createContext<AppContextType | null>(null);

interface AppProviderProps {
  children: ReactNode;
}

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean | null>(false);

  return (
    <AppContext.Provider
      value={{
        isDropdownOpen,
        setIsDropdownOpen,
        montserrat,
      }}>
      <div className={montserrat.className}>{children}</div>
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
