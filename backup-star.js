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

/* Star React: clear stale guest checkout loading after 3 seconds.
   Keep React's nodes, validation and in-flight submit guard intact. */
(() => {
    const selector = 'button#s-cart-summary-card-submit.star-cart-summary-submit';
    const guest = () => window.salla?.config?.isGuest?.() === true;
    const watching = new WeakSet();

    document.addEventListener('click', (event) => {
        const button = event.target.closest?.(selector);
        if (!button || button.disabled || !guest() || watching.has(button)) return;

        // React may reuse the previous spinner on the next attempt.
        const previous = button.querySelector(':scope > [data-star-spinner]');
        if (previous) {
            previous.removeAttribute('data-star-spinner');
            previous.classList.add('s-button-loader');
            button.querySelector('.s-button-text')?.classList.add('s-button-hide');
        }

        watching.add(button);
        let timer;
        const observe = () => {
            const loader = button.querySelector(':scope > .s-button-loader');
            if (!loader) return;
            observer.disconnect();
            clearTimeout(timer);
            setTimeout(() => {
                watching.delete(button);
                if (!button.isConnected || !guest() || loader.parentNode !== button ||
                    !loader.classList.contains('s-button-loader')) return;
                button.querySelector('.s-button-text')?.classList.remove('s-button-hide');
                loader.classList.remove('s-button-loader');
                loader.setAttribute('data-star-spinner', '');
            }, 3000);
        };
        const observer = new MutationObserver(observe);
        observer.observe(button, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
        timer = setTimeout(() => {
            observer.disconnect();
            watching.delete(button);
        }, 3000);
        observe();
    }, true);
})();
