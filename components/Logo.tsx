import { Dice2 } from "lucide-react";
import { Dice3 } from "lucide-react";


interface LogoProps {
    variant?: 'large' | 'small';
}

export function Logo({ variant = 'large' }: LogoProps) {
    const isSmall = variant === 'small';

    return (
        <div className={`flex items-center justify-center space-x-2 font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-in fade-in zoom-in duration-1000 ${isSmall ? 'text-2xl' : 'text-4xl sm:text-6xl'}`}>
            <span>CU</span>
            <Dice2 className={`${isSmall ? 'w-5 h-5' : 'w-6 h-6 sm:w-8 sm:h-8'} text-white`} />
            <span>LE</span>
            <Dice3 className={`${isSmall ? 'w-5 h-5' : 'w-6 h-6 sm:w-8 sm:h-8'} text-white`} />
            <span>KE</span>
        </div>
    );
}
