

import React, { createContext, useContext, useState, type ReactNode } from 'react';

// 1. Define specific types for the Profile
export type ProfileTabType = 'projects' | 'links' | 'platforms';

interface ProfileTabContextType {
  activeProfileTab: ProfileTabType;
  setActiveProfileTab: (tab: ProfileTabType) => void;
}

export const ProfileTabContext = createContext<ProfileTabContextType | undefined>(undefined);

export const ProfileTabProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeProfileTab, setActiveProfileTab] = useState<ProfileTabType>('links'); // Default to Links

  return (
    <ProfileTabContext.Provider value={{ activeProfileTab, setActiveProfileTab }}>
      {children}
    </ProfileTabContext.Provider>
  );
};

// 2. Custom hook for easy use
export const useCreatorProfileTab = () => {
  const context = useContext(ProfileTabContext);
  if (!context) throw new Error('useProfileTab must be used within ProfileTabProvider');
  return context;
};