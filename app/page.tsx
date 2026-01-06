import { getRules } from "@/lib/rules";
import RuleList from "@/components/RuleList";
import { Logo } from "@/components/Logo";

import { Navbar } from "@/components/Navbar";

export const revalidate = 3600; // Revalidate every hour by default, or rely on on-demand revalidation

export default async function Home() {
    const rules = await getRules();

    return (
        <main className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <Navbar />
            {/* Background glowing orbs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-[128px] pointer-events-none" />

            <div className="max-w-3xl mx-auto space-y-12 relative z-10">
                <header className="text-center space-y-6 pt-10">
                    <div id="hero-logo">
                        <Logo />
                    </div>
                    <p className="text-lg text-gray-400 max-w-xl mx-auto font-light tracking-wide">
                        La guía definitiva para dominar el juego. <br />
                        <span className="text-primary/80">Rápido. Claro. Sin discusiones.</span>
                    </p>
                </header>

                <section>
                    <RuleList initialRules={rules} defaultDifficulty="Amateur" />
                </section>
            </div>
        </main>
    );
}
