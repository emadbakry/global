/* Additional dark storefront fixes */
(() => {
  const style = document.createElement("style");
  style.textContent = `
/* Keep the floating SBC seal clear of mobile purchase controls. */
@media (max-width: 1023px) {
  body.product-single .sbc-verify-seal .sbc-seal-frame {
    bottom: 180px !important;
  }

  body.cart:has(.aali-cart-summary-card.s-cart-summary-card--mobile) .sbc-verify-seal .sbc-seal-frame {
    bottom: calc(200px + env(safe-area-inset-bottom, 0px)) !important;
  }
}

/* Salla now places its SBC seal in the page after the footer, right under Aali's fixed
   mobile navigation. Give it a row of its own inside the footer, above the navigation.
   --sbc-seal-clear repeats the space the theme's footer already keeps for its fixed bars. */
@media (max-width: 767px) {
  body.show-mobile-nav:has(> .sbc-seal-slot) {
    --sbc-seal-clear: calc(var(--mobile-nav-height, 0px) + 0.5rem);
  }

  body.show-mobile-nav.aali-purchase-floating:has(> .sbc-seal-slot) {
    --sbc-seal-clear: calc(var(--mobile-nav-visible-height, 61px) + var(--aali-purchase-height, 0px) + 0.5rem);
  }

  body.show-mobile-nav.cart:has(> .sbc-seal-slot) {
    --sbc-seal-clear: calc(var(--cart-summary-height, 9rem) + var(--mobile-nav-height, 0px) + 0.5rem);
  }

  body.show-mobile-nav:has(> .sbc-seal-slot) #app .store-footer {
    padding-bottom: calc(var(--sbc-seal-clear) + 44px + 0.5rem) !important;
  }

  body.show-mobile-nav > .sbc-seal-slot {
    position: relative;
    z-index: 27;
    margin: calc(-44px - var(--sbc-seal-clear)) 0 var(--sbc-seal-clear) !important;
  }
}

/* Safari stops painting product details while the merged header keeps #app positioned. */
body.product-single > #app.app-inner.header-merged {
  position: static;
}

/* Keep the open account menu above the mobile cart and bottom navigation. */
@media (max-width: 1023px) {
  #app.cart .s-user-menu-relative-dropdown:has(.s-user-menu-toggler.opened .s-user-menu-dropdown),
  #app.cart #mainnav > .inner:has(.s-user-menu-toggler.opened .s-user-menu-dropdown) {
    z-index: 51 !important;
  }
}

/* Aali React: account order details */
.dark #app main:has(.single-order-header-item) :is(tr:has(> .single-order-header-item), .shipping-orders > .bg-white) {
    background: var(--dm-bg-sec, #222) !important;
    border-color: #ffffff30 !important;
    color: var(--dm-text-main, #fff) !important;
}
.dark #app .single-order-header-item .text-gray-400,
.dark #app .shipping-orders .order-item .w-40 {
    color: var(--dm-text-sec, #ededed) !important;
}
.dark #app main:has(.single-order-header-item) .shipping-orders > .bg-white:not(.order-item) img {
    background: #fff;
    border-radius: 5px;
    padding: 3px;
}
.dark #app main:has(.single-order-header-item) .s-order-totals-card-cashback {
    background: var(--dm-bg-main, #111) !important;
    border-color: #ffffff30 !important;
}
.dark #app .s-order-totals-card-cashback :is(.s-order-totals-card-cashback-label, .s-order-totals-card-cashback-hint, .sicon-wallet) {
    color: var(--dm-text-sec, #ededed) !important;
}
.dark #app .s-order-totals-card-cashback-credited :is(.s-order-totals-card-cashback-amount, .s-order-totals-card-cashback-chip) {
    color: #a7f3d0 !important;
}
.dark #app .s-order-totals-card-cashback-credited .s-order-totals-card-cashback-chip {
    background: #103b2b !important;
}

.dark .s-rating-modal-wrap .s-rating-modal-footer button.s-button-primary {
    background: var(--dm-text-main, #fff) !important;
    color: var(--dm-bg-main, #111) !important;
    border-color: transparent !important;
}
.dark .s-rating-modal-wrap .s-rating-modal-footer button.s-button-primary .s-button-text {
    color: inherit !important;
}

/* Salla mounts the rating modal outside #app */
.dark .s-rating-modal-wrap .s-modal-body {
    background: var(--dm-bg-sec, #222) !important;
    color: var(--dm-text-main, #fff) !important;
}
.dark .s-rating-modal-wrap :is(.s-modal-title, .s-rating-modal-title, .s-placeholder-title, .s-rating-modal-contact p) {
    color: var(--dm-text-main, #fff) !important;
}
.dark .s-rating-modal-wrap :is(.s-modal-close, .s-rating-modal-comment, .filepond--drop-label, .s-rating-modal-contact, .s-rating-modal-rounded-icon) {
    background: var(--dm-bg-main, #111) !important;
    color: var(--dm-text-main, #fff) !important;
    border-color: #ffffff45 !important;
}
.dark .s-rating-modal-wrap :is(.s-rating-modal-subtitle, .s-rating-modal-filepond-placeholder, .s-rating-modal-upload-count, .s-placeholder-description),
.dark .s-rating-modal-wrap .s-rating-modal-comment::placeholder {
    color: var(--dm-text-sec, #ededed) !important;
}
.dark .s-rating-modal-wrap .s-rating-modal-contact-icons > span {
    background: var(--dm-text-main, #fff) !important;
    color: var(--dm-bg-main, #111) !important;
}
.dark .s-rating-modal-wrap .s-rating-modal-loyalty-points-note-container {
    background: #103b2b !important;
}
.dark .s-rating-modal-wrap :is(.s-rating-modal-loyalty-points-note-text, .s-rating-modal-loyalty-points-note-icon) {
    color: #a7f3d0 !important;
}

.dark .s-cashback-banner-value {
    color: var(--dm-text-sec, #ededed) !important;
}

/* Blog listing, category and author pages */
.dark body:is(.blog-index, .blog-index-category, .blog-index-author) #app main :is(.post-entry, .cat-filter .dropdown__menu),
.dark body.blog-single #app main .main-content.blog-category {
    background-color: var(--dm-bg-sec, #222) !important;
    color: var(--dm-text-main, #fff) !important;
    border-color: #ffffff30 !important;
}
.dark body:is(.blog-index, .blog-index-category, .blog-index-author) #app main :is(nav h2, nav a, .main-content > .mb-6 h1, .post-entry__title, .post-entry__title a, .s-blog-tags-more, .cat-filter h2),
.dark body.blog-single #app main .blog-category > h1 {
    color: var(--dm-text-main, #fff) !important;
}
.dark body:is(.blog-index, .blog-index-category, .blog-index-author, .blog-single) #app main :is(.post-entry, .blog-category) :is(.text-gray-500, .text-gray-500 a, .sicon-user, .sicon-calendar-date, .sicon-tag, .fix-align) {
    color: var(--dm-text-sec, #ededed) !important;
}
.dark body.blog-single #app .blog-category article a[href],
.dark body.page-single #app .single-page-cls .content-entry :is(p, li) a[href]:is(:not([class]), [class=""]):not([style]) {
    color: var(--dm-text-main, #fff) !important;
    text-decoration: underline;
    text-underline-offset: .2em;
}

/* Custom GML contact card: leave the gold email action untouched */
.dark body.page-single #app .content-entry .gml-contact-card {
    background: var(--dm-bg-sec, #222) !important;
}
.dark body.page-single #app .content-entry .gml-contact-card :is(.gml-contact-title, a.gml-btn-whatsapp) {
    color: var(--dm-text-main, #fff) !important;
}
.dark body.page-single #app .content-entry .gml-contact-card .gml-contact-desc {
    color: var(--dm-text-sec, #ededed) !important;
}

/* Improve the white remove icon's contrast on the cart's coral button */
.dark #app.cart .cart-item .remove-item-wrapper button.btn--delete {
    background: #b42332 !important;
    border-color: #b42332 !important;
    color: #fff !important;
}

/* Fixed shipment tracking on dark receipts */
.dark body.thank-you .s-order-shipments-cta {
    background: var(--dm-bg-sec, #222) !important;
    border-top-color: #ffffff30 !important;
}
.dark body.thank-you .s-order-shipments-cta .s-order-shipments-track-primary {
    background: var(--dm-bg-main, #111) !important;
    color: var(--dm-text-main, #fff) !important;
    border-color: currentColor !important;
}
.dark body.thank-you .s-order-shipments-cta .s-order-shipments-track-primary[aria-disabled="true"] {
    color: var(--dm-text-sec, #ededed) !important;
    border-color: #ffffff40 !important;
}
.dark body.thank-you .s-order-shipments-cta .s-order-shipments-track-primary :is(span, svg) {
    color: inherit !important;
}
.dark body.thank-you .s-order-shipments-cta .s-order-shipments-track-primary svg {
    fill: currentColor !important;
}

/* Keep the fixed shipment action above Aali's mobile navigation. */
body.thank-you.mobile-nav-is-on .s-thank-you-page-wrapper .s-order-shipments-cta {
    bottom: var(--mobile-nav-visible-height, 0px) !important;
}

/* Dark thank-you rewards: points and any other cards supplied by Salla */
.dark #app .s-thank-you-page-wrapper .s-order-rewards-card {
    background: var(--dm-bg-sec, #222) !important;
    border-color: #ffffff30 !important;
    color: var(--dm-text-main, #fff) !important;
}
.dark #app .s-thank-you-page-wrapper .s-order-rewards-card :is(.s-order-rewards-icon, .s-order-rewards-arrow, .s-order-rewards-copy b) {
    color: var(--dm-text-main, #fff) !important;
}
.dark #app .s-thank-you-page-wrapper .s-order-rewards-copy > span {
    color: var(--dm-text-sec, #ededed) !important;
}
.dark #app .s-thank-you-page-wrapper .s-order-rewards-divider {
    border-color: #ffffff30 !important;
}

.dark #app .s-thank-you-page-wrapper .s-order-shipments-placeholder {
    color: var(--dm-text-sec, #ededed) !important;
}

/* Keep payment artwork legible on the dark receipt */
.dark #app .s-thank-you-page-wrapper .s-order-payment-logo:has(img) {
    background: #fff !important;
    border-radius: 5px;
    box-shadow: 0 0 0 2px #fff;
}
.dark #app .s-thank-you-page-wrapper .s-order-payment-logo img {
    object-fit: contain;
}

/* Brand index and product recommendation */
.dark #app main:has(.brands-nav__item) h1,
.dark #app .aali-product-page .s-reviews-summary-recommendation-percentage {
    color: var(--dm-text-main, #fff) !important;
}

/* GML's two red link colors, lightened in dark product descriptions */
.dark #app .aali-product-page .product__description a:is([style*="color: rgb(255, 36, 36)"], [style*="color: rgb(255, 0, 0)"], [style*="color: #ff0000" i], [style*="color: #ff2424" i]),
.dark #app .aali-product-page .product__description a:is([style*="color: rgb(255, 36, 36)"], [style*="color: rgb(255, 0, 0)"], [style*="color: #ff0000" i], [style*="color: #ff2424" i]) strong {
    color: #ff8585 !important;
    text-decoration: underline;
}

`;
  document.head.appendChild(style);
})();

