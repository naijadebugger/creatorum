import React, { createContext, useContext, useState, type  ReactNode } from 'react';

export type ThemeType = 'light' | 'dark';

interface ThemeContextType {
    theme: ThemeType;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// export function ThemeProvider({ children }  ) {
export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [theme, setTheme] = useState<ThemeType>('light');

    const toggleTheme = () => setTheme(theme => (theme === "light" ? "dark" : "light"));

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            <div className={theme === 'light' ? 'bg-white text-black' : 'bg-gray-900 text-white'}>
                {children}
            </div>  
        </ThemeContext.Provider>
    )
}


export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return [context.theme, context.toggleTheme];
}
