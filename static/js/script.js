
function showToast(msg, icon = 'OK') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${icon}</span>${msg}`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
}

const LANGUAGE_STORAGE_KEY = 'artly_language';
const SUPPORTED_LANGUAGES = {
    en: 'English',
    ta: 'தமிழ்',
    te: 'తెలుగు',
    hi: 'हिन्दी'
};

const UI_TRANSLATIONS = {
    ta: {
        'Home': 'முகப்பு',
        'Buy': 'வாங்கு',
        'Rent': 'வாடகை',
        'Sell': 'விற்பனை',
        'Cart': 'கார்ட்',
        'Dashboard': 'டாஷ்போர்ட்',
        'Logout': 'வெளியேறு',
        'Login': 'உள்நுழை',
        'Sign Up': 'பதிவு செய்யவும்',
        'Toggle dark mode': 'இருண்ட பயன்முறையை மாற்று',
        'Language': 'மொழி',
        'Explore Gallery': 'கேலரியை ஆராய்க',
        'Start Selling': 'விற்பனையை தொடங்கு',
        'What We Offer': 'நாங்கள் வழங்குவது',
        'Everything You Need': 'உங்களுக்கு தேவையான அனைத்தும்',
        'for Art': 'கலைக்காக',
        'Featured Works': 'சிறப்பு படைப்புகள்',
        'View All': 'அனைத்தையும் காண்க',
        'Buy Art': 'கலை வாங்கு',
        'Rent Art': 'கலை வாடகை',
        'Sell Art': 'கலை விற்பனை',
        'Browse Gallery': 'கேலரியை உலாவுக',
        'Explore Rentals': 'வாடகைகளை ஆராய்க',
        'Start Listing': 'பட்டியலிடத் தொடங்கு',
        'Marketplace': 'சந்தை',
        'Checkout': 'செக்அவுட்',
        'Sort': 'வரிசைப்படுத்து',
        'Price': 'விலை',
        'Style': 'பாணி',
        'Art Type': 'கலை வகை',
        'All': 'அனைத்தும்',
        'Abstract': 'சுருக்கக் கலை',
        'Landscape': 'இயற்கைக் காட்சி',
        'Portrait': 'உருவப்படம்',
        'Urban': 'நகர்ப்புறம்',
        'Minimalist': 'எளிய பாணி',
        'Digital': 'டிஜிட்டல்',
        'Acrylic': 'அக்ரிலிக்',
        'Oil Painting': 'எண்ணெய் ஓவியம்',
        'Watercolor': 'நீர்வர்ணம்',
        'Digital Art': 'டிஜிட்டல் கலை',
        'All Types': 'அனைத்து வகைகள்',
        'Featured': 'சிறப்பானவை',
        'Price: Low to High': 'விலை: குறைவில் இருந்து அதிகம்',
        'Price: High to Low': 'விலை: அதிகத்தில் இருந்து குறைவு',
        'Name A-Z': 'பெயர் A-Z',
        'Min INR': 'குறைந்த INR',
        'Max INR': 'அதிகபட்ச INR',
        'Min': 'குறைந்தது',
        'Max': 'அதிகபட்சம்',
        'Your Cart': 'உங்கள் கார்ட்',
        'Order Summary': 'ஆர்டர் சுருக்கம்',
        'Subtotal': 'துணை மொத்தம்',
        'Shipping': 'அனுப்புதல்',
        'Free': 'இலவசம்',
        'Total': 'மொத்தம்',
        'Proceed to Checkout': 'செக்அவுட் தொடரவும்',
        'Manual Test Success': 'கைமுறை சோதனை வெற்றி',
        'Login to Checkout': 'செக்அவுட் செய்ய உள்நுழைக',
        'Continue Shopping': 'ஷாப்பிங் தொடரவும்',
        'Artworks for Sale': 'விற்பனைக்கான கலைப்பணிகள்',
        'Art for Rent': 'வாடகைக்கான கலைப்பணிகள்',
        'Monthly INR': 'மாதாந்திர INR',
        'FOR RENT': 'வாடகைக்கு',
        'View Details': 'விவரங்களை காண்க',
        'Buy Now': 'இப்போது வாங்கு',
        'Add to Cart': 'கார்டில் சேர்',
        'Rent Now': 'இப்போது வாடகைக்கு எடு',
        'Login to Buy': 'வாங்க உள்நுழைக',
        'Login to Rent': 'வாடகைக்கு உள்நுழைக',
        'AI Assistant': 'AI உதவியாளர்',
        'Ask something...': 'ஏதாவது கேளுங்கள்...',
        'Send': 'அனுப்பு',
        'No artworks found': 'கலைப்பணிகள் எதுவும் கிடைக்கவில்லை',
        'Try adjusting your filters or search term.': 'உங்கள் வடிப்பான்கள் அல்லது தேடல் சொல்லை மாற்றி முயற்சிக்கவும்.',
        'Already in your cart': 'ஏற்கனவே உங்கள் கார்டில் உள்ளது',
        'Unable to add this artwork right now.': 'இந்த கலைப்பணியை இப்போது சேர்க்க முடியவில்லை.',
        'Your cart is empty.': 'உங்கள் கார்ட் காலியாக உள்ளது.',
        'Add at least one artwork from the Buy page first.': 'முதலில் வாங்கும் பக்கத்தில் இருந்து குறைந்தது ஒரு கலைப்பணியை சேர்க்கவும்.',
        'Please select a star rating': 'தயவுசெய்து நட்சத்திர மதிப்பீட்டை தேர்வு செய்யவும்',
        'Please write a short review': 'தயவுசெய்து ஒரு குறுகிய விமர்சனம் எழுதவும்',
        'Review submitted!': 'விமர்சனம் சமர்ப்பிக்கப்பட்டது!'
    },
    te: {
        'Home': 'హోమ్',
        'Buy': 'కొను',
        'Rent': 'అద్దె',
        'Sell': 'అమ్ము',
        'Cart': 'కార్ట్',
        'Dashboard': 'డాష్‌బోర్డ్',
        'Logout': 'లాగ్ అవుట్',
        'Login': 'లాగిన్',
        'Sign Up': 'సైన్ అప్',
        'Toggle dark mode': 'డార్క్ మోడ్ మార్చు',
        'Language': 'భాష',
        'Explore Gallery': 'గ్యాలరీని అన్వేషించండి',
        'Start Selling': 'అమ్మకం ప్రారంభించండి',
        'What We Offer': 'మేము అందించేది',
        'Everything You Need': 'మీకు కావాల్సిన ప్రతిదీ',
        'for Art': 'కళ కోసం',
        'Featured Works': 'ప్రత్యేక కృతులు',
        'View All': 'అన్నీ చూడండి',
        'Buy Art': 'కళ కొనండి',
        'Rent Art': 'కళ అద్దెకు తీసుకోండి',
        'Sell Art': 'కళ అమ్మండి',
        'Browse Gallery': 'గ్యాలరీ చూడండి',
        'Explore Rentals': 'అద్దెలను అన్వేషించండి',
        'Start Listing': 'లిస్టింగ్ ప్రారంభించండి',
        'Marketplace': 'మార్కెట్‌ప్లేస్',
        'Checkout': 'చెకౌట్',
        'Sort': 'క్రమబద్ధీకరించు',
        'Price': 'ధర',
        'Style': 'శైలి',
        'Art Type': 'కళ రకం',
        'All': 'అన్నీ',
        'Abstract': 'అబ్స్ట్రాక్ట్',
        'Landscape': 'ల్యాండ్‌స్కేప్',
        'Portrait': 'పోర్ట్రెయిట్',
        'Urban': 'అర్బన్',
        'Minimalist': 'మినిమలిస్ట్',
        'Digital': 'డిజిటల్',
        'Acrylic': 'అక్రిలిక్',
        'Oil Painting': 'ఆయిల్ పెయింటింగ్',
        'Watercolor': 'వాటర్‌కలర్',
        'Digital Art': 'డిజిటల్ ఆర్ట్',
        'All Types': 'అన్ని రకాలు',
        'Featured': 'ప్రత్యేకమైనవి',
        'Price: Low to High': 'ధర: తక్కువ నుండి ఎక్కువ',
        'Price: High to Low': 'ధర: ఎక్కువ నుండి తక్కువ',
        'Name A-Z': 'పేరు A-Z',
        'Min INR': 'కనిష్ట INR',
        'Max INR': 'గరిష్ట INR',
        'Min': 'కనిష్టం',
        'Max': 'గరిష్టం',
        'Your Cart': 'మీ కార్ట్',
        'Order Summary': 'ఆర్డర్ సారాంశం',
        'Subtotal': 'ఉపమొత్తం',
        'Shipping': 'షిప్పింగ్',
        'Free': 'ఉచితం',
        'Total': 'మొత్తం',
        'Proceed to Checkout': 'చెకౌట్‌కు కొనసాగండి',
        'Manual Test Success': 'మాన్యువల్ టెస్ట్ విజయం',
        'Login to Checkout': 'చెకౌట్ కోసం లాగిన్ అవ్వండి',
        'Continue Shopping': 'షాపింగ్ కొనసాగించండి',
        'Artworks for Sale': 'అమ్మకానికి కళాఖండాలు',
        'Art for Rent': 'అద్దెకు కళాఖండాలు',
        'Monthly INR': 'నెలసరి INR',
        'FOR RENT': 'అద్దెకు',
        'View Details': 'వివరాలు చూడండి',
        'Buy Now': 'ఇప్పుడే కొనండి',
        'Add to Cart': 'కార్ట్‌లో చేర్చు',
        'Rent Now': 'ఇప్పుడే అద్దెకు తీసుకోండి',
        'Login to Buy': 'కొనడానికి లాగిన్ అవ్వండి',
        'Login to Rent': 'అద్దెకు లాగిన్ అవ్వండి',
        'AI Assistant': 'AI సహాయకుడు',
        'Ask something...': 'ఏదైనా అడగండి...',
        'Send': 'పంపు',
        'No artworks found': 'ఏ కళాఖండాలు కనబడలేదు',
        'Try adjusting your filters or search term.': 'మీ ఫిల్టర్లు లేదా శోధన పదాన్ని మార్చి ప్రయత్నించండి.',
        'Already in your cart': 'ఇది ఇప్పటికే మీ కార్ట్‌లో ఉంది',
        'Unable to add this artwork right now.': 'ఈ కళాఖండాన్ని ప్రస్తుతం చేర్చలేము.',
        'Your cart is empty.': 'మీ కార్ట్ ఖాళీగా ఉంది.',
        'Add at least one artwork from the Buy page first.': 'ముందుగా కొనుగోలు పేజీ నుంచి కనీసం ఒక కళాఖండం చేర్చండి.',
        'Please select a star rating': 'దయచేసి స్టార్ రేటింగ్ ఎంచుకోండి',
        'Please write a short review': 'దయచేసి చిన్న సమీక్ష రాయండి',
        'Review submitted!': 'సమీక్ష సమర్పించబడింది!'
    },
    hi: {
        'Home': 'होम',
        'Buy': 'खरीदें',
        'Rent': 'किराया',
        'Sell': 'बेचें',
        'Cart': 'कार्ट',
        'Dashboard': 'डैशबोर्ड',
        'Logout': 'लॉगआउट',
        'Login': 'लॉगिन',
        'Sign Up': 'साइन अप',
        'Toggle dark mode': 'डार्क मोड बदलें',
        'Language': 'भाषा',
        'Explore Gallery': 'गैलरी देखें',
        'Start Selling': 'बेचना शुरू करें',
        'What We Offer': 'हम क्या देते हैं',
        'Everything You Need': 'आपको जो चाहिए सब',
        'for Art': 'कला के लिए',
        'Featured Works': 'फीचर्ड कृतियां',
        'View All': 'सब देखें',
        'Buy Art': 'कला खरीदें',
        'Rent Art': 'कला किराये पर लें',
        'Sell Art': 'कला बेचें',
        'Browse Gallery': 'गैलरी ब्राउज़ करें',
        'Explore Rentals': 'रेंटल देखें',
        'Start Listing': 'लिस्टिंग शुरू करें',
        'Marketplace': 'मार्केटप्लेस',
        'Checkout': 'चेकआउट',
        'Sort': 'क्रमबद्ध करें',
        'Price': 'कीमत',
        'Style': 'शैली',
        'Art Type': 'कला प्रकार',
        'All': 'सभी',
        'Abstract': 'अमूर्त',
        'Landscape': 'लैंडस्केप',
        'Portrait': 'पोर्ट्रेट',
        'Urban': 'अर्बन',
        'Minimalist': 'मिनिमलिस्ट',
        'Digital': 'डिजिटल',
        'Acrylic': 'ऐक्रेलिक',
        'Oil Painting': 'ऑयल पेंटिंग',
        'Watercolor': 'वॉटरकलर',
        'Digital Art': 'डिजिटल आर्ट',
        'All Types': 'सभी प्रकार',
        'Featured': 'फीचर्ड',
        'Price: Low to High': 'कीमत: कम से ज्यादा',
        'Price: High to Low': 'कीमत: ज्यादा से कम',
        'Name A-Z': 'नाम A-Z',
        'Min INR': 'न्यूनतम INR',
        'Max INR': 'अधिकतम INR',
        'Min': 'न्यूनतम',
        'Max': 'अधिकतम',
        'Your Cart': 'आपका कार्ट',
        'Order Summary': 'ऑर्डर सारांश',
        'Subtotal': 'उप-योग',
        'Shipping': 'शिपिंग',
        'Free': 'मुफ्त',
        'Total': 'कुल',
        'Proceed to Checkout': 'चेकआउट जारी रखें',
        'Manual Test Success': 'मैनुअल टेस्ट सफल',
        'Login to Checkout': 'चेकआउट के लिए लॉगिन करें',
        'Continue Shopping': 'खरीदारी जारी रखें',
        'Artworks for Sale': 'बिक्री के लिए कलाकृतियां',
        'Art for Rent': 'किराये के लिए कलाकृतियां',
        'Monthly INR': 'मासिक INR',
        'FOR RENT': 'किराये पर',
        'View Details': 'विवरण देखें',
        'Buy Now': 'अभी खरीदें',
        'Add to Cart': 'कार्ट में जोड़ें',
        'Rent Now': 'अभी किराये पर लें',
        'Login to Buy': 'खरीदने के लिए लॉगिन करें',
        'Login to Rent': 'किराये के लिए लॉगिन करें',
        'AI Assistant': 'AI सहायक',
        'Ask something...': 'कुछ पूछें...',
        'Send': 'भेजें',
        'No artworks found': 'कोई कलाकृति नहीं मिली',
        'Try adjusting your filters or search term.': 'अपने फ़िल्टर या खोज शब्द बदलकर देखें।',
        'Already in your cart': 'यह पहले से आपके कार्ट में है',
        'Unable to add this artwork right now.': 'अभी इस कलाकृति को कार्ट में नहीं जोड़ सकते।',
        'Your cart is empty.': 'आपका कार्ट खाली है।',
        'Add at least one artwork from the Buy page first.': 'पहले Buy पेज से कम से कम एक कलाकृति जोड़ें।',
        'Please select a star rating': 'कृपया स्टार रेटिंग चुनें',
        'Please write a short review': 'कृपया एक छोटी समीक्षा लिखें',
        'Review submitted!': 'समीक्षा सबमिट हो गई!'
    }
};

const i18nState = {
    currentLanguage: 'en',
    trackedTextNodes: new WeakSet(),
    textEntries: [],
    attributeEntries: []
};

const COUNTRY_TO_CURRENCY = {
    IN: 'INR',
    US: 'USD',
    GB: 'GBP',
    AE: 'AED',
    SA: 'SAR',
    QA: 'QAR',
    SG: 'SGD',
    CA: 'CAD',
    AU: 'AUD',
    JP: 'JPY',
    CN: 'CNY',
    DE: 'EUR',
    FR: 'EUR',
    IT: 'EUR',
    ES: 'EUR',
    NL: 'EUR'
};

const INR_TO_CURRENCY_RATE = {
    INR: 1,
    USD: 0.012,
    EUR: 0.011,
    GBP: 0.0094,
    AED: 0.044,
    SAR: 0.045,
    QAR: 0.044,
    SGD: 0.016,
    CAD: 0.016,
    AUD: 0.018,
    JPY: 1.81,
    CNY: 0.087
};

const currencyState = {
    activeCurrency: 'INR',
    locale: navigator.language || 'en-IN'
};

function normalizeI18nText(text) {
    return String(text || '').replace(/\s+/g, ' ').trim();
}

function parseAmountFromText(value) {
    const cleaned = String(value || '').replace(/,/g, '').match(/-?\d+(\.\d+)?/);
    return cleaned ? parseFloat(cleaned[0]) : 0;
}

function detectCountryCode() {
    try {
        const locale = new Intl.Locale(navigator.language || 'en-IN');
        if (locale.region) return locale.region.toUpperCase();
    } catch {
        // Ignore and use fallback.
    }

    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (timezone.includes('Kolkata')) return 'IN';
    return 'IN';
}

function formatCurrencyFromInr(amountInInr, options = {}) {
    const currency = currencyState.activeCurrency;
    const rate = INR_TO_CURRENCY_RATE[currency] || 1;
    const converted = Number(amountInInr || 0) * rate;
    const formatter = new Intl.NumberFormat(currencyState.locale, {
        style: 'currency',
        currency,
        minimumFractionDigits: options.minimumFractionDigits ?? (currency === 'INR' ? 0 : 2),
        maximumFractionDigits: options.maximumFractionDigits ?? (currency === 'INR' ? 0 : 2)
    });
    return formatter.format(converted);
}

function resolveInrAmountForElement(element) {
    const existing = element.dataset.priceBaseInr;
    if (existing) return parseFloat(existing) || 0;

    const parsed = parseAmountFromText(element.textContent);
    element.dataset.priceBaseInr = String(parsed);

    const text = element.textContent || '';
    const suffix = text.includes('/') ? text.slice(text.indexOf('/')).trim() : '';
    if (suffix) element.dataset.priceSuffix = suffix;

    return parsed;
}

function refreshCurrencyDisplay(root = document) {
    root.querySelectorAll('.art-card-price, .detail-price, .cart-item-price').forEach(element => {
        const baseInr = resolveInrAmountForElement(element);
        const suffix = element.dataset.priceSuffix ? ` ${element.dataset.priceSuffix}` : '';
        element.textContent = `${formatCurrencyFromInr(baseInr)}${suffix}`;
    });
}

function initCurrencyLocalization() {
    currencyState.activeCurrency = COUNTRY_TO_CURRENCY[detectCountryCode()] || 'INR';
    refreshCurrencyDisplay();
}

const TRANSLATABLE_TEXTS = new Set([
    ...Object.keys(UI_TRANSLATIONS.ta),
    ...Object.keys(UI_TRANSLATIONS.te),
    ...Object.keys(UI_TRANSLATIONS.hi)
]);

function tr(text, language = i18nState.currentLanguage) {
    const normalized = normalizeI18nText(text);
    if (language === 'en') return normalized;
    return UI_TRANSLATIONS[language]?.[normalized] || normalized;
}

function captureTranslatableNodes() {
    if (!document.body) return;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parent = node.parentElement;
            if (!parent || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(parent.tagName)) {
                return NodeFilter.FILTER_REJECT;
            }
            const normalized = normalizeI18nText(node.nodeValue);
            return TRANSLATABLE_TEXTS.has(normalized) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
    });

    let currentNode = walker.nextNode();
    while (currentNode) {
        if (!i18nState.trackedTextNodes.has(currentNode)) {
            i18nState.textEntries.push({
                node: currentNode,
                original: currentNode.nodeValue,
                normalized: normalizeI18nText(currentNode.nodeValue)
            });
            i18nState.trackedTextNodes.add(currentNode);
        }
        currentNode = walker.nextNode();
    }

    document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(element => {
        ['placeholder', 'title', 'aria-label'].forEach(attribute => {
            const value = element.getAttribute(attribute);
            const normalized = normalizeI18nText(value);
            if (!normalized || !TRANSLATABLE_TEXTS.has(normalized)) return;

            const tracker = `i18nTracked${attribute.replace(/-([a-z])/g, (_, c) => c.toUpperCase())}`;
            if (element.dataset[tracker] === 'true') return;

            i18nState.attributeEntries.push({
                element,
                attribute,
                original: value,
                normalized
            });
            element.dataset[tracker] = 'true';
        });
    });
}

function applyLanguage(language) {
    const selectedLanguage = SUPPORTED_LANGUAGES[language] ? language : 'en';
    i18nState.currentLanguage = selectedLanguage;
    document.documentElement.lang = selectedLanguage;

    i18nState.textEntries.forEach(entry => {
        if (!entry.node.isConnected) return;
        const leading = entry.original.match(/^\s*/)?.[0] || '';
        const trailing = entry.original.match(/\s*$/)?.[0] || '';
        const translated = selectedLanguage === 'en' ? entry.normalized : tr(entry.normalized, selectedLanguage);
        entry.node.nodeValue = `${leading}${translated}${trailing}`;
    });

    i18nState.attributeEntries.forEach(entry => {
        if (!entry.element.isConnected) return;
        const translated = selectedLanguage === 'en' ? entry.normalized : tr(entry.normalized, selectedLanguage);
        entry.element.setAttribute(entry.attribute, translated);
    });

    const selector = document.getElementById('languageSwitcher');
    if (selector && selector.value !== selectedLanguage) {
        selector.value = selectedLanguage;
    }

    localStorage.setItem(LANGUAGE_STORAGE_KEY, selectedLanguage);
}

function refreshLanguageTranslations() {
    captureTranslatableNodes();
    applyLanguage(i18nState.currentLanguage);
}

function initLanguageTranslator() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;

    if (!document.getElementById('languageSwitcher')) {
        const item = document.createElement('li');
        item.className = 'language-switcher-item';
        item.innerHTML = `
            <select id="languageSwitcher" class="filter-select language-switcher" aria-label="Language">
                <option value="en">${SUPPORTED_LANGUAGES.en}</option>
                <option value="ta">${SUPPORTED_LANGUAGES.ta}</option>
                <option value="te">${SUPPORTED_LANGUAGES.te}</option>
                <option value="hi">${SUPPORTED_LANGUAGES.hi}</option>
            </select>
        `;
        navLinks.appendChild(item);
    }

    const selector = document.getElementById('languageSwitcher');
    if (!selector) return;

    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    const initialLanguage = SUPPORTED_LANGUAGES[savedLanguage] ? savedLanguage : 'en';

    selector.value = initialLanguage;
    selector.addEventListener('change', event => {
        applyLanguage(event.target.value);
    });

    refreshLanguageTranslations();
    applyLanguage(initialLanguage);
}

function createPlaceholderImage(label) {
    const safeLabel = String(label || 'Artwork').replace(/[&<>"']/g, '');
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
            <defs>
                <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#ead9cb" />
                    <stop offset="100%" stop-color="#c88258" />
                </linearGradient>
            </defs>
            <rect width="800" height="600" fill="url(#bg)" />
            <circle cx="650" cy="130" r="74" fill="rgba(255,255,255,0.22)" />
            <circle cx="160" cy="470" r="120" fill="rgba(255,255,255,0.14)" />
            <text x="400" y="285" text-anchor="middle" font-family="Georgia, serif" font-size="48" fill="#fff8f1">Artly</text>
            <text x="400" y="340" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#fff8f1">${safeLabel}</text>
        </svg>
    `;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function applyImageFallbacks(root = document) {
    root.querySelectorAll('img').forEach(img => {
        const fallbackSrc = createPlaceholderImage(img.getAttribute('alt') || 'Artwork');
        const applyFallback = () => {
            if (img.dataset.fallbackApplied === 'true') return;
            img.dataset.fallbackApplied = 'true';
            img.src = fallbackSrc;
        };

        img.addEventListener('error', applyFallback);
        if (!img.getAttribute('src')) {
            applyFallback();
        }
    });
}

