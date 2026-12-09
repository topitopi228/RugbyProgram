import React, {useEffect, useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {useLanguage} from './LanguageUtils';
import type {Language} from './LanguageUtils';

const navLinks: Record<Language, { [key: string]: string }> = {
    UA: { home: 'Головна', team: 'Команда', club: 'Новини', about: 'Майбутнє', stadium: 'Партнери', contact: 'Медіа', benefits: 'Клуб 100' },
    EN: { home: 'Home', team: 'Team', club: 'News', about: 'Future', stadium: 'Partners', contact: 'Media', benefits: 'Club 100' },
    HUN: { home: 'Főoldal', team: 'Csapat', club: 'Hírek', about: 'Jövő', stadium: 'Partnerek', contact: 'Média', benefits: 'Club 100' },
};

const languageOptions: { code: Language; label: string; flag: string }[] = [
    {code: 'UA', label: 'УКР', flag: '🇺🇦'},
    {code: 'EN', label: 'ENG', flag: '🇬🇧'},
    {code: 'HUN', label: 'HUN', flag: '🇭🇺'},
];

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const {language, setLanguage} = useLanguage();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 12);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => { setIsMobileMenuOpen(false); }, [location]);

    const isActivePath = (key: string) => location.pathname === `/${key}` || (key === 'home' && location.pathname === '/');

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0a]/88 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_-18px_rgba(0,0,0,0.9)]' : 'bg-gradient-to-b from-black/80 to-transparent border-b border-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center gap-6">
                    <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
                        <span className="relative flex flex-col h-9 w-1.5 rounded-full overflow-hidden">
                            <span className="flex-1 bg-brand-blue" />
                            <span className="flex-1 bg-brand-yellow" />
                        </span>
                        <span className="text-[17px] sm:text-lg font-extrabold text-white uppercase tracking-[0.06em] leading-[1.05]">
                            Ukraine
                            <span className="block text-brand-yellow tracking-[0.08em]">Rugby 7s Academy</span>
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
                        {Object.entries(navLinks[language]).map(([key, label]) => {
                            const isActive = isActivePath(key);
                            const isClub100 = key === 'benefits';
                            if (isClub100) {
                                return (
                                    <Link key={key} to={`/${key}`} className={`ml-3 px-5 py-2 text-[12px] font-extrabold uppercase tracking-[0.16em] rounded-full border transition-all duration-200 ${isActive ? 'bg-brand-yellow text-black border-brand-yellow shadow-[0_8px_20px_-10px_rgba(255,209,0,0.7)]' : 'text-brand-yellow border-brand-yellow/35 hover:bg-brand-yellow hover:text-black hover:border-brand-yellow'}`}>
                                        {label}
                                    </Link>
                                );
                            }
                            return (
                                <Link key={key} to={key === 'home' ? '/' : `/${key}`} className={`relative px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${isActive ? 'text-white' : 'text-white/65 hover:text-white'}`}>
                                    {label}
                                    <span className={`absolute left-3 right-3 -bottom-0.5 h-px rounded-full transition-all duration-200 ${isActive ? 'bg-brand-yellow opacity-100' : 'bg-brand-yellow/0 opacity-0'}`} />
                                </Link>
                            );
                        })}
                    </div>

                    <div className="hidden md:flex items-center flex-shrink-0 rounded-full border border-white/10 bg-white/[0.03] p-1 gap-0.5">
                        {languageOptions.map((option) => (
                            <button key={option.code} onClick={() => setLanguage(option.code)} className={`px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] rounded-full transition-all duration-200 ${language === option.code ? 'bg-brand-yellow text-black' : 'text-white/65 hover:text-white hover:bg-white/[0.05]'}`}>
                                {option.flag} {option.label}
                            </button>
                        ))}
                    </div>

                    <div className="md:hidden">
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/[0.03] text-white hover:border-brand-yellow/40 transition-colors" aria-expanded={isMobileMenuOpen} aria-label="Menu">
                            <div className="relative w-5 h-4">
                                <span className={`absolute top-0 left-0 w-full h-0.5 bg-brand-yellow transition-transform ${isMobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                                <span className={`absolute top-1/2 left-0 w-full h-0.5 bg-brand-yellow -translate-y-1/2 transition-opacity ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
                                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-brand-yellow transition-transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className="md:hidden bg-[#0a0a0a]/96 backdrop-blur-xl border-t border-white/[0.08]">
                    <div className="px-4 pt-3 pb-5 space-y-1">
                        {Object.entries(navLinks[language]).map(([key, label]) => {
                            const isActive = isActivePath(key);
                            const isClub100 = key === 'benefits';
                            if (isClub100) {
                                return <Link key={key} to={`/${key}`} className={`block mt-3 px-4 py-3 text-sm font-extrabold uppercase tracking-[0.14em] rounded-xl border text-center ${isActive ? 'bg-brand-yellow text-black border-brand-yellow' : 'text-brand-yellow border-brand-yellow/35 bg-brand-yellow/[0.04]'}`}>{label}</Link>;
                            }
                            return (
                                <Link key={key} to={key === 'home' ? '/' : `/${key}`} className={`block px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] rounded-xl transition-colors ${isActive ? 'text-brand-yellow bg-white/[0.05]' : 'text-white/85 hover:bg-white/[0.04]'}`}>
                                    {label}
                                </Link>
                            );
                        })}
                        <div className="pt-4 mt-3 border-t border-white/[0.08]">
                            <div className="flex justify-center rounded-full border border-white/10 bg-white/[0.03] p-1 gap-0.5 w-fit mx-auto">
                                {languageOptions.map((option) => (
                                    <button key={option.code} onClick={() => setLanguage(option.code)} className={`px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] rounded-full ${language === option.code ? 'bg-brand-yellow text-black' : 'text-white/70'}`}>
                                        {option.flag} {option.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
