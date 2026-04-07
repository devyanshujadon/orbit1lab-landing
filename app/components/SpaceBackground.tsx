"use client";

import { useState, useEffect } from "react";

export default function SpaceBackground() {
    const [isSpace, setIsSpace] = useState(false);
    const [stars, setStars] = useState<Array<{id: number; left: string; top: string; size: number; delay: number; duration: number}>>([]);

    useEffect(() => {
        setIsSpace(document.documentElement.classList.contains('space'));
        
        const observer = new MutationObserver(() => {
            setIsSpace(document.documentElement.classList.contains('space'));
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (isSpace) {
            const generatedStars = Array.from({ length: 50 }, (_, i) => ({
                id: i,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                size: Math.random() * 2 + 1,
                delay: Math.random() * 3,
                duration: Math.random() * 2 + 2,
            }));
            setStars(generatedStars);
        } else {
            setStars([]);
        }
    }, [isSpace]);

    const shootingStars = [
        { id: 0, delay: 2 },
        { id: 1, delay: 6 },
        { id: 2, delay: 10 },
    ];

    const nebulas = [
        { color: 'rgba(139, 92, 246, 0.12)', left: '10%', top: '20%', size: '400px' },
        { color: 'rgba(227, 83, 54, 0.08)', left: '70%', top: '60%', size: '350px' },
        { color: 'rgba(59, 130, 246, 0.06)', left: '40%', top: '70%', size: '300px' },
    ];

    if (!isSpace) return null;

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {stars.map((star) => (
                <div
                    key={star.id}
                    className="absolute rounded-full bg-white animate-twinkle"
                    style={{
                        left: star.left,
                        top: star.top,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        animationDelay: `${star.delay}s`,
                        animationDuration: `${star.duration}s`,
                    }}
                />
            ))}

            {shootingStars.map((star) => (
                <div
                    key={star.id}
                    className="absolute w-1 h-1 bg-white rounded-full animate-shooting-star"
                    style={{
                        top: '10%',
                        animationDelay: `${star.delay}s`,
                    }}
                >
                    <div className="absolute w-20 h-px bg-gradient-to-r from-transparent via-white to-transparent -translate-x-10" />
                </div>
            ))}

            {nebulas.map((nebula, i) => (
                <div
                    key={i}
                    className="absolute rounded-full blur-3xl"
                    style={{
                        background: nebula.color,
                        left: nebula.left,
                        top: nebula.top,
                        width: nebula.size,
                        height: nebula.size,
                    }}
                />
            ))}

            <div className="absolute inset-0 bg-grid-pattern opacity-20" />

            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050510]/80" />
        </div>
    );
}