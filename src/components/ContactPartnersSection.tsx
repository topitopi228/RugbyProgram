import type { Language } from './LanguageUtils';

interface ContactPartnersSectionProps {
    language: Language | string;
}

const sponsorLogos = [1, 2, 3, 4, 5, 6];

const copy: Record<string, { kicker: string; title: string; subtitle: string; phone: string; email: string; telegram: string; partners: string; }> = {
    UA: { kicker: "Зв'яжіться з нами", title: 'Залишились питання?', subtitle: "Напишіть або зателефонуйте — відповімо та підкажемо найкращий варіант підтримки.", phone: 'Телефон', email: 'Email', telegram: 'Telegram', partners: 'Партнери' },
    EN: { kicker: 'Get in touch', title: 'Have questions?', subtitle: 'Message or call us — we will help you find the best way to support the team.', phone: 'Phone', email: 'Email', telegram: 'Telegram', partners: 'Partners' },
    HUN: { kicker: 'Lépjen kapcsolatba', title: 'Kérdése van?', subtitle: 'Írjon vagy hívjon — segítünk megtalálni a legjobb támogatási lehetőséget.', phone: 'Telefon', email: 'Email', telegram: 'Telegram', partners: 'Partnerek' },
};

const ContactPartnersSection: React.FC<ContactPartnersSectionProps> = ({ language }) => {
    const t = copy[language] ?? copy.UA;

    const contactCards = [
        { href: 'tel:+380509498209', label: t.phone, value: '+380 50 949 82 09', external: false, icon: (<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>) },
        { href: 'mailto:shashero10@gmail.com', label: t.email, value: 'shashero10@gmail.com', external: false, icon: (<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>) },
        { href: 'https://t.me/Shashero', label: t.telegram, value: '@Shashero', external: true, icon: (<svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.243-1.865-.44-.752-.245-1.35-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" /></svg>) },
    ];

    return (
        <section className="relative w-full bg-black border-t border-white/[0.08] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-brand-yellow/[0.05] blur-[100px] rounded-full" />
            <div className="relative max-w-7xl mx-auto">
                <div className="text-center mb-12 md:mb-14">
                    <div className="inline-flex items-center gap-3 mb-5">
                        <span className="h-px w-8 bg-brand-yellow/70" />
                        <span className="text-[11px] font-bold tracking-[0.26em] text-brand-yellow uppercase">{t.kicker}</span>
                        <span className="h-px w-8 bg-brand-yellow/70" />
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white uppercase tracking-tight leading-[1.05]">
                        {t.title}
                    </h2>
                    <p className="text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed">
                        {t.subtitle}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
                    {contactCards.map((card) => (
                        <a
                            key={card.label}
                            href={card.href}
                            target={card.external ? '_blank' : undefined}
                            rel={card.external ? 'noopener noreferrer' : undefined}
                            className="group relative flex flex-col items-center text-center gap-4 p-7 sm:p-8 bg-neutral-950 border border-white/[0.08] rounded-2xl hover:border-brand-yellow/40 hover:-translate-y-1.5 transition-all duration-300 hover:shadow-[0_20px_50px_-24px_rgba(255,209,0,0.25)]"
                        >
                            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-brand-yellow/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <span className="flex items-center justify-center w-14 h-14 rounded-2xl border border-brand-yellow/25 bg-brand-yellow/[0.06] text-brand-yellow transition-all duration-300 group-hover:bg-brand-yellow group-hover:text-black group-hover:border-brand-yellow group-hover:shadow-[0_10px_24px_-10px_rgba(255,209,0,0.7)]">
                                {card.icon}
                            </span>
                            <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-[0.2em]">{card.label}</span>
                            <span className="text-white text-[15px] font-medium break-all">{card.value}</span>
                        </a>
                    ))}
                </div>

                <div className="mt-20">
                    <div className="flex items-center gap-4 mb-8">
                        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
                        <span className="inline-flex items-center px-4 py-2 text-[11px] font-bold tracking-[0.24em] text-brand-yellow uppercase border border-brand-yellow/25 rounded-full bg-brand-yellow/[0.04]">
                            {t.partners}
                        </span>
                        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
                    </div>

                    <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] py-5">
                        <div className="absolute inset-y-0 left-0 w-20 md:w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
                        <div className="absolute inset-y-0 right-0 w-20 md:w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />
                        <div className="flex">
                            {[0, 1].map((set) => (
                                <div key={set} className="flex animate-marquee flex-shrink-0 items-center" aria-hidden={set === 1}>
                                    {sponsorLogos.map((num) => (
                                        <div key={`${set}-${num}`} className="mx-4 md:mx-6 flex-shrink-0 px-6 py-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-brand-yellow/25 hover:bg-white/[0.05] transition-all duration-300">
                                            <img src={`/spin-${num}.webp`} alt={`Sponsor ${num}`} className="h-11 md:h-14 w-auto max-w-[120px] md:max-w-[150px] object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactPartnersSection;