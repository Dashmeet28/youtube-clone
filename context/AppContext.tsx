"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type AppContextType = {
  isPremium: boolean;
  setIsPremium: (value: boolean) => void;
  downloads: string[];
  addDownload: (video: string) => void;
  watchLimit: number;
};

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [isPremium, setIsPremium] = useState(false);

  const [downloads, setDownloads] = useState<string[]>([]);

  const addDownload = (video: string) => {
    setDownloads((prev) => [...prev, video]);
  };

  return (
    <AppContext.Provider
      value={{
        isPremium,
        setIsPremium,
        downloads,
        addDownload,
        watchLimit: isPremium ? 9999 : 300,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be inside AppProvider");
  }

  return context;
};