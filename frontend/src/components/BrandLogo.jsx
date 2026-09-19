import React from 'react';

const LOGO_SRC = `${process.env.PUBLIC_URL || ''}/al-qudwah-logo.png`;

const SIZE_CLASSES = {
    nav: 'h-8 sm:h-9 w-auto max-w-[9.5rem] sm:max-w-[11.5rem]',
    loading: 'h-10 sm:h-12 w-auto max-w-[11rem] sm:max-w-[14rem]',
    footer: 'h-7 sm:h-8 w-auto max-w-[9.5rem]',
};

export function BrandLogo({ className = '', size = 'nav' }) {
    return (
        <img
            src={LOGO_SRC}
            alt="Al-Qudwah"
            className={`object-contain object-left ${SIZE_CLASSES[size] || SIZE_CLASSES.nav} ${className}`}
            decoding="async"
        />
    );
}

export default BrandLogo;
