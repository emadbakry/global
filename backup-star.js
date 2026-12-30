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

/* Star React guest checkout: retire once the theme controls loading explicitly.
   Never submit on behalf of the visitor or bypass React's in-flight guard. */
(() => {
    const selector = 'button#s-cart-summary-card-submit.star-cart-summary-submit';
    const style = document.createElement('style');
    style.textContent = `
        ${selector}[data-star-retry]:not(:disabled) { pointer-events: auto !important; }
        ${selector}[data-star-retry] > .s-button-loader { display: none !important; }
        ${selector}[data-star-retry] > .s-button-text { display: inline !important; visibility: visible !important; opacity: 1 !important; }
    `;
    document.head.appendChild(style);

    let active, timer, recovery;
    const guest = () => window.salla?.config?.isGuest?.() === true;
    const clear = () => {
        clearTimeout(timer);
        recovery?.remove();
        recovery = null;
        active = null;
    };
    const restore = () => {
        const button = active;
        clear();
        if (button?.isConnected && !button.disabled && guest()) {
            button.setAttribute('data-star-retry', '');
        }
    };

    document.addEventListener('click', (e) => {
        const button = e.target.closest?.(selector);
        if (!button || button.disabled) return;
        button.removeAttribute('data-star-retry');
        clear();
        if (!guest()) return;
        active = button;
        // No login event: the SDK may have failed or still be awaiting a response.
        timer = setTimeout(() => {
            restore();
            if (!button.hasAttribute('data-star-retry') || !button.querySelector('.s-button-loader')) return;
            // If React is still waiting, offer a user-initiated reset, never an automatic retry.
            recovery = document.createElement('button');
            recovery.type = 'button';
            recovery.textContent = document.documentElement.lang.startsWith('ar')
                ? 'تعذّر المتابعة؟ حدّث السلة' : 'Having trouble? Refresh cart';
            recovery.style.cssText = 'display:block;margin:8px auto;text-decoration:underline;color:inherit';
            recovery.onclick = () => window.location.reload();
            button.after(recovery);
        }, 10000);
    }, true);

    const init = () => {
        const event = window.salla?.event;
        if (!event?.on) return setTimeout(init, 500);
        event.on('login::open', (options) => {
            if (active && options?.source === 'cart-submit') restore();
        });
        event.on('salla-login::dismissed', () => { if (active) restore(); });
        event.on('auth::logged.in', () => {
            clear();
            document.querySelector(selector)?.removeAttribute('data-star-retry');
        });
    };
    init();
})();
