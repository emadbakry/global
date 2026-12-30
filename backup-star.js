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

/* Star React: store payment logos below the product form. */
(() => {
    const id = 'star-product-payments';
    if (document.getElementById(id)) return;

    const style = document.createElement('style');
    style.id = id;
    style.textContent = `
        .star-product-payments { display: block; }
        .star-product-payments:has(.s-payments-list-item) {
            margin-block: 1rem;
            padding: .75rem;
            border: 1px solid color-mix(in srgb, currentColor 15%, transparent);
            border-radius: .75rem;
        }
        .star-product-payments .s-payments-list {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: center;
            gap: .5rem;
            margin: 0;
            padding: 0;
            list-style: none;
        }
        .star-product-payments .s-payments-list-item {
            display: grid;
            place-items: center;
            width: 48px;
            height: 32px;
            padding: 3px;
            box-sizing: border-box;
            background: white;
            border-radius: .5rem;
        }
        .star-product-payments .s-payments-list-item img {
            width: 42px;
            height: 26px;
            object-fit: contain;
        }
    `;
    document.head.appendChild(style);

    const target = '.product-single-main .product-end-content > form.product-form';
    function mount(form) {
        const section = form.parentElement;
        if (!section || section.querySelector('salla-payments')) return;
        const payments = document.createElement('salla-payments');
        const wrap = document.createElement('div');
        wrap.className = 'star-product-payments';
        payments.setAttribute('with-sbc', 'false');
        wrap.appendChild(payments);
        form.after(wrap);
    }

    // React replaces the form on client-side product navigation.
    const observer = new MutationObserver(records => {
        for (const record of records) {
            for (const node of record.addedNodes) {
                if (node.nodeType !== 1 || !node.isConnected) continue;
                if (!node.matches('form, .product-end-content, .product-single-main') &&
                    !node.querySelector('form.product-form')) continue;
                if (node.matches(target)) mount(node);
                else node.querySelectorAll(target).forEach(mount);
            }
        }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    document.querySelectorAll(target).forEach(mount);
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
