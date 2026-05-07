import React from 'react';
import { motion } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Scene 5 — The Man
 * Full-screen portrait with floating data cards and connecting lines.
 * Responsive: cards stack on small/medium viewports, float over portrait on lg+.
 */
export const Scene5Man = ({ onCTA }) => {
    return (
        <section className="scene bg-background" aria-label="The Man" data-testid="scene-man">
            <Placeholder
                tone="tone-scholar"
                label="Image 15 — Quran reading"
                overlay={0.55}
                objectPosition="center top"
                className="!absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/40 to-transparent pointer-events-none" />

            {/* Connecting lines SVG — only on lg+ */}
            <svg
                className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-[5]"
                viewBox="0 0 1000 1000"
                preserveAspectRatio="none"
                aria-hidden
            >
                <motion.path
                    d="M 460 780 Q 350 500 100 200"
                    stroke="hsl(146 50% 36% / 0.32)"
                    strokeWidth="1"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.3 }}
                />
                <motion.path
                    d="M 460 780 Q 700 500 920 180"
                    stroke="hsl(146 50% 36% / 0.32)"
                    strokeWidth="1"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.3 }}
                />
                <motion.path
                    d="M 460 780 Q 720 700 940 520"
                    stroke="hsl(146 50% 36% / 0.32)"
                    strokeWidth="1"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: 1.0, ease: 'easeOut' }}
                    viewport={{ once: false, amount: 0.3 }}
                />
            </svg>

            {/* Scene tag */}
            <div className="absolute top-20 md:top-24 left-1/2 -translate-x-1/2 z-20 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/45">
                05 · The Man
            </div>

            {/* Stats row — positioned in upper third on lg+ to avoid the name block */}
            <div className="absolute top-28 md:top-32 inset-x-5 lg:inset-auto lg:top-auto z-[10] flex flex-row lg:block gap-2 sm:gap-3 lg:gap-0 justify-between flex-wrap pointer-events-none">
                <FloatingCard
                    num="500+"
                    label="Youth Mentored"
                    lgPosition="lg:absolute lg:top-[20%] lg:right-[5%]"
                    delay={0.3}
                />
                <FloatingCard
                    num="7+"
                    label="Years on the Path"
                    lgPosition="lg:absolute lg:top-[36%] lg:right-[3%]"
                    delay={0.45}
                />
                <FloatingCard
                    num="4"
                    label="Core Programs"
                    lgPosition="lg:absolute lg:top-[52%] lg:right-[6%]"
                    delay={0.6}
                />
            </div>

            {/* Arabic ethos card — moved to top-right so it doesn't sit under name */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="hidden lg:block absolute top-[20%] left-[5%] z-[10] glass-card rounded-2xl px-5 py-4 max-w-[260px]"
                dir="rtl"
            >
                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    <span className="font-arabic text-gold/90 text-sm">
                        القدوة في العمل لا في الكلام
                    </span>
                </div>
            </motion.div>

            {/* Center name block (bottom-left) */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-16 sm:bottom-8 md:bottom-10 left-5 md:left-12 z-[10] max-w-[480px]"
            >
                <div className="font-display text-[0.6rem] sm:text-[0.65rem] tracking-[0.35em] uppercase text-sage mb-1.5 sm:mb-2">
                    Mentor · Athlete · Role Model
                </div>
                <h2 className="font-display font-bold text-foreground text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight">
                    Faris Hammadi
                </h2>
                <div className="font-arabic text-gold text-lg sm:text-xl md:text-2xl mt-1.5 sm:mt-2">
                    فارس حمادي
                </div>
                <p className="text-foreground/65 mt-2.5 sm:mt-4 max-w-[420px] leading-relaxed text-xs sm:text-sm md:text-base">
                    Eight years building the path. From the gym floor to the lecture
                    hall — walking the values he asks others to carry.
                </p>
            </motion.div>

            {/* CTA */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 1.0 }}
                className="absolute bottom-5 sm:bottom-8 right-5 md:right-12 z-[10]"
            >
                <Button
                    onClick={onCTA}
                    data-testid="man-cta"
                    variant="ghost"
                    className="btn-power inline-flex items-center gap-2 text-xs sm:text-sm h-auto"
                >
                    Walk with Faris
                    <ArrowRight size={14} />
                </Button>
            </motion.div>
        </section>
    );
};

const FloatingCard = ({ num, label, lgPosition, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`relative ${lgPosition} z-[10] glass-strong rounded-xl md:rounded-2xl px-3 py-2.5 md:px-5 md:py-4 min-w-[100px] md:min-w-[180px] pointer-events-auto`}
    >
        <div className="font-display font-bold text-primary text-xl md:text-3xl lg:text-4xl leading-none">
            {num}
        </div>
        <div className="font-display text-foreground/65 text-[0.6rem] md:text-xs mt-1 md:mt-2 tracking-wide">
            {label}
        </div>
    </motion.div>
);

export default Scene5Man;
