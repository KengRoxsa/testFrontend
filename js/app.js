/**
 * app.js
 * UI Logic.
 */

document.addEventListener('DOMContentLoaded', () => {
    switchFaqTab('returns');
    console.log("App ready");

    // Spacebar to shrink logo
    window.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault(); // Prevent page scrolling
            const logo = document.querySelector('.sticky-property');
            if (logo) {
                logo.classList.toggle('shrink');
            }
        }
    });
});

const faqData = {
    orders: [
        { q: "HOW CAN I TRACK MY ORDER?", a: "Once shipped, you'll receive a tracking number via email." },
        { q: "CAN I CANCEL MY ORDER?", a: "Orders can be cancelled within 1 hour of placement." },
        { q: "DO YOU SHIP INTERNATIONALLY?", a: "Yes, we ship to over 50 countries worldwide." }
    ],
    shipping: [
        { q: "WHERE DO YOU SHIP FROM?", a: "We ship from our distribution center in Bangkok." },
        { q: "HOW LONG DOES SHIPPING TAKE?", a: "Domestic shipping takes 2-3 business days. International takes 7-14 days." },
        { q: "IS THERE A SHIPPING FEE?", a: "Free shipping for orders over 2,000 THB." }
    ],
    returns: [
        { q: "WHAT IS YOUR RETURN POLICY?", a: "Items can be returned within 14 days in original condition." },
        { q: "CAN I EXCHANGE FOR A DIFFERENT SIZE?", a: "Yes, standard size exchanges are supported based on stock." },
        { q: "ARE SALE ITEMS REFUNDABLE?", a: "Sale items are eligible for store credit only." }
    ],
    sizing: [
        { q: "DO YOU HAVE A SIZE GUIDE?", a: "Yes, check the sizing link on each product page." },
        { q: "ARE SIZES TRUE TO FIT?", a: "Most items are true to fit, but check specific product notes." },
        { q: "HOW DO I MEASURE MYSELF?", a: "Use a flexible tape measure and refer to our size chart." }
    ]
};

function toggleLanguage(newLang) {
    const currentElem = document.getElementById('language-current');
    const optionsElem = document.getElementById('language-options');
    const currentLang = currentElem.textContent.trim();
    currentElem.innerHTML = `${newLang} <svg class="icon-triangle" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"/></svg>`;
    optionsElem.innerHTML = `<li><a href="#" onclick="toggleLanguage('${currentLang}')">${currentLang}</a></li>`;
}

function toggleMobileMenu() {
    const hamburger = document.getElementById('hamburger-menu');
    const overlay = document.getElementById('mobile-menu-overlay');
    hamburger.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.classList.toggle('no-scroll', overlay.classList.contains('active'));
}

function toggleMobileEditorial() {
    const dropdown = document.querySelector('.mobile-dropdown');
    const subMenu = document.getElementById('mobile-editorial-menu');
    dropdown.classList.toggle('active');
    subMenu.classList.toggle('active');
}

function switchFaqTab(tabId) {
    document.querySelectorAll('.faq-tab').forEach(t => t.classList.toggle('active', t.getAttribute('onclick').includes(tabId)));
    const container = document.getElementById('faq-content');
    container.innerHTML = (faqData[tabId] || []).map((item, i) => `
        <div class="faq-item">
            <div class="faq-question" onclick="toggleFaqItem(this)">
                <h3>${item.q}</h3>
                <svg class="faq-icon ${i === 0 ? 'active' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m6 9 6 6 6-6"/>
                </svg>
            </div>
            <div class="faq-answer ${i === 0 ? 'show' : ''}" style="${i === 0 ? 'max-height: 200px;' : ''}"><p>${item.a}</p></div>
        </div>
    `).join('');
}

function toggleFaqItem(el) {
    const ans = el.nextElementSibling;
    const icon = el.querySelector('.faq-icon');

    // Check if it's currently showing
    if (ans.classList.contains('show')) {
        ans.classList.remove('show');
        icon.classList.remove('active');
        ans.style.maxHeight = null;
    } else {
        ans.classList.add('show');
        icon.classList.add('active');
        ans.style.maxHeight = ans.scrollHeight + "px";
    }
}