// Aali: dark installment widgets rendered in open shadow roots.
(() => {
  const key = Symbol.for('aali.installment.theme');
  if (window[key] || !window.CSSStyleSheet || !CSSStyleSheet.prototype.replaceSync || !('adoptedStyleSheets' in ShadowRoot.prototype)) return;
  const selector = 'salla-installment tamara-widget, salla-installment #tabbyPromo span[class*="containerPortal"], tamara-widget-popup, [class*="dialogContent"] > span[class*="containerPortal"]';
  const rules = [
    '.tamara-summary-widget__container, [class*="SnippetWrapper__SnippetWrapper__Content"], .tamara-popup__inner, .tamara-popup__inner__header, .tamara-popup__inner__body, .tamara-popup__inner__footer, [class*="LearnMoreContainer__LearnMoreContainer--"] {background:var(--dm-bg-sec,#222)!important;border-color:#ffffff30!important;color:var(--dm-text-main,#fff)!important}',
    '.popup-content-installment-plan__body, [class*="InstallmentItem__InstallmentItem--"] {background:var(--dm-bg-main,#111)!important;border-color:#ffffff30!important}',
    '.tamara-summary-widget__container :is(.content-wrapper,span), .tamara-popup__inner :is(h1,h2,h3,p,li,label), [class*="SnippetContent__SnippetContent__Text"], [class*="SnippetContent__SnippetContent__Text"] :is(span,strong), [class*="LearnMoreContainer__"] [class*="Text__Text--"]:not(button *,a *) {color:var(--dm-text-main,#fff)!important}',
    '.tamara-inline-learn-more-link, [class*="SnippetContent__SnippetContent__Text"] span[class*="SnippetContent"][class*="Bold"] {text-decoration:underline!important}',
    '.tamara-inline-badge {background:#fff;border-radius:5px}'
  ].join('\n');
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(rules);
  const installed = new WeakSet();
  let frame = 0;
  function refresh() {
    frame = 0;
    const active = !!document.querySelector('.dark #app .aali-product-page salla-installment');
    sheet.disabled = !active;
    if (!active) return;
    document.querySelectorAll(selector).forEach(host => {
      const root = host.shadowRoot;
      if (!root || installed.has(root)) return;
      if (host.closest('[class*="dialogContent"]') && !root.querySelector('[class*="LearnMoreContainer__"]')) return;
      root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
      installed.add(root);
    });
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(refresh);
  }
  const observer = new MutationObserver(records => {
    if (records.some(r => Array.from(r.addedNodes).some(n =>
      n.nodeType === 1 && (n.matches(selector + ', salla-installment') || n.querySelector(selector + ', salla-installment'))
    ))) schedule();
  });
  observer.observe(document.documentElement, {childList:true, subtree:true});
  for (const el of [document.documentElement, document.body].filter(Boolean)) {
    new MutationObserver(schedule).observe(el, {attributes:true, attributeFilter:['class']});
  }
  // Providers can attach their shadow root after the host has been inserted.
  document.addEventListener('load', e => {
    if (e.target.localName === 'script') schedule();
  }, true);
  document.addEventListener('click', e => {
    if (e.target.closest?.('salla-installment')) {
      schedule();
      setTimeout(schedule, 450);
    }
  }, true);
  window[key] = observer;
  schedule();
})();

