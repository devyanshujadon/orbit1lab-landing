"use client";

import { useState, useEffect } from "react";

export function useTheme() {
    const [theme, setTheme] = useState<'light' | 'dark' | 'space'>('light');

    useEffect(() => {
        const html = document.documentElement;
        
        const getTheme = () => {
            if (html.classList.contains('space')) return 'space';
            if (html.classList.contains('dark')) return 'dark';
            return 'light';
        };
        
        const observer = new MutationObserver(() => {
            setTheme(getTheme());
        });
        
        observer.observe(html, { attributes: true, attributeFilter: ['class'] });
        setTheme(getTheme());
        
        return () => observer.disconnect();
    }, []);

    return theme;
}

export function useIsDark(theme: string) {
    return theme === 'dark' || theme === 'space';
}