function getCart() {
    try {
        return JSON.parse(localStorage.getItem('artly_cart') || '[]');
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem('artly_cart', JSON.stringify(cart));
}

function normalizeCartItemId(itemOrId) {
    const rawId = typeof itemOrId === 'object' ? itemOrId?.id : itemOrId;
    return String(rawId || '');
}

function hasCartItem(itemId) {
    const normalizedId = normalizeCartItemId(itemId);
    return getCart().some(item => normalizeCartItemId(item.id) === normalizedId);
}

function addToCart(item) {
    const cart = getCart();
    const normalizedId = normalizeCartItemId(item.id);

    if (!cart.find(entry => normalizeCartItemId(entry.id) === normalizedId)) {
        cart.push(item);
        saveCart(cart);
        showToast(`"${item.title}" added to cart`, 'Cart');
    } else {
        showToast(tr('Already in your cart'), 'Info');
    }

    updateCartCount();
}

function removeFromCart(id) {
    const normalizedId = normalizeCartItemId(id);
    const cart = getCart().filter(item => normalizeCartItemId(item.id) !== normalizedId);
    saveCart(cart);
    updateCartCount();
}

function updateCartCount() {
    const count = getCart().length;
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = count > 0 ? count : '';
        el.style.display = count > 0 ? 'flex' : 'none';
    });
}