console.log("aali react backup");

(() => {
  const id = 'aali-react-color-fixes';
  const style = document.getElementById(id) || document.createElement('style');
  style.id = id;
  style.textContent = `
/* Center trust credentials and align the Arabic desktop app heading */
footer.store-footer .footer-bottom > salla-trust-badges.s-trust-badges-wrapper {
    justify-content: center !important;
    margin-inline: auto;
}
@media (min-width: 1024px) {
    [dir="rtl"] footer.store-footer .footer-bottom > salla-apps-icons > h3 {
        text-align: right !important;
    }
}

/* One footer color in light and dark: the theme maps these to the menus color in dark */
#app .store-footer {
    background-color: var(--footer-bg-color);
    color: var(--footer-text-color);
}

/* Savings badge, including the currency icon */
.dark #app.cart .s-cart-summary-card-bar-savings-badge {
    background: #103b2b !important;
    color: #a7f3d0 !important;
}
.dark #app.cart .s-cart-summary-card-bar-savings-badge :is(span, .sicon-sar) {
    color: inherit !important;
}

/* Verified reviews: buyer proof, order metadata, rewards and rating action */
.dark #app .aali-product-page salla-verified-review .s-verified-review-container {
    background: var(--dm-bg-sec, #222) !important;
    border-color: #ffffff30 !important;
    color: var(--dm-text-main, #fff) !important;
}
.dark #app .aali-product-page salla-verified-review .s-verified-review-container .s-verified-review-badge {
    background: #103b2b !important;
    color: #a7f3d0 !important;
}
.dark #app .aali-product-page salla-verified-review .s-verified-review-badge :is(.s-verified-review-badge-icon, svg, path) {
    color: inherit !important;
    fill: currentColor !important;
}
.dark #app .aali-product-page salla-verified-review .s-verified-review-container :is(.s-verified-review-order, .s-verified-review-subtitle) {
    color: var(--dm-text-sec, #ededed) !important;
}
.dark #app .aali-product-page salla-verified-review .s-verified-review-container :is(.s-verified-review-title, .s-verified-review-loyalty) {
    color: var(--dm-text-main, #fff) !important;
}
.dark #app .aali-product-page salla-verified-review .s-verified-review-glow {
    background: var(--dm-text-main, #fff) !important;
    opacity: .05 !important;
}
.dark #app .aali-product-page salla-verified-review .s-verified-review-image {
    background: var(--dm-bg-main, #111) !important;
}
.dark #app .aali-product-page salla-verified-review .s-verified-review-actions button.s-verified-review-cta {
    background: var(--dm-text-main, #fff) !important;
    color: var(--dm-bg-main, #111) !important;
    border-color: transparent !important;
}
.dark #app .aali-product-page salla-verified-review .s-verified-review-actions button.s-verified-review-cta .s-button-text {
    color: inherit !important;
}

/* Product installment cards in dark mode */
.dark #app .aali-product-page salla-installment :is(.s-installment-madfu-wrapper, .s-installment-emkan-wrapper, #tabbyPromoWrapper) {
    background: var(--dm-bg-sec, #222) !important;
    border-color: #ffffff30 !important;
    color: var(--dm-text-main, #fff) !important;
}
.dark #app .aali-product-page salla-installment :is(.s-installment-madfu-content-text, .s-installment-emkan-content-text, .sicon-sar) {
    color: var(--dm-text-main, #fff) !important;
}
.dark #app .aali-product-page salla-installment :is(.s-installment-emkan-content, .s-installment-madfu-content) img {
    background: #fff;
    padding: 3px;
    border-radius: 6px;
    box-sizing: border-box;
}

/* Dark cart: offer details popover */
.dark #app.cart .s-conditional-offer-banner .s-conditional-offer-tooltip {
    background: var(--dm-bg-sec, #222) !important;
    color: var(--dm-text-sec, #ededed) !important;
    border-color: color-mix(in srgb, currentColor 30%, transparent) !important;
    box-shadow: 0 4px 18px #0006, 0 0 0 1px #ffffff30;
}
.dark #app.cart .s-conditional-offer-tooltip :is(.s-conditional-offer-tooltip-title, .s-conditional-offer-tier-title, .s-conditional-offer-tier-icon) {
    color: var(--dm-text-main, #fff) !important;
}
.dark #app.cart .s-conditional-offer-tooltip :is(.s-conditional-offer-tier-text, .sicon-sar) {
    color: var(--dm-text-sec, #ededed) !important;
}
.dark #app.cart .s-conditional-offer-tooltip .s-conditional-offer-tier-icon {
    background: var(--dm-bg-main, #111) !important;
}

/* Dark product actions and catalog cards */
.dark #app :is(salla-add-product-button.aali-atc-btn, salla-add-product-button.aaliicon-add-to-cart-outer, salla-bought-together) button.s-button-primary.s-button-solid:not(:disabled, [aria-disabled="true"]) {
    background: var(--dm-text-main, #fff) !important;
    color: var(--dm-bg-main, #111) !important;
    border-color: transparent !important;
}
.dark #app :is(salla-add-product-button.aali-atc-btn, salla-add-product-button.aaliicon-add-to-cart-outer, salla-bought-together) button.s-button-primary.s-button-solid:not(:disabled, [aria-disabled="true"]) :is(.s-button-text, i) {
    color: inherit !important;
}

/* Dark order details: print and reorder */
.dark #app .single-order-header-item button.s-button-primary-outline,
.dark #app main:has(.single-order-header-item) .center-between button.s-button-primary-link {
    color: var(--dm-text-main, #fff) !important;
    border-color: currentColor !important;
    background: transparent !important;
}
.dark #app main:has(.single-order-header-item) .bg-white:has(> .center-between button.s-button-primary-link) {
    background: var(--dm-bg-sec, #222) !important;
    color: var(--dm-text-main, #fff) !important;
}
.dark #app main:has(.single-order-header-item) .center-between:has(button.s-button-primary-link) p {
    color: var(--dm-text-sec, #ededed) !important;
}
.dark #app main:has(.single-order-header-item) :is(.single-order-header-item, .center-between) button:is(.s-button-primary-outline, .s-button-primary-link) :is(.s-button-text, i) {
    color: inherit !important;
}

/* Dark orders list: filters, copy and review actions */
.dark #app .s-orders-filters button:is(.s-button-light-outline, .s-button-primary-outline),
.dark #app .s-orders-copy-to-clipboard-button button,
.dark #app button.s-orders-leave-review-btn {
    background: transparent !important;
    color: var(--dm-text-sec, #ededed) !important;
    border-color: currentColor !important;
}
.dark #app .s-orders-filters button.s-button-primary-outline,
.dark #app .s-orders-filters button.s-button-light-outline:hover,
.dark #app button.s-orders-leave-review-btn:hover {
    background: var(--dm-text-main, #fff) !important;
    color: var(--dm-bg-main, #111) !important;
}
.dark #app :is(.s-orders-filters, .s-orders-copy-to-clipboard-button, .s-orders-leave-review-btn) :is(.s-button-text, span, i) {
    color: inherit !important;
}

/* Mobile product gallery: square frame for fixed-height, contained photos. */
@media (max-width: 640px) {
    .aali-product-page .pp-gallery.pp-images-static.pp-fit-contain .swiper-slide.magnify-wrapper:has(img.pp-gallery__img):not(:has(video, iframe, .plyr)) {
        aspect-ratio: 1 / 1;
    }
}

/* Dark cart: the submit ID and button class share one element. */
.dark #app.cart .aali-cart-summary-card #s-cart-summary-card-submit.s-button-element {
    background: var(--dm-text-main, #fff) !important;
    color: var(--dm-bg-main, #111) !important;
    border-color: transparent !important;
}

.dark #app.cart.btns-gradient .aali-cart-summary-card #s-cart-summary-card-submit.s-button-element {
    background: linear-gradient(45deg, var(--gradient-second), var(--gradient-first)) !important;
    color: var(--gradient-text-color, var(--dm-bg-main, #111)) !important;
}

.dark #app.cart .aali-cart-summary-card #s-cart-summary-card-submit.s-button-element .s-button-text {
    color: inherit !important;
}

/* Dark cart: conditional offer banner */
.dark #app.cart salla-conditional-offer.s-conditional-offer-root {
    background: var(--dm-bg-sec, #222) !important;
    border-color: color-mix(in srgb, var(--dm-text-sec, #eee) 25%, transparent) !important;
}

.dark #app.cart .s-conditional-offer-banner .s-conditional-offer-name {
    color: var(--dm-text-main, #fff) !important;
}

.dark #app.cart .s-conditional-offer-banner :is(.s-conditional-offer-message, .s-conditional-offer-message .sicon-sar, .s-conditional-offer-info-trigger, .s-conditional-offer-info-icon) {
    color: var(--dm-text-sec, #eee) !important;
}

.dark #app.cart .s-conditional-offer-banner .s-conditional-offer-badge-unmet {
    background-color: var(--dm-text-sec, #eee) !important;
    color: var(--dm-bg-main, #111) !important;
}

/* Dark cart: related products card. Salla's <salla-basket-gap> ships its own white
   background (.s-basket-gap-entry) and the theme has no dark rule for it. */
.dark #app.cart .s-basket-gap-entry {
    background-color: var(--dm-bg-sec, #222) !important;
    color: var(--dm-text-main, #fff) !important;
}
.dark #app.cart .s-basket-gap-entry :is(.s-basket-gap-title, .s-basket-gap-card-name, .s-basket-gap-card-name a) {
    color: var(--dm-text-main, #fff) !important;
}
.dark #app.cart .s-basket-gap-entry :is(.s-basket-gap-card-price, .s-basket-gap-card-price i, .s-basket-gap-card-weight, .s-basket-gap-card-sale-price del) {
    color: var(--dm-text-sec, #ededed) !important;
}
.dark #app.cart .s-basket-gap-entry :is(.s-basket-gap-card, .s-basket-gap-card-image) {
    border-color: color-mix(in srgb, var(--dm-text-main, #fff) 22%, transparent) !important;
}
.dark #app.cart .s-basket-gap-entry .s-basket-gap-card-offer {
    background-color: #103b2b !important;
}
.dark #app.cart .s-basket-gap-entry .s-basket-gap-card-offer,
.dark #app.cart .s-basket-gap-entry .s-basket-gap-card-offer :is(span, i) {
    color: #a7f3d0 !important;
}
.dark #app.cart .s-basket-gap-entry .s-basket-gap-card-btn salla-button .s-button-btn {
    background-color: transparent !important;
    border-color: currentColor !important;
    color: var(--dm-text-main, #fff) !important;
}
.dark #app.cart .s-basket-gap-entry .s-basket-gap-card-btn salla-button .s-button-btn:hover {
    background-color: var(--dm-text-main, #fff) !important;
    color: var(--dm-bg-main, #111) !important;
}
.dark #app.cart .s-basket-gap-entry .s-basket-gap-card-btn .s-button-text {
    color: inherit !important;
}

/* Empty cart in dark mode */
.dark body.cart .no-content-placeholder > .icon,
.dark body.cart .no-content-placeholder > .icon::before {
    color: var(--dm-text-main, #fff) !important;
}

.dark body.cart .no-content-placeholder > p {
    color: var(--dm-text-sec, #ededed) !important;
}

.dark body.cart .no-content-placeholder > a.btn--outline-primary {
    color: var(--dm-text-sec, #ededed) !important;
    border-color: currentColor !important;
    background-color: transparent !important;
}

.dark body.cart .no-content-placeholder > a.btn--outline-primary:is(:hover, :focus-visible) {
    background-color: var(--dm-text-sec, #ededed) !important;
    color: var(--dm-bg-main, #111) !important;
    border-color: var(--dm-text-sec, #ededed) !important;
}

/* Center each store feature's title and description */
.s-block--features__item > :is(h4, p) {
    text-align: center;
}

.rating-header.gradient-bg h2,
.rating-header.gradient-bg p {
    color: var(--color-primary-reverse, #fff) !important;
}

/* Dark mode: loyalty, rewards and points history */
.dark :is(
    .s-loyalty-program-container,
    .s-loyalty-program-points-section,
    .s-loyalty-program-rewards-container,
    .s-loyalty-points-history-table-head
) {
    background-color: var(--dm-bg-main) !important;
}

.dark :is(
    .s-loyalty-program-profile-container,
    .s-loyalty-program-point-wrapper,
    .s-loyalty-program-reward-container,
    .s-modal-body:has(.s-loyalty-program-reward-modal),
    .s-loyalty-points-history-table-tbody-tr
) {
    background-color: var(--dm-bg-sec) !important;
    color: var(--dm-text-main) !important;
}

.dark :is(
    .s-loyalty-program-profile-container,
    .s-loyalty-program-section,
    .s-loyalty-program-points-section,
    .s-loyalty-program-rewards-container,
    .s-loyalty-program-reward-modal,
    salla-loyalty-points-history
) :is(
    h1, h2, h3, h4, p, th, td,
    .s-loyalty-program-profile-points-value,
    .s-loyalty-program-title,
    .s-loyalty-program-rewards-name,
    .s-loyalty-program-points-more-button,
    .s-loyalty-program-points-modal-info,
    .s-loyalty-points-history-balance-value
) {
    color: var(--dm-text-main) !important;
}

.dark :is(
    .s-loyalty-program-description,
    .s-loyalty-program-terms-and-conditions-content,
    .s-loyalty-program-reward-info-message-content,
    .s-loyalty-program-reward-details-categories-item-content,
    .s-loyalty-points-history-balance-label
) {
    color: var(--dm-text-sec) !important;
}

.dark :is(
    .s-loyalty-program-points-action-incomplete,
    .s-loyalty-program-rewards-action-on,
    .s-loyalty-program-profile-container button,
    .s-loyalty-points-history-load-more button
) {
    background: var(--dm-text-main) !important;
    color: var(--dm-bg-main) !important;
    border-color: var(--dm-text-main) !important;
}

.dark .s-loyalty-program-profile-container button .s-button-text {
    color: inherit !important;
}

/* Dark mode: thank you page */
.dark .s-thank-you-page-wrapper {
    color: var(--dm-text-main) !important;
}

.dark .s-thank-you-header-title,
.dark .s-thank-you-header-reference,
.dark .s-thank-you-header-reference span,
.dark .thank-you-content .article p {
    color: var(--dm-text-main) !important;
}

.dark .s-thank-you-header-subtitle,
.dark .s-thank-you-header-date,
.dark .s-thank-you-header-date time {
    color: var(--dm-text-sec) !important;
}

.dark .s-order-items-card,
.dark .s-order-payment-wrapper {
    background: var(--dm-bg-sec) !important;
    color: var(--dm-text-main) !important;
    border-color: #ffffff20 !important;
}

.dark .s-order-items-header,
.dark .s-order-items-title,
.dark .s-order-items-name,
.dark .s-order-items-price,
.dark .s-order-items-toggle,
.dark .s-order-shipments-name {
    color: var(--dm-text-main) !important;
}

.dark .s-order-items-qty {
    background: var(--dm-bg-main) !important;
    color: var(--dm-text-main) !important;
    border-color: #ffffff20 !important;
}

.dark .s-order-items-footer,
.dark .s-order-items-item,
.dark .s-order-items-list,
.dark .s-order-payment-row,
.dark .s-order-payment-total,
.dark .s-thank-you-header-divider {
    border-color: #ffffff20 !important;
}

.dark .s-order-payment-row dt,
.dark .s-order-payment-row dd,
.dark .s-contacts-introduction {
    color: var(--dm-text-sec) !important;
}

.dark .s-order-payment-total dt,
.dark .s-order-payment-total dd {
    color: var(--dm-text-main) !important;
}

.dark .s-order-payment-invoice,
.dark .s-order-shipments-track-primary {
    background: var(--dm-text-main) !important;
    color: var(--dm-bg-main) !important;
    border-color: var(--dm-text-main) !important;
}

.dark .s-order-shipments-track-primary span {
    color: inherit !important;
}

.dark .thank-you-content .s-contacts-icon {
    background: var(--dm-bg-sec) !important;
    color: var(--dm-text-main) !important;
    border-color: #ffffff20 !important;
}

/* Dark mode: testimonials and review text */
.dark body.testimonials main .bg-white:has(.s-comments-testimonials) {
    background: var(--dm-bg-sec) !important;
    color: var(--dm-text-main) !important;
}

.dark body.testimonials main h1,
.dark body.testimonials main label,
.dark .s-comments .s-comments-item-user-info-name,
.dark .s-comments .s-comments-item-user-info-name-with-margin,
.dark .s-comments .s-comments-item-content,
.dark .s-comments .s-comments-count-label {
    color: var(--dm-text-main) !important;
}

.dark .s-comments .s-comments-item-timestamp,
.dark .s-comments .s-comments-item-has-order-check-text {
    color: var(--dm-text-sec) !important;
}

.dark body.testimonials main select,
.dark body.testimonials main select option {
    background-color: var(--dm-bg-main) !important;
    color: var(--dm-text-main) !important;
    border-color: var(--dm-text-sec) !important;
}

/* AI review summary */
.dark .s-reviews-summary-ai-summary,
.dark .s-reviews-summary-ai-summary-body,
.dark .s-reviews-summary-ai-summary-badge {
    background: var(--dm-bg-main) !important;
    color: var(--dm-text-main) !important;
}

.dark .s-reviews-summary-ai-summary-title,
.dark .s-reviews-summary-ai-summary-text {
    color: var(--dm-text-main) !important;
}

.dark .s-reviews-summary-ai-summary-note {
    color: var(--dm-text-sec) !important;
}

/* Login modal */
.dark salla-login-modal .s-modal-body,
.dark salla-login-modal .s-modal-wrapper {
    background: var(--dm-bg-sec) !important;
    color: var(--dm-text-main) !important;
}

.dark salla-login-modal h2,
.dark salla-login-modal h3,
.dark salla-login-modal label,
.dark salla-login-modal p {
    color: var(--dm-text-main) !important;
}

.s-reviews-summary-header .s-rating-stars-selected,
.s-reviews-summary-header .s-rating-stars-selected svg,
.s-reviews-summary-header .s-rating-stars-selected svg path {
	fill: #fbbf24 !important;
	color: #fbbf24 !important;
}
`;
  if (!style.isConnected) document.head.appendChild(style);
})();

