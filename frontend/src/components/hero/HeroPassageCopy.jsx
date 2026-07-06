import React from 'react';
import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.11, delayChildren: 0.2 } },
};

const HERO_SUBCOPY =
    'Al-Qudwah helps young Muslim men grow through private mentorship, practical courses, and retreats with Faris Al Hammadi';

const COMPACT = {
    mobile: {
        wrap: 'justify-end items-center px-1 pb-[4%] text-center',
        headlineWrap: 'items-center text-center',
        bodyWrap: 'items-center text-center mt-3',
        arabic: 'font-arabic text-gold text-xl mb-1.5 text-center w-full drop-shadow-[0_2px_12px_hsl(0_0%_0%_/_0.55)]',
        title: 'font-display font-bold text-foreground text-balance text-center w-full leading-[0.88] tracking-tight drop-shadow-[0_4px_24px_hsl(0_0%_0%_/_0.65)] text-[clamp(1.9rem,8.5vw,2.45rem)]',
        body: 'text-foreground/85 leading-snug drop-shadow-[0_2px_14px_hsl(0_0%_0%_/_0.5)] font-medium max-w-[min(100%,22rem)] mx-auto text-[0.95rem] text-center text-balance',
    },
    tablet: {
        wrap: 'justify-end items-start px-0 pb-[5%] text-left',
        headlineWrap: 'items-start text-left',
        bodyWrap: 'items-start text-left mt-3',
        arabic: 'font-arabic text-gold text-xl mb-1 drop-shadow-[0_2px_12px_hsl(0_0%_0%_/_0.55)]',
        title: 'font-display font-bold text-foreground text-balance leading-[0.88] tracking-tight drop-shadow-[0_4px_24px_hsl(0_0%_0%_/_0.65)] text-[clamp(1.65rem,5.5vw,2.35rem)]',
        body: 'text-foreground/80 leading-snug drop-shadow-[0_2px_14px_hsl(0_0%_0%_/_0.5)] font-medium max-w-[24rem] text-sm text-left text-balance',
    },
    desktop: {
        headlineWrap: 'items-start text-left',
        bodyWrap: 'items-start text-left mt-3',
        arabic: 'font-arabic text-gold text-2xl mb-2 drop-shadow-[0_2px_12px_hsl(0_0%_0%_/_0.55)]',
        title: 'font-display font-bold text-foreground text-balance leading-[0.9] tracking-tight drop-shadow-[0_4px_24px_hsl(0_0%_0%_/_0.65)] text-6xl xl:text-[5rem]',
        body: 'text-foreground/75 leading-relaxed drop-shadow-[0_2px_14px_hsl(0_0%_0%_/_0.5)] font-medium max-w-[28rem] text-lg text-balance',
    },
};

export default function HeroPassageCopy({ ctaButtons, align = 'center', variant, part = 'all' }) {
    const centered = align === 'center';
    const compact = variant && COMPACT[variant];
    const showHeadline = part === 'all' || part === 'headline';
    const showBody = part === 'all' || part === 'body';

    const wrapClass =
        part === 'headline' && compact
            ? compact.headlineWrap
            : part === 'body' && compact
              ? compact.bodyWrap ?? 'items-center px-1 text-center pointer-events-auto'
              : part === 'body' && !centered
                ? 'items-start text-left pointer-events-auto mt-3'
              : compact
                ? compact.wrap
                : centered
                  ? 'justify-end items-center px-2 pb-[10%] text-center'
                  : 'justify-start items-stretch pb-0 px-0 text-left';

    return (
        <motion.div
            className={`flex w-full flex-col pointer-events-auto ${wrapClass}`}
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
        >
            {showHeadline && (
                <>
                    <motion.p
                        variants={item}
                        className={
                            compact?.arabic ??
                            'font-arabic text-gold text-2xl mb-2 drop-shadow-[0_2px_12px_hsl(0_0%_0%_/_0.55)]'
                        }
                    >
                        الباب مفتوح
                    </motion.p>
                    <motion.h1
                        variants={item}
                        className={
                            compact?.title ??
                            `font-display font-bold text-foreground text-balance leading-[0.9] tracking-tight drop-shadow-[0_4px_24px_hsl(0_0%_0%_/_0.65)] ${
                                centered ? 'text-[clamp(2.2rem,10vw,4.5rem)]' : 'text-6xl xl:text-[5rem]'
                            }`
                        }
                    >
                        Become the Man Allah Created You to Be.
                    </motion.h1>
                </>
            )}
            {showBody && (
                <motion.p
                    variants={item}
                    className={
                        compact?.body ??
                        `text-foreground/75 leading-relaxed drop-shadow-[0_2px_14px_hsl(0_0%_0%_/_0.5)] font-medium text-balance ${
                            centered ? 'mt-1 max-w-[min(100%,22rem)] text-base' : 'max-w-[28rem] text-lg'
                        }`
                    }
                >
                    {HERO_SUBCOPY}
                </motion.p>
            )}
            {!centered && part === 'all' && (
                <motion.div variants={item} className="flex flex-row flex-nowrap gap-3 justify-start mt-7">
                    {ctaButtons}
                </motion.div>
            )}
        </motion.div>
    );
}