function getFavs() {
    try {
        return JSON.parse(localStorage.getItem('artly_favs') || '[]');
    } catch {
        return [];
    }
}

function saveFavs(favs) {
    localStorage.setItem('artly_favs', JSON.stringify(favs));
}

function toggleFav(btn) {
    const card = btn.closest('.art-card');
    const id = card?.dataset.id || Math.random().toString(36).slice(2);
    const title = card?.querySelector('.art-card-title')?.textContent || 'Artwork';
    const favs = getFavs();
    const idx = favs.indexOf(id);

    if (idx === -1) {
        favs.push(id);
        btn.classList.add('favorited');
        showToast(`Added "${title}" to favourites`, 'Love');
    } else {
        favs.splice(idx, 1);
        btn.classList.remove('favorited');
        showToast('Removed from favourites', 'Done');
    }

    saveFavs(favs);
}

function applyFavStates() {
    const favs = getFavs();
    document.querySelectorAll('.btn-fav').forEach(btn => {
        const card = btn.closest('[data-id]');
        if (card && favs.includes(card.dataset.id)) {
            btn.classList.add('favorited');
        }
    });
}

function getCartItemFromElement(element) {
    const card = element?.closest('.art-card') || element?.closest('[data-id]');
    if (!card) return null;

    const priceNode = card.querySelector('.art-card-price');
    const priceInr = priceNode ? resolveInrAmountForElement(priceNode) : 0;

    return {
        id: card.dataset.id || Math.random().toString(36).slice(2),
        title: card.querySelector('.art-card-title')?.textContent.trim() || 'Artwork',
        price: formatCurrencyFromInr(priceInr),
        price_inr: priceInr,
        price_suffix: priceNode?.dataset.priceSuffix || '',
        img: card.querySelector('.art-card-img')?.src || '',
        artist: card.querySelector('.art-card-artist')?.textContent.trim() || ''
    };
}

