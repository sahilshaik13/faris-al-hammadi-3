import React from 'react';

/** Visible only on mobile (≤767px). Layout code stays isolated from tablet/desktop. */
export const MobileOnly = ({ children, className = '' }) => (
    <div className={`block md:hidden ${className}`.trim()}>{children}</div>
);

/** Visible only on tablet (768px–1023px). */
export const TabletOnly = ({ children, className = '' }) => (
    <div className={`hidden md:block lg:hidden ${className}`.trim()}>{children}</div>
);

/** Visible only on desktop (≥1024px). */
export const DesktopOnly = ({ children, className = '' }) => (
    <div className={`hidden lg:block ${className}`.trim()}>{children}</div>
);
