import React from 'react';
import { motion } from 'framer-motion';

export const Scene9BuildTheMan = () => {
    return (
        <section
            className="scene scene-fit scene-fit-all relative flex flex-col items-center justify-center overflow-hidden"
            style={{ backgroundColor: '#000000' }}
            aria-label="Build the Man"
            data-testid="scene-build-the-man"
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center px-4 py-7 text-center sm:py-8 md:py-10 lg:py-12"
            >
                <p className="font-arabic text-gold text-base sm:text-lg md:text-xl leading-none mb-2 sm:mb-2.5">
                    القدوة
                </p>
                <p className="font-display text-foreground/90 text-lg sm:text-xl md:text-2xl lg:text-3xl leading-snug font-light tracking-tight">
                    <span className="block">Build the man</span>
                    <span className="block text-foreground/55">the world needs.</span>
                </p>
                <p className="font-arabic text-gold/85 text-xs sm:text-sm md:text-base leading-relaxed mt-2 sm:mt-2.5">
                    القدوة في العمل لا في الكلام
                </p>
            </motion.div>
        </section>
    );
};

export default Scene9BuildTheMan;