/* React cart: cap the spinner, never unlock or resubmit a pending checkout. */
(() => {
    const selector = 'button#s-cart-summary-card-submit.aali-cart-summary-submit';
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

/* Aali React builds before native --dm-bg-image support. */
(() => {
  const applyDarkBackground = () => {
    const raw = window.salla?.config?.get?.('theme.settings.dm_bg_image');
    const src = typeof raw === 'string' ? raw : raw?.url || raw?.src || raw?.image || raw?.value;
    if (typeof src !== 'string' || !src.trim()) return;
    let url;
    try { url = new URL(src.trim(), location.origin); } catch { return; }
    if (url.protocol !== 'https:' || !/^(https:\/\/|\/)/i.test(src.trim())) return;

    const style = document.createElement('style');
    style.textContent = `
      html.dark:not([style*="--dm-bg-image:"]) body.app-body > #app.app-inner {
        background-size: 100% auto !important;
        background-position: center top !important;
        background-repeat: repeat-y !important;
        background-attachment: scroll !important;
      }
    `;
    document.head.appendChild(style);
    style.sheet?.cssRules[0]?.style.setProperty('background-image', 'url("' + url.href + '")', 'important');
  };
  if (window.salla?.onReady) window.salla.onReady(applyDarkBackground);
  else document.addEventListener('salla::ready', applyDarkBackground, { once: true });
})();

/* Aali React: product groups (type "group_products") lose their choices.
   The theme shows them only when has_bundle_products is set, and the product API
   doesn't send that field. Mount Salla's own bundle picker until the theme checks
   bundle.sections instead; once the theme renders the picker, this does nothing. */
(() => {
  const tag = 'salla-multiple-bundle-product';
  const style = document.createElement('style');
  style.textContent = `
.dark #app .aali-product-page salla-multiple-bundle-product .s-accordion-wrapper {
    background: var(--dm-bg-sec, #222) !important;
}
.dark #app .aali-product-page salla-multiple-bundle-product .s-multiple-bundle-product-card {
    border-color: #ffffff30 !important;
}
.dark #app .aali-product-page salla-multiple-bundle-product :is(h2, h2 a, .s-multiple-bundle-product-price) {
    color: var(--dm-text-main, #fff) !important;
}
.dark #app .aali-product-page salla-multiple-bundle-product .s-accordion-head-wrapper-toggle:not(.active) :is(.s-accordion-head-wrapper-toggle-icon, .s-accordion-head-wrapper-toggle-icon *) {
    color: var(--dm-text-main, #fff) !important;
    fill: currentColor !important;
}
.dark #app .aali-product-page salla-multiple-bundle-product :is([slot="note"], [slot="progress"], .s-multiple-bundle-product-price-discount) {
    color: var(--dm-text-sec, #ededed) !important;
}
`;
  document.head.appendChild(style);

  const requests = new Map();
  const load = id => {
    if (!requests.has(id)) {
      const fetchBundle = () => window.salla.product.getDetails(id, ['bundle']).then(res => res?.data);
      requests.set(id, fetchBundle()
        .catch(() => new Promise(done => setTimeout(done, 2000)).then(fetchBundle))
        .catch(() => null));
    }
    return requests.get(id);
  };
  const started = new WeakMap();
  // Adding nodes before React hydrates the form would make it rebuild the page.
  const isHydrated = form => Object.keys(form).some(key => key.startsWith('__react'));

  const sync = form => {
    const id = form.querySelector(':scope > input[name="id"]')?.value;
    const isGroup = !!form.querySelector('salla-add-product-button[product-type="group_products"]');
    const native = form.querySelector(tag + ':not([data-aali-bundle])');
    const ours = form.querySelector(tag + '[data-aali-bundle]');
    if (ours && (native || !isGroup || ours.dataset.aaliBundle !== id)) ours.remove();
    if (!id || !isGroup || native || ours?.isConnected) return;

    if (!started.has(form)) started.set(form, Date.now());
    if (!isHydrated(form) && Date.now() - started.get(form) < 5000) {
      setTimeout(schedule, 200);
      return;
    }
    load(id).then(product => {
      if (!product?.bundle?.sections?.length || !form.isConnected) return;
      if (form.querySelector(tag) || form.querySelector(':scope > input[name="id"]')?.value !== id) return;
      const picker = document.createElement(tag);
      picker.dataset.aaliBundle = id;
      picker.setAttribute('bundle-sections', JSON.stringify({ bundle: product.bundle }));
      form.insertBefore(picker, form.querySelector(':scope > .pp-purchase'));
    });
  };

  let frame = 0;
  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      document.querySelectorAll('form.aali-product-form').forEach(sync);
    });
  }
  const start = () => {
    new MutationObserver(schedule).observe(document.documentElement, {
      childList: true, subtree: true, attributes: true, attributeFilter: ['product-type']
    });
    schedule();
  };
  if (window.salla?.onReady) window.salla.onReady(start);
  else document.addEventListener('salla::ready', start, { once: true });
})();

/* Aali React: clear homepage header merge after client-side navigation. */
(() => {
    const app = document.getElementById('app');
    const body = document.body;
    if (!app || !body || app === body) return;

    const clearStaleMerge = () => {
        if (body.classList.contains('index')) return;
        for (const root of [body, app]) {
            if (root.classList.contains('header-merged')) {
                root.classList.remove('header-merged');
            }
        }
    };

    const observer = new MutationObserver(clearStaleMerge);
    for (const root of [body, app]) {
        observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    }
    clearStaleMerge();
})();
