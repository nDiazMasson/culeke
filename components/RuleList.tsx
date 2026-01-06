'use client';

import { useState, useMemo } from 'react';
import { Rule } from '@/lib/googleSheets';
import { RuleAccordion } from './RuleCard';
import { RuleFilters, DifficultyTabs } from './RuleFilters';

interface RuleListProps {
    initialRules: Rule[];
    defaultDifficulty?: string;
}

export default function RuleList({ initialRules, defaultDifficulty }: RuleListProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
    const [selectedDifficulty, setSelectedDifficulty] = useState<string>(defaultDifficulty || 'Todas');
    const [openRuleId, setOpenRuleId] = useState<string | null>(null);

    const categories = useMemo(() => {
        const cats = new Set(initialRules.map((r) => r.category));
        return ['Todas', ...Array.from(cats)];
    }, [initialRules]);

    const difficulties = ['Amateur', 'Profesional', 'Veterano', 'Todas'];

    const filteredRules = useMemo(() => {
        return initialRules.filter((rule) => {
            const matchesSearch =
                rule.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                rule.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory =
                selectedCategory === 'Todas' || rule.category === selectedCategory;
            const matchesDifficulty =
                selectedDifficulty === 'Todas' || rule.difficulty === selectedDifficulty;
            return matchesSearch && matchesCategory && matchesDifficulty;
        });
    }, [initialRules, searchTerm, selectedCategory, selectedDifficulty]);

    const handleToggle = (id: string) => {
        setOpenRuleId(prev => prev === id ? null : id);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Search and Filter Controls */}
            <RuleFilters
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                categories={categories}
            />

            {/* Difficulty Selector */}
            <DifficultyTabs
                difficulties={difficulties}
                selectedDifficulty={selectedDifficulty}
                onSelect={setSelectedDifficulty}
            />

            {/* Rules Stack */}
            <div className="space-y-4">
                {filteredRules.length > 0 ? (
                    filteredRules.map((rule) => (
                        <RuleAccordion
                            key={rule.id}
                            rule={rule}
                            isOpen={openRuleId === rule.id}
                            onToggle={() => handleToggle(rule.id)}
                        />
                    ))
                ) : (
                    <div className="text-center py-20 px-4 rounded-3xl border border-dashed border-white/10 bg-white/5">
                        <div className="text-6xl mb-4">🎲</div>
                        <h3 className="text-xl font-bold text-white mb-2">No encontramos nada</h3>
                        <p className="text-gray-400">Intenta con otra búsqueda o categoría.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
