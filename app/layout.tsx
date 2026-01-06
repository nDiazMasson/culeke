import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils'; // I'll create this helper

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'CU | LE | KE',
    description: 'Aplicación de reglas de culeke.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es" suppressHydrationWarning>
            <body className={cn(inter.className, "antialiased min-h-screen")}>
                {children}
            </body>
        </html>
    );
}