function bindCardButtons() {
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', event => {
            event.preventDefault();
            const item = getCartItemFromElement(btn);
            if (!item) {
                showToast(tr('Unable to add this artwork right now.'), '!');
                return;
            }
            addToCart(item);
        });
    });

    document.querySelectorAll('.btn-fav').forEach(btn => {
        btn.addEventListener('click', event => {
            event.preventDefault();
            toggleFav(btn);
        });
    });
}

function initFilters() {
    const searchInput = document.getElementById('gallery-search');
    const sortSelect = document.getElementById('gallery-sort');
    const typeSelect = document.getElementById('gallery-type');
    const minPriceInput = document.getElementById('price-min');
    const maxPriceInput = document.getElementById('price-max');
    const chips = document.querySelectorAll('.chip[data-filter]');
    const mediumChips = document.querySelectorAll('.chip[data-medium-filter]');
    const cards = document.querySelectorAll('.art-card[data-id]');
    const resultsCount = document.getElementById('results-count');

    if (!cards.length) return;

    let activeStyle = 'all';
    let activeMediumFilter = 'all';

    function extractPrice(priceText) {
        return parseFloat((priceText || '').replace(/[^0-9.]/g, '')) || 0;
    }

    function applyFilters() {
        const term = searchInput?.value.toLowerCase() || '';
        const type = typeSelect?.value || 'all';
        const sort = sortSelect?.value || 'default';
        const minPrice = parseFloat(minPriceInput?.value) || 0;
        const maxPrice = parseFloat(maxPriceInput?.value) || Infinity;

        const visible = [];

        cards.forEach(card => {
            const title = card.querySelector('.art-card-title')?.textContent.toLowerCase() || '';
            const artist = card.querySelector('.art-card-artist')?.textContent.toLowerCase() || '';
            const priceText = card.querySelector('.art-card-price')?.textContent || '';
            const price = extractPrice(priceText);
            const cardType = card.dataset.type || 'all';
            const cardStyle = card.dataset.style || '';
            const cardMedium = card.dataset.medium || 'all';

            const matchSearch = !term || title.includes(term) || artist.includes(term);
            const matchType = type === 'all' || cardType === type;
            const matchStyle = activeStyle === 'all' || cardStyle === activeStyle;
            const matchMin = price >= minPrice;
            const matchMax = price <= maxPrice;
            const matchMedium = activeMediumFilter === 'all' || cardMedium === activeMediumFilter;

            const show = matchSearch && matchType && matchStyle && matchMin && matchMax && matchMedium;
            card.style.display = show ? '' : 'none';
            if (show) visible.push({ card, price });
        });

        const parent = cards[0].parentElement;
        if (sort === 'price-asc') visible.sort((a, b) => a.price - b.price);
        if (sort === 'price-desc') visible.sort((a, b) => b.price - a.price);
        if (sort === 'name') {
            visible.sort((a, b) => {
                const titleA = a.card.querySelector('.art-card-title')?.textContent || '';
                const titleB = b.card.querySelector('.art-card-title')?.textContent || '';
                return titleA.localeCompare(titleB);
            });
        }
        if (sort !== 'default') visible.forEach(({ card }) => parent.appendChild(card));

        if (resultsCount) resultsCount.textContent = visible.length;

        let emptyState = parent.querySelector('.empty-filter-state');
        if (visible.length === 0) {
            if (!emptyState) {
                emptyState = document.createElement('div');
                emptyState.className = 'empty-filter-state empty-state';
                emptyState.innerHTML = `<div class="empty-state-icon">Search</div><h3>${tr('No artworks found')}</h3><p>${tr('Try adjusting your filters or search term.')}</p>`;
                parent.appendChild(emptyState);
            }
            emptyState.style.display = '';
        } else if (emptyState) {
            emptyState.style.display = 'none';
        }

        refreshLanguageTranslations();
    }

    searchInput?.addEventListener('input', applyFilters);
    sortSelect?.addEventListener('change', applyFilters);
    typeSelect?.addEventListener('change', applyFilters);
    minPriceInput?.addEventListener('input', applyFilters);
    maxPriceInput?.addEventListener('input', applyFilters);

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(entry => entry.classList.remove('active'));
            chip.classList.add('active');
            activeStyle = chip.dataset.filter;
            applyFilters();
        });
    });

    mediumChips.forEach(chip => {
        chip.addEventListener('click', () => {
            mediumChips.forEach(entry => entry.classList.remove('active'));
            chip.classList.add('active');
            activeMediumFilter = chip.dataset.mediumFilter;
            applyFilters();
        });
    });
}

