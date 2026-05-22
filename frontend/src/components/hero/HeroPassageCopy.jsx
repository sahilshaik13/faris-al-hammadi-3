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

const COMPACT = {
    mobile: {
        wrap: 'justify-end items-center px-1 pb-[4%] text-center',
        arabic: 'font-arabic text-gold text-lg mb-1 drop-shadow-[0_2px_12px_hsl(0_0%_0%_/_0.55)]',
        title: 'font-display font-bold text-foreground text-balance leading-[0.88] tracking-tight drop-shadow-[0_4px_24px_hsl(0_0%_0%_/_0.65)] text-[clamp(1.45rem,7vw,1.85rem)]',
        body: 'text-foreground/80 leading-snug drop-shadow-[0_2px_14px_hsl(0_0%_0%_/_0.5)] font-medium mt-0.5 max-w-[13.5rem] text-[0.78rem]',
    },
    tablet: {
        wrap: 'justify-end items-center px-1.5 pb-[5%] text-center',
        arabic: 'font-arabic text-gold text-xl mb-1 drop-shadow-[0_2px_12px_hsl(0_0%_0%_/_0.55)]',
        title: 'font-display font-bold text-foreground text-balance leading-[0.88] tracking-tight drop-shadow-[0_4px_24px_hsl(0_0%_0%_/_0.65)] text-[clamp(1.65rem,5.5vw,2.35rem)]',
        body: 'text-foreground/80 leading-snug drop-shadow-[0_2px_14px_hsl(0_0%_0%_/_0.5)] font-medium mt-0.5 max-w-[14.5rem] text-sm',
    },
};

export default function HeroPassageCopy({ ctaButtons, align = 'center', variant }) {
    const centered = align === 'center';
    const compact = variant && COMPACT[variant];

    return (
        <motion.div
            className={`flex w-full flex-col pointer-events-auto ${
                compact
                    ? compact.wrap
                    : centered
                      ? 'justify-end items-center px-2 pb-[10%] text-center'
                      : 'justify-start items-stretch pb-0 px-0 text-left'
            }`}
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
        >
            <motion.p variants={item} className={compact?.arabic ?? 'font-arabic text-gold text-2xl mb-2 drop-shadow-[0_2px_12px_hsl(0_0%_0%_/_0.55)]'}>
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
                Walk
                <span className="block text-foreground/80 font-light italic">the Path.</span>
            </motion.h1>
            <motion.p
                variants={item}
                className={
                    compact?.body ??
                    `text-foreground/80 leading-relaxed drop-shadow-[0_2px_14px_hsl(0_0%_0%_/_0.5)] font-medium ${
                        centered ? 'mt-1 max-w-[min(100%,16.5rem)] text-base' : 'mt-4 max-w-sm text-lg'
                    }`
                }
            >
                The door is open. The work is yours.
                <br className={centered ? 'hidden' : 'inline'} />
                {centered ? ' ' : <br />}
                Step through when you’re ready.
            </motion.p>
            {!centered && (
                <motion.div variants={item} className="flex flex-row flex-nowrap gap-3 justify-start mt-7">
                    {ctaButtons}
                </motion.div>
            )}
        </motion.div>
    );
}
