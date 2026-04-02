import React, { createContext, useContext, useState, type ReactNode } from 'react';

export type CreatorTabType = 'tracks' | 'revenue' | 'audience' | 'settings';

interface CreatorTabContextType {
  activeTab: CreatorTabType;
  setActiveTab: (tab: CreatorTabType) => void;
}

export const CreatorTabContext = createContext<CreatorTabContextType | undefined>(undefined);

export const CreatorTabProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<CreatorTabType>('tracks'); // Default is 'tracks'

  return (
    <CreatorTabContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </CreatorTabContext.Provider>
  );
};

export const useCreatorViewTab = () => {
  const context = useContext(CreatorTabContext);
  if (!context) throw new Error('useCreatorTab must be used within CreatorTabProvider');
  return context;
};