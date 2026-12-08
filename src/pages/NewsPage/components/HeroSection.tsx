// @ts-nocheck
import React from 'react';

interface HeroSectionProps {
    language: string;
    title: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ language, title }) => {
    const eyebrow = language === 'UA' ? 'Останні оновлення' : language === 'EN' ? 'Latest Updates' : 'Legfrissebb hírek';
    const subtitle = language === 'UA'
        ? 'Події, досягнення та життя команди — в одному місці. Слідкуйте за нашим шляхом на полі та за його межами.'
        : language === 'EN'
            ? 'Events, achievements, and team life — all in one place. Follow our journey on and off the field.'
            : 'Események, eredmények és a csapat élete — egy helyen. Kövesse utunkat a pályán és azon túl.';
    const cta = language === 'UA' ? 'Читати новини' : language === 'EN' ? 'Read the news' : 'Hírek olvasása';
    const scrollLabel = language === 'UA' ? 'Гортати' : language === 'EN' ? 'Scroll' : 'Görgessen';

    return (
        <section className="relative w-full bg-black overflow-hidden border-b border-white/[0.06]">
            {/* top accent */}
            <div className="flex h-[3px] w-full">
                <div className="h-full w-[65%] bg-brand-yellow" />
                <div className="h-full w-[35%] bg-brand-blue" />
            </div>

            {/* background image + overlays */}
            <div className="absolute inset-0 pointer-events-none">
                <img
                    src="/backmaj.webp"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.18] grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
                <div className="absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-brand-yellow/[0.08] blur-[120px]" />
                <div className="absolute bottom-0 left-[20%] w-[420px] h-[320px] rounded-full bg-brand-blue/[0.10] blur-[120px]" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20">
                <div className="max-w-4xl">
                    <div className="animate-fade-up inline-flex items-center gap-3 mb-8">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/[0.06] backdrop-blur-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow shadow-[0_0_0_4px_rgba(255,209,0,0.12)]" />
                            <span className="text-[11px] font-bold tracking-[0.24em] uppercase text-brand-yellow">
                                {eyebrow}
                            </span>
                        </span>
                        <span className="hidden sm:block h-px w-16 bg-gradient-to-r from-brand-yellow/50 to-transparent" />
                    </div>

                    <h1 className="animate-fade-up-1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight text-white uppercase">
                        <span className="block">{title}</span>
                        <span className="block mt-3 text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-yellow to-brand-blue-light">
                            Ukraine Rugby 7s
                        </span>
                    </h1>

                    <p className="animate-fade-up-2 mt-8 text-base sm:text-lg md:text-xl text-neutral-300/90 max-w-2xl leading-relaxed">
                        {subtitle}
                    </p>

                    <div className="animate-fade-up-3 mt-10 flex flex-wrap items-center gap-5">
                        <a
                            href="#news"
                            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-brand-yellow text-black text-sm font-extrabold uppercase tracking-[0.14em] hover:bg-white transition-all duration-300 hover:-translate-y-0.5 shadow-[0_12px_32px_-10px_rgba(255,209,0,0.55)]"
                        >
                            {cta}
                            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </a>

                        <div className="hidden sm:flex items-center gap-4 pl-2">
                            <span className="h-px w-10 bg-white/15" />
                            <div className="flex items-center gap-6 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                                <span className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue-light" />
                                    {language === 'UA' ? 'Команда' : language === 'EN' ? 'Team' : 'Csapat'}
                                </span>
                                <span className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
                                    {language === 'UA' ? 'Досягнення' : language === 'EN' ? 'Achievements' : 'Eredmények'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* bottom row */}
                <div className="mt-16 sm:mt-20 pt-8 border-t border-white/[0.08] flex items-end justify-between gap-6">
                    <div className="flex items-center gap-8 sm:gap-12">
                        <div>
                            <div className="text-2xl sm:text-3xl font-black text-white tabular-nums">U16–U18</div>
                            <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                                {language === 'UA' ? 'Академія' : language === 'EN' ? 'Academy' : 'Akadémia'}
                            </div>
                        </div>
                        <div className="w-px h-10 bg-white/10" />
                        <div>
                            <div className="text-2xl sm:text-3xl font-black text-brand-yellow tabular-nums">7s</div>
                            <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">Rugby</div>
                        </div>
                        <div className="hidden sm:block w-px h-10 bg-white/10" />
                        <div className="hidden sm:block">
                            <div className="text-2xl sm:text-3xl font-black text-brand-blue-light tabular-nums">UA</div>
                            <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">Ukraine</div>
                        </div>
                    </div>

                    <a href="#news" className="hidden md:inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 hover:text-brand-yellow transition-colors group">
                        <span>{scrollLabel}</span>
                        <span className="flex items-center justify-center w-10 h-10 rounded-full border border-white/15 group-hover:border-brand-yellow/50 transition-colors">
                            <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 14l-7 7m0 0l-7-7" />
                            </svg>
                        </span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
