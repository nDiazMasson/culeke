import { Rule } from "@/lib/googleSheets";
import { ChevronDown, ChevronUp, Dices } from "lucide-react";

interface RuleAccordionProps {
    rule: Rule;
    isOpen: boolean;
    onToggle: () => void;
}

export function RuleAccordion({ rule, isOpen, onToggle }: RuleAccordionProps) {
    return (
        <div
            className={`
                group rounded-2xl border transition-all duration-300 overflow-hidden
                ${isOpen
                    ? 'bg-gradient-to-br from-white/10 to-white/5 border-primary/50 shadow-[0_0_30px_-5px_hsl(var(--primary)/0.3)]'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }
            `}
        >
            <button
                onClick={onToggle}
                className="w-full h-full text-left px-6 py-5 flex items-center justify-between outline-none"
            >
                <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg transition-colors ${isOpen ? 'bg-primary text-white' : 'bg-white/10 text-muted-foreground group-hover:text-white'}`}>
                        <Dices className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className={`text-lg font-bold transition-colors ${isOpen ? 'text-white' : 'text-gray-200 group-hover:text-white'}`}>
                            {rule.title}
                        </h3>
                        {!isOpen && (
                            <span className="text-xs text-primary font-medium tracking-wider uppercase">
                                {rule.category}
                            </span>
                        )}
                    </div>
                </div>

                <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </div>
            </button>

            <div
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
            >
                <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-0 text-gray-300 leading-relaxed space-y-4">
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                        <p className="whitespace-pre-wrap">{rule.description}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
                            <span className="bg-white/5 px-2 py-1 rounded border border-white/5">
                                {rule.category}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

