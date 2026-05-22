import React, { useEffect } from 'react';
import { sceneList } from '@/lib/data';
import useInactivityHide from '@/hooks/useInactivityHide';

const INACTIVITY_MS = 1000;

export const SceneIndicator = ({ activeScene = 1, onNavigate }) => {
    const { visible, ping } = useInactivityHide(INACTIVITY_MS);

    useEffect(() => {
        ping();
    }, [activeScene, ping]);

    return (
        <div
            className={`hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-[999] flex-col gap-2 transition-[opacity,transform] duration-300 ease-cinematic ${
                visible
                    ? 'opacity-100 translate-x-0 pointer-events-auto'
                    : 'opacity-0 translate-x-3 pointer-events-none'
            }`}
            aria-hidden={!visible}
        >
            {sceneList.slice(0, 8).map((s) => {
                const active = activeScene === s.id;
                return (
                    <button
                        key={s.id}
                        onClick={() => {
                            onNavigate?.(s.id);
                            ping();
                        }}
                        aria-label={`Scene ${s.id} — ${s.name}`}
                        className="group relative flex items-center gap-3 transition-all duration-500 ease-cinematic"
                    >
                        <span
                            className={`absolute right-full mr-3 whitespace-nowrap text-[0.65rem] tracking-[0.25em] uppercase font-display text-foreground/70 transition-opacity duration-300 ${
                                active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                            }`}
                        >
                            {String(s.id).padStart(2, '0')} · {s.name}
                        </span>
                        <span
                            className={`block transition-all duration-500 ease-cinematic rounded-full ${
                                active
                                    ? 'h-6 w-[3px] bg-primary shadow-glow'
                                    : 'h-1.5 w-1.5 bg-foreground/30 group-hover:bg-foreground/70'
                            }`}
                        />
                    </button>
                );
            })}
        </div>
    );
};

export default SceneIndicator;
