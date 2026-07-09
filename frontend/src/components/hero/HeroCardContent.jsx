import React from 'react';

const TIER_SIZES = {
    mobile: {
        title: 'text-[0.88rem]',
    },
    tablet: {
        title: 'text-[1.1rem]',
    },
    desktop: {
        title: 'text-[1.12rem]',
    },
};

function getCardImageSrc(item) {
    const cardImage = item.cardImage || `card/${item.id}.svg`;
    const path = cardImage.startsWith('/') ? cardImage : `/images/${cardImage}`;
    return `${process.env.PUBLIC_URL || ''}${path}`;
}

export default function HeroCardContent({ item, tier = 'desktop', isActive = true }) {
    const sizes = TIER_SIZES[tier] || TIER_SIZES.desktop;
    const cardSrc = getCardImageSrc(item);

    return (
        <div className={`hero-image-card relative h-full w-full ${isActive ? 'is-active' : ''}`}>
            <img
                src={cardSrc}
                alt=""
                className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_22px_46px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-cinematic group-hover:scale-[1.018]"
                loading={isActive ? 'eager' : 'lazy'}
                decoding="async"
            />

            <div className="hero-image-card-copy absolute bottom-[12.8%] left-[13.6%] z-[2] flex max-w-[54%] items-center">
                <h3
                    className={`whitespace-nowrap font-display font-black leading-none text-white drop-shadow-[0_2px_10px_rgba(20,28,24,0.78)] transition-transform duration-300 group-hover:translate-x-0.5 ${sizes.title}`}
                >
                    {item.headline}
                </h3>
            </div>
        </div>
    );
}
