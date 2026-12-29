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
