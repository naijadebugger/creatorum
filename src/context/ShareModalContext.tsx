import React, { createContext, useContext, useState, type ReactNode } from 'react';

interface ShareContextType {
  isShareModalOpen: boolean;
  openShareModal: () => void;
  closeShareModal: () => void;
}
const ShareModalContext = createContext<ShareContextType | undefined>(undefined);
// export const ShareModalContext = createContext<ShareContextType | undefined>(undefined);

export const ShareModalProvider = ({ children }: { children: ReactNode }) => {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const openShareModal = () => setIsShareModalOpen(true);
  const closeShareModal = () => setIsShareModalOpen(false);

  return (
    <ShareModalContext.Provider value={{ isShareModalOpen, openShareModal, closeShareModal }}>
      {children}
    </ShareModalContext.Provider>
  );
};

export const useShareModalContext = () => {
  const context = useContext(ShareModalContext);
  if (!context) throw new Error("useShareModalContext must be used within a ShareModalProvider");
  return context;
};