function renderCartPage() {
    const cartList = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');
    if (!cartList) return;

    function render() {
        const cart = getCart();
        if (cart.length === 0) {
            cartList.innerHTML = `<div class="empty-state" style="padding:3rem 0"><div class="empty-state-icon">Cart</div><h3>${tr('Your cart is empty.')}</h3><p>Browse artworks and add them here.</p><a href="buy.html" class="btn btn-primary" style="margin-top:1.5rem">Explore Gallery</a></div>`;
            if (subtotalEl) subtotalEl.textContent = formatCurrencyFromInr(0);
            if (totalEl) totalEl.textContent = formatCurrencyFromInr(0);
            refreshLanguageTranslations();
            return;
        }

        let total = 0;
        cartList.innerHTML = cart.map(item => {
            const priceInr = Number(item.price_inr ?? parseAmountFromText(item.price)) || 0;
            const suffix = item.price_suffix ? ` ${item.price_suffix}` : '';
            total += priceInr;
            return `<div class="cart-item" data-id="${item.id}">
                <img src="${item.img || createPlaceholderImage(item.title)}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-artist">${item.artist}</div>
                    <div class="cart-item-price" data-price-base-inr="${priceInr}" ${suffix ? `data-price-suffix="${item.price_suffix}"` : ''}>${formatCurrencyFromInr(priceInr)}${suffix}</div>
                </div>
                <button class="btn btn-ghost btn-sm cart-remove" data-id="${item.id}" style="color:#ef4444">Remove</button>
            </div>`;
        }).join('');

        applyImageFallbacks(cartList);

        document.querySelectorAll('.cart-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                removeFromCart(btn.dataset.id);
                render();
            });
        });

        const formattedTotal = formatCurrencyFromInr(total);
        if (subtotalEl) subtotalEl.textContent = formattedTotal;
        if (totalEl) totalEl.textContent = formattedTotal;
        refreshCurrencyDisplay(cartList);
        refreshLanguageTranslations();
    }

    render();
}

