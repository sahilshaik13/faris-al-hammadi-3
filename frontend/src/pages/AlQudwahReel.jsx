import React, { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    bindLenisToScrollTrigger,
    configureScrollTriggers,
    getLenisOptions,
    prefersReducedMotion,
} from '@/lib/scrollConfig';

import Navigation from '@/components/Navigation';
import SceneIndicator from '@/components/SceneIndicator';

import Scene1Hero from '@/scenes/Scene1Hero';
import Scene2Duality from '@/scenes/Scene2Duality';
import Scene3Words from '@/scenes/Scene3Words';
import Scene4Programs from '@/scenes/Scene4Programs';
import Scene6Method from '@/scenes/Scene6Method';
import Scene7Camp from '@/scenes/Scene7Camp';
import Scene8Voices from '@/scenes/Scene8Voices';
import Scene9BuildTheMan from '@/scenes/Scene9BuildTheMan';
import Scene10Footer from '@/scenes/Scene10Footer';

gsap.registerPlugin(ScrollTrigger);

export default function AlQudwahReel() {
    const wrapperRef = useRef(null);
    const sectionRefs = useRef([]);
    const [activeScene, setActiveScene] = useState(1);

    useEffect(() => {
        configureScrollTriggers(ScrollTrigger);

        const lenis = new Lenis(getLenisOptions());
        const raf = bindLenisToScrollTrigger(lenis, ScrollTrigger);

        window.__lenis = lenis;

        const refreshSoon = setTimeout(() => ScrollTrigger.refresh(), 100);
        const refreshLater = setTimeout(() => ScrollTrigger.refresh(), 800);

        const onVhChange = () => ScrollTrigger.refresh();
        window.addEventListener('app-vh-change', onVhChange);

        return () => {
            window.removeEventListener('app-vh-change', onVhChange);
            clearTimeout(refreshSoon);
            clearTimeout(refreshLater);
            gsap.ticker.remove(raf);
            lenis.destroy();
            delete window.__lenis;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const idx = sectionRefs.current.findIndex(
                            (r) => r === entry.target,
                        );
                        if (idx !== -1) setActiveScene(idx + 1);
                    }
                });
            },
            { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
        );

        sectionRefs.current.forEach((el) => el && observer.observe(el));
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const scrollToScene = useCallback((id) => {
        const slot = sectionRefs.current[id - 1];
        const target = slot?.querySelector('section') ?? slot;
        if (!target) return;
        const lenis = window.__lenis;
        if (lenis) {
            lenis.scrollTo(target, {
                offset: 0,
                duration: prefersReducedMotion() ? 0 : 0.95,
            });
        } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, []);

    const setRef = useCallback((idx) => (el) => {
        sectionRefs.current[idx] = el;
    }, []);

    return (
        <div ref={wrapperRef} className="relative w-full bg-background text-foreground">
            <Navigation activeScene={activeScene} onNavigate={scrollToScene} />
            <SceneIndicator activeScene={activeScene} onNavigate={scrollToScene} />

            <main data-testid="reel-main">
                <div ref={setRef(0)} data-scene="1">
                    <Scene1Hero onCTA={() => scrollToScene(5)} />
                </div>
                <div ref={setRef(1)} data-scene="2">
                    <Scene2Duality />
                </div>
                <div ref={setRef(2)} data-scene="3">
                    <Scene7Camp />
                </div>
                <div ref={setRef(3)} data-scene="4">
                    <Scene3Words />
                </div>
                <div ref={setRef(4)} data-scene="5">
                    <Scene4Programs />
                </div>
                <div ref={setRef(5)} data-scene="6">
                    <Scene6Method />
                </div>
                <div ref={setRef(6)} data-scene="7">
                    <Scene8Voices />
                </div>
                <div ref={setRef(7)} data-scene="8">
                    <Scene9BuildTheMan />
                </div>
                <div ref={setRef(8)} data-scene="9">
                    <Scene10Footer onNavigate={scrollToScene} />
                </div>
            </main>
        </div>
    );
}
