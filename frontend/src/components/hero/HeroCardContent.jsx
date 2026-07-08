import React from 'react';
import { ArrowRight } from 'lucide-react';
import { getCourseGuestUrl } from '@/lib/lmsCourses';

const TIER_SIZES = {
    mobile: {
        pad: 'p-4 pt-4.5',
        logo: 'h-[5.5rem] w-[5.5rem]',
        headline: 'text-[1.15rem]',
        body: 'text-[0.92rem] line-clamp-3',
        cta: 'text-[0.9rem]',
        icon: 14,
    },
    tablet: {
        pad: 'p-4 pt-5',
        logo: 'h-[6.5rem] w-[6.5rem]',
        headline: 'text-xl',
        body: 'text-base line-clamp-3',
        cta: 'text-base',
        icon: 15,
    },
    desktop: {
        pad: 'p-5 pt-6',
        logo: 'h-[7.5rem] w-[7.5rem]',
        headline: 'text-2xl',
        body: 'text-lg line-clamp-4',
        cta: 'text-lg',
        icon: 16,
    },
};

function getCardLogoSrc(item) {
    if (item.cardLogo) {
        const path = item.cardLogo.startsWith('/') ? item.cardLogo : `/images/${item.cardLogo}`;
        return `${process.env.PUBLIC_URL || ''}${path}`;
    }
    return `${process.env.PUBLIC_URL || ''}/images/card/${item.id}.svg`;
}

export default function HeroCardContent({ item, tier = 'desktop', isActive = true }) {
    const sizes = TIER_SIZES[tier] || TIER_SIZES.desktop;
    const href = item.courseId ? getCourseGuestUrl(item.courseId) : '#';
    const logoSrc = getCardLogoSrc(item);

    return (
        <div
            className={`relative z-[5] flex h-full min-h-0 flex-col ${sizes.pad} ${
                isActive ? '' : 'opacity-90'
            }`}
        >
            <div className="flex shrink-0 justify-center pb-3">
                <img
                    src={logoSrc}
                    alt=""
                    className={`${sizes.logo} shrink-0 object-contain drop-shadow-[0_4px_20px_rgba(0,0,0,0.35)]`}
                    loading="lazy"
                    decoding="async"
                />
            </div>

            <h3
                className={`shrink-0 text-center font-display font-bold leading-[1.15] text-foreground drop-shadow-[0_1px_12px_rgba(0,0,0,0.45)] ${sizes.headline}`}
            >
                {item.headline}
            </h3>

            <span className="mx-auto mb-3 mt-2.5 block h-px w-10 shrink-0 bg-foreground/40" aria-hidden />

            <p
                className={`min-h-0 flex-1 text-center font-display leading-snug text-foreground/80 drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)] ${sizes.body}`}
            >
                {item.description}
            </p>

            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={`mt-3.5 inline-flex shrink-0 items-center gap-2 self-center font-display font-semibold text-foreground/90 transition-colors hover:text-foreground ${sizes.cta}`}
            >
                Learn More
                <ArrowRight size={sizes.icon} aria-hidden />
            </a>
        </div>
    );
}
