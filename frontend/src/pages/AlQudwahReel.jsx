import React, { useEffect, useRef, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from '@/components/Navigation';
import SceneIndicator from '@/components/SceneIndicator';

import Scene1Hero from '@/scenes/Scene1Hero';
import Scene2Duality from '@/scenes/Scene2Duality';
import Scene3Words from '@/scenes/Scene3Words';
import Scene4Programs from '@/scenes/Scene4Programs';
import Scene5Man from '@/scenes/Scene5Man';
import Scene6Method from '@/scenes/Scene6Method';
import Scene7Camp from '@/scenes/Scene7Camp';
import Scene8Voices from '@/scenes/Scene8Voices';
import Scene9Door from '@/scenes/Scene9Door';
import Scene10Footer from '@/scenes/Scene10Footer';

gsap.registerPlugin(ScrollTrigger);

/**
 * The Reel — root cinematic page that stitches all 10 scenes together.
 * - Lenis powers silky inertial scrolling on the document.
 * - GSAP ScrollTrigger handles pinning for tall scenes (3, 4, 6).
 * - IntersectionObserver tracks the active scene for nav + side indicator.
 * NOTE: We deliberately avoid CSS scroll-snap — it fights Lenis & GSAP pinning.
 *       The "snap" feel comes from short, deterministic scenes plus inertial easing.
 */
export default function AlQudwahReel() {
    const wrapperRef = useRef(null);
    const sectionRefs = useRef([]);
    const [activeScene, setActiveScene] = useState(1);

    /* ------------------------- Lenis + GSAP bridge ------------------------- */
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            smoothTouch: false,
            wheelMultiplier: 1,
            touchMultiplier: 1.4,
        });

        lenis.on('scroll', ScrollTrigger.update);
        const raf = (time) => lenis.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        // expose for scrollToScene()
        window.__lenis = lenis;

        // Refresh ScrollTrigger after fonts/images settle
        const refreshId = setTimeout(() => ScrollTrigger.refresh(), 400);

        return () => {
            clearTimeout(refreshId);
            gsap.ticker.remove(raf);
            lenis.destroy();
            delete window.__lenis;
        };
    }, []);

    /* --------------------- Active scene observer ---------------------
       Uses a 1px-tall horizontal slice at the viewport center as the
       trigger zone. Whichever scene crosses that line is "active".
       This works correctly for tall scenes (e.g. Programs at 500vh)
       where a simple ratio threshold would never match. */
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
    }, []);

    /* --------------------- Programmatic navigation --------------------- */
    const scrollToScene = (id) => {
        const target = sectionRefs.current[id - 1];
        if (!target) return;
        const lenis = window.__lenis;
        if (lenis) {
            lenis.scrollTo(target, { offset: 0, duration: 1.4 });
        } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const setRef = (idx) => (el) => {
        sectionRefs.current[idx] = el;
    };

    return (
        <div ref={wrapperRef} className="relative w-full bg-background text-foreground">
            <Navigation activeScene={activeScene} onNavigate={scrollToScene} />
            <SceneIndicator activeScene={activeScene} onNavigate={scrollToScene} />

            <main data-testid="reel-main">
                <div ref={setRef(0)} data-scene="1">
                    <Scene1Hero onCTA={() => scrollToScene(9)} />
                </div>
                <div ref={setRef(1)} data-scene="2">
                    <Scene2Duality />
                </div>
                <div ref={setRef(2)} data-scene="3">
                    <Scene3Words />
                </div>
                <div ref={setRef(3)} data-scene="4">
                    <Scene4Programs />
                </div>
                <div ref={setRef(4)} data-scene="5">
                    <Scene5Man onCTA={() => scrollToScene(9)} />
                </div>
                <div ref={setRef(5)} data-scene="6">
                    <Scene6Method />
                </div>
                <div ref={setRef(6)} data-scene="7">
                    <Scene7Camp />
                </div>
                <div ref={setRef(7)} data-scene="8">
                    <Scene8Voices />
                </div>
                <div ref={setRef(8)} data-scene="9">
                    <Scene9Door onCTA={() => scrollToScene(10)} />
                </div>
                <div ref={setRef(9)} data-scene="10">
                    <Scene10Footer onNavigate={scrollToScene} />
                </div>
            </main>
        </div>
    );
}
