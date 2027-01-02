console.log("star react backup");


// Temporary fix: iBrand iOS App Only
(() => {
    const applyFix = () => {
        // متجر آي براند فقط
        if (String(salla.config.get('store.id')) !== '1972477543') return;

        // أجهزة iOS فقط
        const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
            (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

        if (!isIOS) return;

        // تطبيق الجوال فقط
        if (salla.config.isMobileApp?.() !== true) return;

        if (document.getElementById('ibrand-ios-fix')) return;

        const style = document.createElement('style');
        style.id = 'ibrand-ios-fix';
        style.textContent = `
            footer.btm-nav-outer {
                display: none !important;
            }

            :root, body {
                --bottom-menu-height: 0px !important;
            }
        `;

        document.head.appendChild(style);
    };

    const init = () => {
        if (typeof window.salla?.onReady === 'function') {
            window.salla.onReady(applyFix);
        } else {
            setTimeout(init, 250);
        }
    };

    init();
})();

/* React cart: cap the spinner, never unlock or resubmit a pending checkout. */
(() => {
    const selector = 'button#s-cart-summary-card-submit.star-cart-summary-submit';
    const timers = new WeakMap();
    const invalid = new WeakSet();
    const stop = button => {
        clearTimeout(timers.get(button));
        timers.delete(button);
        const loader = button.querySelector(':scope > .s-button-loader');
        if (!loader) return;
        loader.classList.remove('s-button-loader');
        loader.setAttribute('data-cart-spinner', '');
        button.querySelector('.s-button-text')?.classList.remove('s-button-hide');
    };
    const sync = button => {
        if (!button.querySelector(':scope > .s-button-loader') || invalid.has(button)) {
            stop(button);
        } else if (!timers.has(button)) {
            timers.set(button, setTimeout(() => stop(button), 3000));
        }
    };
    // Follow the actual loading class across React navigation and remounts.
    let current;
    const changes = new MutationObserver(() => { if (current) sync(current); });
    const attach = () => {
        const button = document.querySelector(selector);
        if (button === current) return;
        changes.disconnect();
        current = button;
        if (!button) return;
        changes.observe(button, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
        sync(button);
    };
    new MutationObserver(() => {
        if (!current?.isConnected && (current || document.getElementById('s-cart-summary-card-submit'))) attach();
    }).observe(document.documentElement, { childList: true, subtree: true });
    attach();

    document.addEventListener('invalid', e => {
        if (!current || !e.target.closest('form[id^="item-"]')) return;
        invalid.add(current);
        stop(current);
    }, true);
    document.addEventListener('click', e => {
        const button = e.target.closest?.(selector);
        if (!button || button.disabled) return;
        invalid.delete(button);
        // React can reuse the same spinner on retry.
        const loader = button.querySelector(':scope > [data-cart-spinner]');
        if (!loader) return;
        loader.removeAttribute('data-cart-spinner');
        loader.classList.add('s-button-loader');
        button.querySelector('.s-button-text')?.classList.add('s-button-hide');
    }, true);
})();

/* iBrand web: retry only a login already requested by Salla checkout. */
(() => {
    const init = () => {
        const { config, event, cart } = window.salla;
        if (String(config.get('store.id')) !== '1972477543' || config.isMobileApp?.()) return;
        if (typeof cart?.loginOnCartPage !== 'function' || !event?.on) return;
        const selector = 'button#s-cart-summary-card-submit.star-cart-summary-submit';
        let retryButton;
        const clear = () => { retryButton = null; };
        event.on('auth::logged.in', clear);
        event.on('login::open', options => {
            retryButton = options?.source === 'cart-submit'
                ? document.querySelector(selector) : null;
        });
        document.addEventListener('click', e => {
            if (!retryButton || e.target.closest?.(selector) !== retryButton ||
                retryButton.disabled || !config.isGuest() || e.defaultPrevented) return;
            if (document.querySelector('.s-login-modal iframe')?.offsetWidth) return;
            if (![...document.querySelectorAll('form[id^="item-"]')].every(form => form.reportValidity())) {
                e.preventDefault();
                e.stopPropagation();
                return;
            }
            // Salla replaces the cancelled login listener and resumes checkout after auth.
            cart.loginOnCartPage();
            e.preventDefault();
            e.stopPropagation();
        }, true);
    };
    if (window.salla?.event?.on && window.salla?.config?.get?.('store.id')) init();
    else if (window.salla?.onReady) window.salla.onReady(init);
    else document.addEventListener('salla::ready', init, { once: true });
})();

/* Product page: on phones the name shows only in the alt header, so show the page title when that header is off. */
(() => {
    const style = document.createElement('style');
    style.id = 'star-mobile-product-title';
    // .sr-only is part of the selector: once the theme stops hiding the title, this rule no longer matches.
    style.textContent = `
        @media (max-width: 1023.98px) {
            :root:not(:has(.alt-header__title > h1)) .product-main-content > h2.sr-only {
                position: static;
                width: auto;
                height: auto;
                margin: 0 0 0.75rem;
                overflow: visible;
                clip: auto;
                white-space: normal;
                line-height: 1.6;
            }
        }
    `;
    document.head.appendChild(style);
})();
