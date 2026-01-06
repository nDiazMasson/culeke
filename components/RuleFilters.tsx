import { Search, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RuleFiltersProps {
    searchTerm: string;
    onSearchChange: (term: string) => void;
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
    categories: string[];
}

export function RuleFilters({
    searchTerm,
    onSearchChange,
    selectedCategory,
    onCategoryChange,
    categories
}: RuleFiltersProps) {
    return (
        <div className="flex flex-col sm:flex-row gap-4">
            {/* Search Input */}
            <div className="relative flex-1 group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
                <div className="relative bg-black/50 border border-white/10 rounded-xl overflow-hidden shadow-2xl flex items-center pr-1">
                    <Search className="ml-4 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Buscar en las reglas..."
                        className="w-full h-12 pl-3 pr-4 bg-transparent text-white placeholder-gray-500 focus:outline-none"
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
            </div>

            {/* Category Filter */}
            <div className="relative group min-w-[160px]">
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary rounded-xl blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
                <div className="relative bg-black/50 border border-white/10 rounded-xl overflow-hidden shadow-2xl flex items-center">
                    <Filter className="ml-3 h-4 w-4 text-gray-400 pointer-events-none absolute" />
                    <select
                        className="w-full h-12 pl-10 pr-4 bg-transparent text-white appearance-none focus:outline-none cursor-pointer"
                        value={selectedCategory}
                        onChange={(e) => onCategoryChange(e.target.value)}
                    >
                        {categories.map((cat) => (
                            <option key={cat} value={cat} className="bg-gray-900 text-white">
                                {cat}
                            </option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                        <span className="text-xs text-gray-500">▼</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

interface DifficultyTabsProps {
    difficulties: string[];
    selectedDifficulty: string;
    onSelect: (diff: string) => void;
}

export function DifficultyTabs({ difficulties, selectedDifficulty, onSelect }: DifficultyTabsProps) {
    return (
        <div className="flex flex-wrap items-center justify-center gap-2 p-1 bg-white/5 rounded-xl border border-white/10 w-fit mx-auto">
            {difficulties.map((diff) => (
                <button
                    key={diff}
                    onClick={() => onSelect(diff)}
                    className={cn(
                        "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                        selectedDifficulty === diff
                            ? "bg-primary text-white shadow-lg scale-105"
                            : "text-gray-400 hover:text-white hover:bg-white/10"
                    )}
                >
                    {diff}
                </button>
            ))}
        </div>
    );
}