function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => links.classList.toggle('active'));
    document.addEventListener('click', event => {
        if (!toggle.contains(event.target) && !links.contains(event.target)) {
            links.classList.remove('active');
        }
    });
}

function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const group = tab.closest('.tabs');
            group?.querySelectorAll('.tab-btn').forEach(entry => entry.classList.remove('active'));
            tab.classList.add('active');
            const target = tab.dataset.tab;
            document.querySelectorAll('[data-tab-panel]').forEach(panel => {
                panel.style.display = panel.dataset.tabPanel === target ? '' : 'none';
            });
        });
    });
}

function initSellForm() {
    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('image');
    if (!uploadZone || !fileInput) return;

    uploadZone.addEventListener('click', () => fileInput.click());
    uploadZone.addEventListener('dragover', event => {
        event.preventDefault();
        uploadZone.style.borderColor = 'var(--accent)';
    });
    uploadZone.addEventListener('dragleave', () => {
        uploadZone.style.borderColor = '';
    });
    uploadZone.addEventListener('drop', event => {
        event.preventDefault();
        uploadZone.style.borderColor = '';
        if (event.dataTransfer.files.length) {
            previewFile(event.dataTransfer.files[0]);
        }
    });
    fileInput.addEventListener('change', () => {
        if (fileInput.files.length) {
            previewFile(fileInput.files[0]);
        }
    });

    function previewFile(file) {
        const reader = new FileReader();
        reader.onload = loadEvent => {
            uploadZone.innerHTML = `<img src="${loadEvent.target.result}" style="max-height:200px;border-radius:4px;margin:0 auto;">`;
        };
        reader.readAsDataURL(file);
    }
}

