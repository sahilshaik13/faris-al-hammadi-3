import React from 'react';
import { ArrowRight } from 'lucide-react';
import { getCourseGuestUrl } from '@/lib/lmsCourses';
import { getHeroCardLogoSrc } from '@/lib/images';

const TIER_SIZES = {
    mobile: {
        pad: 'p-2.5 pt-2.5',
        logoPad: 'pb-1.5',
        logo: 'h-9 w-9',
        headline: 'text-[0.8rem]',
        divider: 'mb-1.5 mt-1 w-7',
        body: 'text-[0.62rem] line-clamp-2',
        cta: 'text-[0.62rem]',
        ctaMt: 'mt-1.5',
        icon: 10,
    },
    tablet: {
        pad: 'p-4 pt-5',
        logoPad: 'pb-3',
        logo: 'h-[6.5rem] w-[6.5rem]',
        headline: 'text-lg',
        divider: 'mb-3 mt-2.5 w-10',
        body: 'text-sm line-clamp-3',
        cta: 'text-sm',
        ctaMt: 'mt-3.5',
        icon: 15,
    },
    desktop: {
        pad: 'p-5 pt-6',
        logoPad: 'pb-3',
        logo: 'h-[7.5rem] w-[7.5rem]',
        headline: 'text-xl',
        divider: 'mb-3 mt-2.5 w-10',
        body: 'text-base line-clamp-4',
        cta: 'text-base',
        ctaMt: 'mt-3.5',
        icon: 16,
    },
};

function getCardLogoSrc(item) {
    return getHeroCardLogoSrc(item) ?? `${process.env.PUBLIC_URL || ''}/images/card/1.svg`;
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
            <div className={`flex shrink-0 justify-center ${sizes.logoPad}`}>
                <img
                    src={logoSrc}
                    alt=""
                    className={`${sizes.logo} shrink-0 object-contain drop-shadow-[0_4px_20px_rgba(0,0,0,0.35)]`}
                    loading="lazy"
                    decoding="async"
                />
            </div>

            <h3
                className={`shrink-0 text-left font-display font-bold leading-[1.15] text-foreground drop-shadow-[0_1px_12px_rgba(0,0,0,0.45)] ${sizes.headline}`}
            >
                {item.headline}
            </h3>

            <span className={`block h-px shrink-0 bg-foreground/40 ${sizes.divider}`} aria-hidden />

            <p
                className={`min-h-0 flex-1 text-left font-display leading-snug text-foreground/80 drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)] ${sizes.body}`}
            >
                {item.description}
            </p>

            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={`${sizes.ctaMt} inline-flex shrink-0 items-center gap-2 self-start font-display font-semibold text-foreground/90 transition-colors hover:text-foreground ${sizes.cta}`}
            >
                Learn More
                <ArrowRight size={sizes.icon} aria-hidden />
            </a>
        </div>
    );
}
