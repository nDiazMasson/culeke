'use client';

import { useState, useEffect } from 'react';
import { Logo } from './Logo';

export function Navbar() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // Show navbar when logo is NOT visible (isIntersecting is false)
                // and we are scrolled down (boundingClientRect.top is negative)
                setIsVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
            },
            {
                root: null,
                threshold: 0,
                rootMargin: "-20px 0px 0px 0px" // Slight offset to ensure smooth transition
            }
        );

        const logoElement = document.getElementById('hero-logo');
        if (logoElement) {
            observer.observe(logoElement);
        }

        return () => {
            if (logoElement) {
                observer.unobserve(logoElement);
            }
        };
    }, []);

    return (
        <nav
            className={`
                fixed top-0 left-0 right-0 z-50 
                flex items-center justify-center py-3
                bg-gray-900/80 backdrop-blur-md border-b border-white/5
                transition-all duration-300 transform
                ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}
            `}
        >
            <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <Logo variant="small" />
            </div>
        </nav>
    );
}
