import React, { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import Cal, { getCalApi } from '@calcom/embed-react';
import { X } from 'lucide-react';
import { CALCOM_LINK, CALCOM_URL } from '@/lib/data';
import '@/styles/cal-booking.css';

const CAL_NAMESPACE = 'qudwah-private-consultation';

const CAL_UI = {
    theme: 'dark',
    layout: 'month_view',
    hideEventTypeDetails: true,
    showTimezoneWhenEventDetailsHidden: true,
    styles: {
        body: { background: '#0a0a0a' },
        eventTypeListItem: { background: '#111111', color: '#f5f5f5' },
        availabilityDatePicker: { background: '#111111', color: '#f5f5f5' },
    },
    cssVarsPerTheme: {
        light: {
            'cal-brand': '#2e8b57',
            'cal-brand-emphasis': '#27784b',
            'cal-brand-text': '#ffffff',
            'cal-brand-subtle': '#c9a84c',
            'cal-text': '#161616',
            'cal-text-emphasis': '#090909',
            'cal-text-subtle': '#4f4f4f',
            'cal-bg': '#f7f5ef',
            'cal-bg-subtle': '#efede6',
            'cal-bg-muted': '#e7e3d8',
            'cal-border': 'rgba(46, 139, 87, 0.28)',
            'cal-border-emphasis': '#2e8b57',
            'cal-border-booker': 'rgba(201, 168, 76, 0.35)',
            'cal-border-booker-width': '1px',
            'radius-lg': '14px',
            'radius-xl': '18px',
            'radius-2xl': '22px',
        },
        dark: {
            'cal-brand': '#2e8b57',
            'cal-brand-emphasis': '#3ca46b',
            'cal-brand-text': '#ffffff',
            'cal-brand-subtle': '#c9a84c',
            'cal-text': '#f5f5f5',
            'cal-text-emphasis': '#ffffff',
            'cal-text-subtle': '#b6b6b6',
            'cal-text-muted': '#777777',
            'cal-bg': '#0a0a0a',
            'cal-bg-emphasis': '#171717',
            'cal-bg-subtle': '#111111',
            'cal-bg-muted': '#1d1d1d',
            'cal-bg-inverted': '#f5f5f5',
            'cal-border': 'rgba(255, 255, 255, 0.12)',
            'cal-border-emphasis': '#2e8b57',
            'cal-border-subtle': 'rgba(201, 168, 76, 0.2)',
            'cal-border-booker': 'rgba(201, 168, 76, 0.38)',
            'cal-border-booker-width': '1px',
            radius: '8px',
            'radius-md': '12px',
            'radius-lg': '14px',
            'radius-xl': '18px',
            'radius-2xl': '22px',
            'radius-3xl': '26px',
        },
    },
};

const CalBookingModal = ({ open, onOpenChange }) => {
    const [status, setStatus] = useState('loading');

    useEffect(() => {
        if (!open) return undefined;

        let active = true;
        let calApi;
        const onReady = () => active && setStatus('ready');
        const onFailed = () => active && setStatus('failed');

        setStatus('loading');
        getCalApi({ namespace: CAL_NAMESPACE }).then((api) => {
            if (!active) return;
            calApi = api;
            api('ui', CAL_UI);
            api('on', { action: 'linkReady', callback: onReady });
            api('on', { action: 'linkFailed', callback: onFailed });
        }).catch(onFailed);

        return () => {
            active = false;
            calApi?.('off', { action: 'linkReady', callback: onReady });
            calApi?.('off', { action: 'linkFailed', callback: onFailed });
        };
    }, [open]);

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="cal-booking-overlay" />
                <Dialog.Content className="cal-booking-dialog">
                    <header className="cal-booking-header">
                        <div>
                            <p className="cal-booking-eyebrow">PRIVATE GUIDANCE</p>
                            <Dialog.Title className="cal-booking-title">
                                Book a private consultation
                            </Dialog.Title>
                            <Dialog.Description className="cal-booking-description">
                                Choose a suitable time for a 30-minute Google Meet session.
                            </Dialog.Description>
                        </div>
                        <Dialog.Close className="cal-booking-close" aria-label="Close booking calendar">
                            <X aria-hidden size={20} />
                        </Dialog.Close>
                    </header>

                    <div className="cal-booking-frame">
                        {status === 'loading' ? (
                            <div className="cal-booking-loading" role="status">
                                <span className="cal-booking-loading-dot" />
                                Loading available times…
                            </div>
                        ) : null}

                        {status === 'failed' ? (
                            <div className="cal-booking-error" role="alert">
                                <p>The calendar could not be loaded inside this page.</p>
                                <a href={CALCOM_URL} target="_blank" rel="noopener noreferrer">
                                    Open the secure booking page
                                </a>
                            </div>
                        ) : (
                            <Cal
                                namespace={CAL_NAMESPACE}
                                calLink={CALCOM_LINK}
                                className="cal-booking-embed"
                                config={{ layout: 'month_view', theme: 'dark' }}
                            />
                        )}
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default CalBookingModal;