function initReviewForm() {
    const starInput = document.getElementById('star-input');
    const submitBtn = document.getElementById('submit-review');
    const reviewText = document.getElementById('review-text');
    const reviewList = document.getElementById('review-list');
    if (!starInput) return;

    let selectedRating = 0;
    const stars = starInput.querySelectorAll('.s');

    function renderStars(upTo) {
        stars.forEach((star, index) => {
            star.classList.toggle('hovered', index < upTo && upTo !== selectedRating);
            star.classList.toggle('selected', index < selectedRating);
        });
    }

    stars.forEach((star, index) => {
        star.addEventListener('mouseenter', () => renderStars(index + 1));
        star.addEventListener('mouseleave', () => renderStars(0));
        star.addEventListener('click', () => {
            selectedRating = index + 1;
            renderStars(0);
            stars.forEach((entry, entryIndex) => entry.classList.toggle('selected', entryIndex < selectedRating));
        });
    });

    submitBtn?.addEventListener('click', () => {
        const text = reviewText?.value.trim();
        if (!selectedRating) {
            showToast(tr('Please select a star rating'), 'Star');
            return;
        }
        if (!text) {
            showToast(tr('Please write a short review'), 'Edit');
            return;
        }

        const starsHtml = Array.from({ length: 5 }, (_, index) => (
            `<span class="star ${index < selectedRating ? 'filled' : ''}">*</span>`
        )).join('');

        const item = document.createElement('div');
        item.className = 'review-item';
        item.style.animation = 'toastIn 0.3s forwards';
        item.innerHTML = `
            <div class="review-header">
                <span class="review-author">You</span>
                <span class="review-date">Just now</span>
            </div>
            <div class="review-stars stars">${starsHtml}</div>
            <p class="review-body">${text}</p>`;
        reviewList?.prepend(item);

        reviewText.value = '';
        selectedRating = 0;
        stars.forEach(star => star.classList.remove('selected', 'hovered'));
        showToast(tr('Review submitted!'), 'Star');
    });
}

function initRentBookingCart() {
    const btn = document.getElementById('booking-add-cart');
    if (!btn) return;

    btn.addEventListener('click', () => {
        addToCart({
            id: 'rent-booking-serene-valley',
            title: 'Serene Valley (Rental)',
            price: formatCurrencyFromInr(45),
            price_inr: 45,
            price_suffix: '/mo',
            img: 'https://picsum.photos/seed/rent1/800/600',
            artist: 'Oliver Smith'
        });
    });
}

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    return parts.length === 2 ? parts.pop().split(';').shift() : '';
}

async function startCheckoutRequest(url, body) {
    const headers = {
        'X-CSRFToken': getCookie('csrftoken')
    };
    const options = {
        method: 'POST',
        headers
    };

    if (body) {
        headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

    const payload = await response.json();
    if (!response.ok || !payload.order_id) {
        throw new Error(payload.error || 'Unable to start payment checkout.');
    }

    return payload;
}

async function completeDemoPayment(payload) {
    const response = await fetch('/payments/demo-success/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCookie('csrftoken')
        },
        body: JSON.stringify({
            internal_order_id: payload.internal_order_id,
            internal_order_ids: payload.internal_order_ids
        })
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || 'Unable to complete manual test payment.');
    }

    if (Array.isArray(payload.cart_item_ids) && payload.cart_item_ids.length) {
        const purchasedIds = new Set(payload.cart_item_ids.map(normalizeCartItemId));
        saveCart(getCart().filter(item => !purchasedIds.has(normalizeCartItemId(item.id))));
        updateCartCount();
    }

    if (data.redirect_url) {
        window.location.href = data.redirect_url;
    }
}

function offerDemoPaymentFallback(payload, onReset, reason) {
    onReset?.();
    alert(reason || 'Payment was not completed. Please try a different payment method.');
}

function openRazorpayCheckout(payload, onReset) {
    if (typeof Razorpay === 'undefined') {
        throw new Error('Razorpay checkout script failed to load.');
    }

    const razorpay = new Razorpay({
        key: payload.key,
        amount: payload.amount,
        currency: payload.currency,
        name: payload.name,
        description: payload.description,
        order_id: payload.order_id,
        prefill: payload.prefill,
        config: {
            display: {
                blocks: {
                    preferred: {
                        name: 'Pay using',
                        instruments: [
                            { method: 'paylater' },
                            { method: 'card' },
                            { method: 'netbanking' },
                            { method: 'upi' }
                        ]
                    }
                },
                sequence: ['block.preferred'],
                preferences: {
                    show_default_blocks: true
                }
            }
        },
        handler: async responseData => {
            try {
                const verifyResponse = await fetch('/payments/verify/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCookie('csrftoken')
                    },
                    body: JSON.stringify({
                        internal_order_id: payload.internal_order_id,
                        internal_order_ids: payload.internal_order_ids,
                        razorpay_order_id: responseData.razorpay_order_id,
                        razorpay_payment_id: responseData.razorpay_payment_id,
                        razorpay_signature: responseData.razorpay_signature
                    })
                });
                const verifyPayload = await verifyResponse.json();
                if (verifyResponse.ok && verifyPayload.redirect_url) {
                    if (Array.isArray(payload.cart_item_ids) && payload.cart_item_ids.length) {
                        const purchasedIds = new Set(payload.cart_item_ids.map(normalizeCartItemId));
                        saveCart(getCart().filter(item => !purchasedIds.has(normalizeCartItemId(item.id))));
                        updateCartCount();
                    }
                    window.location.href = verifyPayload.redirect_url;
                    return;
                }
                throw new Error(verifyPayload.error || 'Payment verification failed.');
            } catch (error) {
                offerDemoPaymentFallback(payload, onReset, error.message || 'Payment verification failed.');
            }
        },
        modal: {
            ondismiss: () => onReset?.()
        },
        theme: {
            color: '#111827'
        }
    });

    razorpay.on('payment.failed', response => {
        const reason = response?.error?.description || 'Payment failed in Razorpay test mode. Please try a supported test method.';
        offerDemoPaymentFallback(payload, onReset, reason);
    });

    razorpay.open();
}

