import React from 'react';
import { sceneList } from '@/lib/data';

export const SceneIndicator = ({ activeScene = 1, onNavigate }) => {
    return (
        <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-[999] flex-col gap-2">
            {sceneList.slice(0, 7).map((s) => {
                const active = activeScene === s.id;
                return (
                    <button
                        key={s.id}
                        onClick={() => onNavigate?.(s.id)}
                        aria-label={`Scene ${s.id} — ${s.name}`}
                        className={`group relative flex items-center gap-3 transition-all duration-500 ease-cinematic`}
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
