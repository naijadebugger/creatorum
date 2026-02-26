// import { createContext, useContext } from "react";

// const ActiveTabContext
// const TabContext = createContext("Digital");

// export 

// src/context/TabContext.tsx
import React, { createContext, useContext, useState, type ReactNode } from 'react';

// use interface here?
type TabType = 'digital' | 'products' | 'fundIt' | 'links';

interface TabContextType {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

// const TabContext = createContext<TabContextType | undefined>(undefined);
const TabContext = createContext<TabContextType | undefined>(undefined);

export const TabProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<TabType>('digital');

  return (
    <TabContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </TabContext.Provider>
  );
};

export const useTab = () => {
  const context = useContext(TabContext);
  if (context === undefined) {
    throw new Error('useTab must be used within a TabProvider');
  }
  return context;
};