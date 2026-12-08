// @ts-nocheck
import React, { useState } from 'react';

interface NewsItem {
    id: number;
    date: string;
    title: string;
    description: string;
    expense: string;
    image?: string;
    imagePosition?: string;
}

interface NewsSectionProps {
    news: NewsItem[];
    language: string;
}

const NewsSection: React.FC<NewsSectionProps> = ({ news, language }) => {
    const [hoveredId, setHoveredId] = useState<number | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const newsPerPage = 7;

    const t = {
        UA: { label: 'Стрічка новин', spent: 'Витрати', readMore: 'Детальніше', page: 'Сторінка' },
        EN: { label: 'News Feed', spent: 'Spent', readMore: 'Read more', page: 'Page' },
        HUN: { label: 'Hírfolyam', spent: 'Költés', readMore: 'Részletek', page: 'Oldal' },
    } as Record<string, { label: string; spent: string; readMore: string; page: string }>;

    const copy = t[language] || t.UA;

    const indexOfLastNews = currentPage * newsPerPage;
    const indexOfFirstNews = indexOfLastNews - newsPerPage;
    const sortedNews = [...news].sort((a, b) => b.id - a.id);
    const currentNews = sortedNews.slice(indexOfFirstNews, indexOfLastNews);
    const totalPages = Math.ceil(news.length / newsPerPage);

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
        document.getElementById('news')?.scrollIntoView({ behavior: 'smooth' });
    };

    const formatExpense = (value: string) => {
        const n = Number(String(value).replace(/\s/g, ''));
        if (Number.isNaN(n)) return value;
        return n.toLocaleString('uk-UA');
    };

    const featured = currentNews[0];
    const rest = currentNews.slice(1);

    const Accent = ({ isBlue }: { isBlue: boolean }) => (
        <span className={`inline-block h-1 w-8 rounded-full ${isBlue ? 'bg-brand-blue' : 'bg-brand-yellow'}`} />
    );

    // Per-photo focal point (horizontal vertical). Use "center 30%" to show more top, "center 70%" for more bottom.
    const imagePositionById: Record<number, string> = {
        12: 'object-[center_55%]',
        15: 'object-[center_45%]',
        29: 'object-[center_45%]',
        30: 'object-[center_45%]',
        13: 'object-[center_40%]',
        19: 'object-[center_45%]',
        20: 'object-[center_40%]',
    };

    const renderCard = (item: NewsItem, index: number, variant: 'featured' | 'grid') => {
        const isHovered = hoveredId === item.id;
        const isBlue = index % 2 === 1;
        const imagePosition = item.imagePosition || imagePositionById[item.id] || 'object-[center_40%]';
        const accentText = isBlue ? 'text-brand-blue-light' : 'text-brand-yellow';
        const accentLine = isBlue ? 'bg-brand-blue' : 'bg-brand-yellow';
        const accentBorderHover = isBlue ? 'hover:border-brand-blue/50' : 'hover:border-brand-yellow/50';
        const glow = isBlue
            ? 'hover:shadow-[0_20px_60px_-20px_rgba(24,99,220,0.35)]'
            : 'hover:shadow-[0_20px_60px_-20px_rgba(255,209,0,0.25)]';
        const isFeatured = variant === 'featured';

        return (
            <article
                key={item.id}
                className={`group relative h-full ${isFeatured ? 'md:col-span-2' : ''}`}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
            >
                <div
                    className={`relative h-full bg-[#111111] border border-white/[0.08] rounded-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1.5 ${accentBorderHover} ${glow} ${
                        isFeatured ? 'md:flex md:flex-row' : 'flex flex-col'
                    }`}
                >
                    {/* top accent line */}
                    <div className={`absolute top-0 left-0 right-0 h-[2px] ${accentLine} opacity-70 group-hover:opacity-100 transition-opacity duration-300 z-20`} />

                    {/* Image */}
                    {item.image && (
                        <div className={`relative overflow-hidden flex-shrink-0 bg-neutral-900 ${isFeatured ? 'w-full md:w-[52%] aspect-[4/3] md:aspect-auto md:min-h-[420px]' : 'w-full aspect-[4/3]'}`}>
                            <img
                                src={item.image}
                                alt={item.title}
                                loading={index < 2 ? 'eager' : 'lazy'}
                                decoding="async"
                                fetchPriority={index < 1 ? 'high' : 'low'}
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = '/backmaj.webp';
                                }}
                                className={`absolute inset-0 w-full h-full object-cover ${imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                            />

                            {/* Date badge */}
                            <div className="absolute top-5 left-5 z-20">
                                <div className="inline-flex items-center gap-2 bg-black/65 backdrop-blur-md border border-white/15 text-white px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.18em] shadow-lg">
                                    <span className={`h-1.5 w-1.5 rounded-full ${accentLine}`} />
                                    {item.date}
                                </div>
                            </div>

                            {/* index number */}
                            <div className="absolute bottom-4 right-5 z-20">
                                <span className="text-white/20 font-black text-6xl leading-none select-none tabular-nums drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                                    {String(item.id).padStart(2, '0')}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Content */}
                    <div className={`relative flex flex-col justify-center ${isFeatured ? 'p-7 md:p-10 lg:p-12 md:w-[48%]' : 'p-6 md:p-7 flex-1'}`}>
                        {!item.image && (
                            <div className="mb-5 flex items-center justify-between gap-4">
                                <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/10 text-white px-4 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.18em]">
                                    <span className={`h-1.5 w-1.5 rounded-full ${accentLine}`} />
                                    {item.date}
                                </div>
                                <span className="text-white/[0.06] font-black text-5xl leading-none select-none tabular-nums">
                                    {String(item.id).padStart(2, '0')}
                                </span>
                            </div>
                        )}

                        <div className="flex items-center gap-3 mb-4">
                            <Accent isBlue={isBlue} />
                            <span className={`text-[11px] font-bold uppercase tracking-[0.22em] ${accentText}`}>
                                {language === 'UA' ? 'Новина' : language === 'EN' ? 'News' : 'Hír'}
                            </span>
                        </div>

                        <h2 className={`font-extrabold text-white leading-[1.15] tracking-tight transition-colors duration-300 group-hover:text-white ${
                            isFeatured ? 'text-2xl sm:text-3xl lg:text-4xl mb-5' : 'text-xl md:text-[22px] mb-4'
                        } ${isHovered ? '' : (isFeatured ? 'line-clamp-3' : 'line-clamp-2')}`}>
                            {item.title}
                        </h2>

                        <p className={`text-neutral-400 leading-relaxed ${isFeatured ? 'text-[15px] md:text-base mb-6 line-clamp-4 md:line-clamp-5' : 'text-sm mb-6 line-clamp-3'} ${isHovered ? '!line-clamp-none' : ''}`}>
                            {item.description}
                        </p>

                        <div className="mt-auto flex items-center justify-between gap-4 pt-5 border-t border-white/[0.06]">
                            {item.expense && item.expense !== '0' ? (
                                <div className="flex items-baseline gap-2">
                                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">{copy.spent}</span>
                                    <span className={`text-lg font-extrabold tabular-nums ${accentText}`}>
                                        €{formatExpense(item.expense)}
                                    </span>
                                </div>
                            ) : (
                                <span />
                            )}

                            <span className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] ${accentText} opacity-70 group-hover:opacity-100 transition-all duration-300`}>
                                <span className={`block h-px w-5 ${accentLine} transition-all duration-300 group-hover:w-8`} />
                                {String(item.id).padStart(2, '0')}
                            </span>
                        </div>
                    </div>
                </div>
            </article>
        );
    };

    return (
        <div id="news" className="relative bg-black py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
            {/* subtle background accents */}
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-brand-blue/[0.07] blur-[120px] rounded-full" />
            <div className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[400px] bg-brand-yellow/[0.05] blur-[100px] rounded-full" />

            <div className="relative container mx-auto max-w-7xl">
                {/* Section header */}
                <div className="mb-14 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-3 mb-5">
                            <span className="h-px w-10 bg-brand-yellow" />
                            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-brand-yellow">
                                {language === 'UA' ? 'Останні події' : language === 'EN' ? 'Latest updates' : 'Legfrissebb események'}
                            </span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white leading-[1.05] tracking-tight">
                            {copy.label}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-neutral-500">
                        <span className="hidden md:inline-block h-px w-16 bg-white/10" />
                        <span className="tabular-nums font-medium">
                            {copy.page} <span className="text-white">{currentPage}</span> / {totalPages}
                        </span>
                    </div>
                </div>

                {/* Featured + grid */}
                <div className="flex flex-col gap-6 md:gap-8">
                    {featured && renderCard(featured, 0, 'featured')}

                    {rest.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                            {rest.map((item, idx) => renderCard(item, idx + 1, 'grid'))}
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-16 md:mt-20 flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-white/[0.08]">
                        <p className="text-sm text-neutral-500 order-2 sm:order-1">
                            <span className="text-white font-semibold">{indexOfFirstNews + 1}–{Math.min(indexOfLastNews, sortedNews.length)}</span>
                            <span className="mx-2 text-white/20">/</span>
                            {sortedNews.length}
                        </p>

                        <div className="flex items-center gap-2 order-1 sm:order-2">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                aria-label="Previous page"
                                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.04] border border-white/10 text-white hover:bg-brand-yellow hover:text-black hover:border-brand-yellow disabled:opacity-30 disabled:hover:bg-white/[0.04] disabled:hover:text-white disabled:hover:border-white/10 disabled:cursor-not-allowed transition-all duration-200"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>

                            <div className="flex items-center gap-2 px-2">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                                    <button
                                        key={pageNumber}
                                        onClick={() => handlePageChange(pageNumber)}
                                        aria-label={`Page ${pageNumber}`}
                                        aria-current={currentPage === pageNumber ? 'page' : undefined}
                                        className={`min-w-[44px] h-11 px-3 rounded-full text-sm font-bold transition-all duration-200 border ${
                                            currentPage === pageNumber
                                                ? 'bg-brand-yellow text-black border-brand-yellow shadow-[0_8px_24px_-8px_rgba(255,209,0,0.5)]'
                                                : 'bg-transparent text-neutral-400 border-white/10 hover:border-brand-yellow/60 hover:text-white'
                                        }`}
                                    >
                                        {pageNumber}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                aria-label="Next page"
                                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.04] border border-white/10 text-white hover:bg-brand-yellow hover:text-black hover:border-brand-yellow disabled:opacity-30 disabled:hover:bg-white/[0.04] disabled:hover:text-white disabled:hover:border-white/10 disabled:cursor-not-allowed transition-all duration-200"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NewsSection;
