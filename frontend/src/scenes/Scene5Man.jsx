import React from 'react';
import { motion } from 'framer-motion';
import Placeholder from '@/components/Placeholder';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Scene 5 — The Man
 * Full-screen portrait with floating data cards and connecting lines.
 */
export const Scene5Man = ({ onCTA }) => {
    return (
        <section className="scene bg-background" aria-label="The Man">
            <Placeholder
                tone="tone-scholar"
                label="Image 14 — Faris Hammadi (thobe portrait)"
                overlay={0.5}
                className="!absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/65 via-black/25 to-transparent pointer-events-none" />

            {/* Connecting lines SVG */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none z-[5]"
                viewBox="0 0 1000 1000"
                preserveAspectRatio="none"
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
            <div className="absolute top-24 left-1/2 -translate-x-1/2 z-20 font-display text-[0.6rem] tracking-[0.4em] uppercase text-foreground/40">
                05 · The Man
            </div>

            {/* 4 floating data cards */}
            <FloatingCard
                num="500+"
                label="Youth Mentored"
                position="top-[18%] left-[5%]"
                from={{ x: -60 }}
                delay={0.3}
            />
            <FloatingCard
                num="7+"
                label="Years on the Path"
                position="top-[14%] right-[5%]"
                from={{ x: 60 }}
                delay={0.45}
            />
            <FloatingCard
                num="4"
                label="Core Programs"
                position="top-[48%] right-[3%]"
                from={{ x: 60 }}
                delay={0.6}
            />
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-[28%] left-6 md:left-12 z-[10] glass-card rounded-2xl px-5 py-4 max-w-[260px]"
                dir="rtl"
            >
                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    <span className="font-arabic text-gold/90 text-sm">
                        القدوة في العمل لا في الكلام
                    </span>
                </div>
            </motion.div>

            {/* Center name block */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-10 left-6 md:left-12 z-[10] max-w-[480px]"
            >
                <div className="font-display text-[0.65rem] tracking-[0.4em] uppercase text-sage mb-3">
                    Mentor · Athlete · Role Model
                </div>
                <h2 className="font-display font-bold text-foreground text-4xl md:text-5xl lg:text-6xl tracking-tight">
                    Faris Hammadi
                </h2>
                <div className="font-arabic text-gold text-xl md:text-2xl mt-3">
                    فارس حمادي
                </div>
                <p className="text-foreground/65 mt-5 max-w-[420px] leading-relaxed text-sm md:text-base">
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
                className="absolute bottom-10 right-6 md:right-12 z-[10]"
            >
                <Button onClick={onCTA} variant="ghost" className="btn-power inline-flex items-center gap-2">
                    Walk with Faris
                    <ArrowRight size={16} />
                </Button>
            </motion.div>
        </section>
    );
};

const FloatingCard = ({ num, label, position, from, delay }) => (
    <motion.div
        initial={{ opacity: 0, ...from }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute ${position} z-[10] glass-strong rounded-2xl px-5 py-4 min-w-[180px]`}
    >
        <div className="font-display font-bold text-primary text-3xl md:text-4xl leading-none">
            {num}
        </div>
        <div className="font-display text-foreground/65 text-xs mt-2 tracking-wide">
            {label}
        </div>
    </motion.div>
);

export default Scene5Man;