function bindCheckoutButtons() {
    document.querySelectorAll('.js-checkout-btn').forEach(btn => {
        btn.addEventListener('click', async event => {
            event.preventDefault();

            const artworkId = btn.dataset.artworkId;
            if (!artworkId) {
                showToast('Artwork is missing checkout details.', '!');
                return;
            }

            const defaultText = btn.dataset.defaultLabel || btn.textContent.trim() || 'Buy';
            btn.dataset.defaultLabel = defaultText;
            btn.disabled = true;
            btn.textContent = 'Processing...';

            try {
                const payload = await startCheckoutRequest(`/payments/checkout/${artworkId}/`);
                btn.dataset.checkoutPayload = JSON.stringify(payload);
                openRazorpayCheckout(payload, () => {
                    btn.disabled = false;
                    btn.textContent = defaultText;
                });
            } catch (error) {
                btn.disabled = false;
                btn.textContent = defaultText;
                alert(error.message);
            }
        });
    });
}

function bindManualTestPaymentButtons() {
    document.querySelectorAll('.js-manual-test-payment-btn').forEach(btn => {
        btn.addEventListener('click', async event => {
            event.preventDefault();

            const checkoutButton = document.querySelector(`.js-checkout-btn[data-artwork-id="${btn.dataset.artworkId}"]`);
            let payload = null;

            try {
                if (checkoutButton?.dataset.checkoutPayload) {
                    payload = JSON.parse(checkoutButton.dataset.checkoutPayload);
                } else if (btn.dataset.artworkId) {
                    payload = await startCheckoutRequest(`/payments/checkout/${btn.dataset.artworkId}/`);
                    if (checkoutButton) {
                        checkoutButton.dataset.checkoutPayload = JSON.stringify(payload);
                    }
                }

                if (!payload) {
                    throw new Error('Unable to prepare a test payment for this artwork.');
                }

                await completeDemoPayment(payload);
            } catch (error) {
                alert(error.message || 'Unable to complete manual test payment.');
            }
        });
    });

    const cartManualButton = document.getElementById('cart-manual-test-payment-btn');
    if (!cartManualButton) return;

    cartManualButton.addEventListener('click', async () => {
        const cart = getCart();
        const artworkIds = cart
            .map(item => normalizeCartItemId(item.id))
            .filter(itemId => /^art-\d+$/.test(itemId))
            .map(itemId => parseInt(itemId.replace('art-', ''), 10));

        if (!artworkIds.length) {
            showToast(tr('Add at least one artwork from the Buy page first.'), 'Cart');
            return;
        }

        try {
            const payload = await startCheckoutRequest('/payments/cart-checkout/', { artwork_ids: artworkIds });
            await completeDemoPayment(payload);
        } catch (error) {
            alert(error.message || 'Unable to complete manual test payment.');
        }
    });
}

function initCartCheckout() {
    const btn = document.getElementById('cart-checkout-btn');
    if (!btn) return;

    btn.addEventListener('click', async () => {
        const cart = getCart();
        if (!cart.length) {
            showToast(tr('Your cart is empty.'), 'Cart');
            return;
        }

        const artworkIds = cart
            .map(item => normalizeCartItemId(item.id))
            .filter(itemId => /^art-\d+$/.test(itemId))
            .map(itemId => parseInt(itemId.replace('art-', ''), 10));

        if (!artworkIds.length) {
            showToast('Add an artwork from the Buy page to continue checkout.', '!');
            return;
        }

        const defaultText = btn.dataset.defaultLabel || btn.textContent.trim() || 'Proceed to Checkout';
        btn.dataset.defaultLabel = defaultText;
        btn.disabled = true;
        btn.textContent = 'Processing...';

        try {
            const payload = await startCheckoutRequest('/payments/cart-checkout/', { artwork_ids: artworkIds });
            openRazorpayCheckout(payload, () => {
                btn.disabled = false;
                btn.textContent = defaultText;
            });
        } catch (error) {
            btn.disabled = false;
            btn.textContent = defaultText;
            alert(error.message);
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initLanguageTranslator();
    initCurrencyLocalization();
    applyImageFallbacks();
    initMobileNav();
    bindCardButtons();
    bindCheckoutButtons();
    applyFavStates();
    updateCartCount();
    initFilters();
    renderCartPage();
    initTabs();
    initSellForm();
    initReviewForm();
    initRentBookingCart();
    initCartCheckout();
    bindManualTestPaymentButtons();
    refreshCurrencyDisplay();
});

async function sendMessage() {
    let input = document.getElementById("userInput").value;
    let chatBody = document.getElementById("chat-body");

    chatBody.innerHTML += `<p><b>You:</b> ${input}</p>`;

    const res = await fetch("/chat/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: input })
    });

    const data = await res.json();

    chatBody.innerHTML += `<p><b>Bot:</b> ${data.reply}</p>`;
    chatBody.scrollTop = chatBody.scrollHeight;

    document.getElementById("userInput").value = "";
}
document.addEventListener("DOMContentLoaded", function () {

    const userData = localStorage.getItem("artly_user");

    const loginMessage = document.getElementById("login-message");
    const sellContent = document.getElementById("sell-content");

    // Check if we are on sell page
    if (window.location.pathname.includes("sell")) {

        if (!userData) {
            // NOT LOGGED IN
            if (loginMessage) loginMessage.style.display = "block";
            if (sellContent) sellContent.style.display = "none";
        } else {
            // LOGGED IN
            if (loginMessage) loginMessage.style.display = "none";
            if (sellContent) sellContent.style.display = "block";
        }
    }

});


function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById("themeToggle");

    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        btn.innerHTML = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        btn.innerHTML = "🌙";
    }
}

/* Load saved theme */
window.onload = function () {
    const savedTheme = localStorage.getItem("theme");
    const btn = document.getElementById("themeToggle");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        if (btn) btn.innerHTML = "☀️";
    } else {
        if (btn) btn.innerHTML = "🌙";
    }
};
