document.addEventListener('DOMContentLoaded', () => {
    // 1. Parallax Effect
    const layers = document.querySelectorAll('.parallax-layer');
    const paymentBg = document.querySelector('.payment-bg-layer');

    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        if (cursorDot && cursorOutline) {
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
            
            cursorOutline.style.left = `${e.clientX}px`;
            cursorOutline.style.top = `${e.clientY}px`;
        }
        const xVal = (e.clientX - window.innerWidth / 2) / 30;
        const yVal = (e.clientY - window.innerHeight / 2) / 30;

        layers.forEach((layer, index) => {
            const speed = (index + 1) * 0.4;
            layer.dataset.mx = xVal * speed;
            layer.dataset.my = yVal * speed;
            updateLayerTransform(layer);
        });

        if (paymentBg) {
            paymentBg.dataset.mx = xVal * 0.8;
            paymentBg.dataset.my = yVal * 0.8;
            updateLayerTransform(paymentBg);
        }
    });

    // 2. Scroll Parallax
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        layers.forEach((layer, index) => {
            const speed = (index + 1) * 0.15;
            layer.dataset.sx = 0;
            layer.dataset.sy = scrolled * speed;
            updateLayerTransform(layer);
        });

        if (paymentBg) {
            const rect = document.getElementById('crypto-payment').getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                paymentBg.dataset.sx = 0;
                paymentBg.dataset.sy = scrolled * 0.8;
                updateLayerTransform(paymentBg);
            }
        }
    });

    function updateLayerTransform(layer) {
        const mx = parseFloat(layer.dataset.mx) || 0;
        const my = parseFloat(layer.dataset.my) || 0;
        const sx = parseFloat(layer.dataset.sx) || 0;
        const sy = parseFloat(layer.dataset.sy) || 0;

        layer.style.transform = `translate(${mx + sx}px, ${my + sy}px)`;
    }

    // 3. Cart System
    let cart = JSON.parse(localStorage.getItem('dmt_cart')) || [];

    function saveCart() {
        localStorage.setItem('dmt_cart', JSON.stringify(cart));
    }

    const langSwitcher = document.getElementById('lang-switcher');
    const currSwitcher = document.getElementById('curr-switcher');

    function setLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
        if (langSwitcher) langSwitcher.value = lang;
        document.documentElement.lang = lang;
        localStorage.setItem('dmt_lang', lang);
    }

    function changeCurrency(curr) {
        currentCurrency = curr;
        localStorage.setItem('dmt_currency', curr);
        updateAllPrices();
    }

    function formatPrice(amountCOP) {
        const rate = exchangeRates[currentCurrency] || 1;
        const converted = amountCOP * rate;
        const symbol = currencySymbols[currentCurrency] || '$';
        return `${symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: currentCurrency === 'COP' ? 0 : 2, maximumFractionDigits: currentCurrency === 'COP' ? 0 : 2 })} ${currentCurrency}`;
    }

    function updateAllPrices() {
        document.querySelectorAll('[data-base-price]').forEach(el => {
            const basePrice = parseFloat(el.getAttribute('data-base-price'));
            el.innerHTML = formatPrice(basePrice);
        });
        const selector = document.getElementById('curr-switcher');
        if (selector) selector.value = currentCurrency;
    }

    // 4. Data Structures
    const products = {
        1: { name: { es: 'DMT Cristales', en: 'DMT Crystals' }, price: { cop: 150000, usd: 45 } },
        2: { name: { es: 'DMT Xanga Hierbas 1GR', en: 'DMT Xanga Herbs 1GR' }, price: { cop: 150000, usd: 45 } },
        3: { name: { es: 'Destilado de DMT Vaporizador 1GR', en: 'DMT Vape Distillate 1GR' }, price: { cop: 200000, usd: 60 } }
    };

    const translations = {
        'en': {
            'nav-products': 'Products',
            'nav-payments': 'Payments',
            'nav-contact': 'Contact',
            'btn-order': 'Order Now',
            'hero-title-1': 'DMT SHOP',
            'hero-title-2': 'PREMIUM',
            'hero-subtitle': 'Experience the ultimate expansion of consciousness with our natural products, designed for a safe and transformative experience.',
            'hero-shipping': 'Worldwide Shipping',
            'hero-btn': 'View Product',
            'products-title': '<img src="assets/dmtlogo.jpg" class="title-logo" alt="logo"> DMT <span class="highlight">PRODUCTS</span> <img src="assets/dmtlogo.jpg" class="title-logo" alt="logo">',
            'products-subtitle': 'Premium DMT shop for deep cosmic exploration.',
            'prod-1-title': 'DMT Crystals',
            'prod-1-content': 'Content: 500mg',
            'prod-1-desc': 'Pure N,N-DMT crystals of the highest concentration. Perfect for visionary clarity and deep transcendence.',
            'prod-2-title': 'DMT Xanga Herbs',
            'prod-2-content': 'Content: 3GR',
            'prod-2-desc': 'A sacred blend of herbs and DMT for a smoother, more grounded transition into hyperspace.',
            'prod-3-title': 'DMT Vape Distillate',
            'prod-3-content': 'Content: 1 GR',
            'prod-3-desc': 'Premium liquid distillate for vaporizers. High-potency extract for precise and portable experiences.',
            'btn-buy': 'Buy Now',
            'cta-crypto-title': 'Payments',
            'btn-copy': 'Copy',
            'btn-telegram': 'Contact Us on Telegram',
            'btn-whatsapp': 'Contact Us on WhatsApp',
            'btn-checkout': 'Send Order to Telegram',
            'btn-checkout-wa': 'Send Order to WhatsApp'
        },
        'es': {
            'nav-products': 'Productos',
            'nav-payments': 'Pagos',
            'nav-contact': 'Contacto',
            'btn-order': 'Pedir Ahora',
            'hero-title-1': 'DMT SHOP',
            'hero-title-2': 'PREMIUM',
            'hero-subtitle': 'Experimenta la máxima expansión de la conciencia con nuestros productos naturales diseñado para una experiencia segura y transformadora.',
            'hero-shipping': 'Envíos a todo el mundo',
            'hero-btn': 'Ver Producto',
            'products-title': '<img src="assets/dmtlogo.jpg" class="title-logo" alt="logo"> DMT <span class="highlight">PRODUCTOS</span> <img src="assets/dmtlogo.jpg" class="title-logo" alt="logo">',
            'products-subtitle': 'SHOP de DMT para una profunda exploración cósmica',
            'prod-1-title': 'DMT Cristales',
            'prod-1-content': 'Contenido: 500mg',
            'prod-1-desc': 'Cristales puros de N,N-DMT de la más alta concentración. Perfecto para claridad visionaria y trascendencia profunda.',
            'prod-2-title': 'DMT Xanga Hierbas',
            'prod-2-content': 'Contenido: 3GR',
            'prod-2-desc': 'Una mezcla sagrada de hierbas y DMT para una transición más suave y aterrizada al hiperespacio.',
            'prod-3-title': 'Destilado de DMT Vaporizador',
            'prod-3-content': 'Contenido: 1 GR',
            'prod-3-desc': 'Destilado líquido premium para vaporizadores. Extracto de alta potencia para experiencias precisas y portátiles.',
            'btn-buy': 'Comprar Ahora',
            'cta-crypto-title': 'Pagos',
            'btn-copy': 'Copiar',
            'btn-telegram': 'Contáctanos por Telegram',
            'btn-whatsapp': 'Contáctanos por WhatsApp',
            'btn-checkout': 'Enviar Pedido a Telegram',
            'btn-checkout-wa': 'Enviar Pedido a WhatsApp'
        }
    };

    let currentCurrency = localStorage.getItem('dmt_currency') || 'COP';
    const exchangeRates = {
        'COP': 1,
        'USD': 0.00025,
        'EUR': 0.00023,
        'MXN': 0.0043,
        'GBP': 0.00020,
        'AED': 0.00009
    };

    const currencySymbols = {
        'COP': '$',
        'USD': '$',
        'EUR': '€',
        'MXN': '$',
        'GBP': '£',
        'AED': 'د.إ'
    };

    // 5. Multi-Language System Initialization
    const userLang = navigator.language || navigator.userLanguage;
    const browserLang = userLang.startsWith('es') ? 'es' : 'en';
    let initialLang = localStorage.getItem('dmt_lang') || browserLang;

    // Country mappings for auto-detection
    const countryMappings = {
        // Spanish speaking countries
        'CO': { lang: 'es', currency: 'COP' },
        'MX': { lang: 'es', currency: 'MXN' },
        'ES': { lang: 'es', currency: 'EUR' },
        'AR': { lang: 'es', currency: 'USD' },
        'PE': { lang: 'es', currency: 'USD' },
        'VE': { lang: 'es', currency: 'USD' },
        'CL': { lang: 'es', currency: 'USD' },
        'EC': { lang: 'es', currency: 'USD' },
        'GT': { lang: 'es', currency: 'USD' },
        'CU': { lang: 'es', currency: 'USD' },
        'BO': { lang: 'es', currency: 'USD' },
        'DO': { lang: 'es', currency: 'USD' },
        'HN': { lang: 'es', currency: 'USD' },
        'PY': { lang: 'es', currency: 'USD' },
        'SV': { lang: 'es', currency: 'USD' },
        'NI': { lang: 'es', currency: 'USD' },
        'CR': { lang: 'es', currency: 'USD' },
        'PA': { lang: 'es', currency: 'USD' },
        'UY': { lang: 'es', currency: 'USD' },
        'GQ': { lang: 'es', currency: 'USD' },
        'PR': { lang: 'es', currency: 'USD' },
        
        // UK and Commonwealth
        'GB': { lang: 'en', currency: 'GBP' },
        
        // UAE
        'AE': { lang: 'en', currency: 'AED' },
        
        // Eurozone countries
        'DE': { lang: 'en', currency: 'EUR' },
        'FR': { lang: 'en', currency: 'EUR' },
        'IT': { lang: 'en', currency: 'EUR' },
        'NL': { lang: 'en', currency: 'EUR' },
        'BE': { lang: 'en', currency: 'EUR' },
        'AT': { lang: 'en', currency: 'EUR' },
        'PT': { lang: 'en', currency: 'EUR' },
        'IE': { lang: 'en', currency: 'EUR' },
        'FI': { lang: 'en', currency: 'EUR' },
        'GR': { lang: 'en', currency: 'EUR' },
        
        // Default for English speaking countries
        'US': { lang: 'en', currency: 'USD' },
        'CA': { lang: 'en', currency: 'USD' },
        'AU': { lang: 'en', currency: 'USD' },
        'NZ': { lang: 'en', currency: 'USD' }
    };

    // Default mapping for unmapped countries
    const defaultMapping = { lang: 'en', currency: 'USD' };

    // IP Detection APIs
    const ipDetectionApis = [
        {
            name: 'FreeIPAPI',
            url: 'https://freeipapi.com/api/json/',
            parser: (data) => ({
                countryCode: data.countryCode,
                countryName: data.countryName
            })
        },
        {
            name: 'IPAPI.co',
            url: 'https://ipapi.co/json/',
            parser: (data) => ({
                countryCode: data.country_code,
                countryName: data.country_name
            })
        },
        {
            name: 'IP-API',
            url: 'http://ip-api.com/json/',
            parser: (data) => ({
                countryCode: data.countryCode,
                countryName: data.country
            })
        }
    ];

    async function detectLocationWithFallback() {
        for (const api of ipDetectionApis) {
            try {
                console.log(`Trying ${api.name}...`);
                const response = await fetch(api.url);
                
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                
                const data = await response.json();
                const location = api.parser(data);
                
                console.log(`${api.name} success:`, location);
                return location;
            } catch (error) {
                console.warn(`${api.name} failed:`, error.message);
                continue;
            }
        }
        
        console.error('All IP APIs failed, using default location');
        return { countryCode: 'US', countryName: 'United States', currency: 'USD' };
    }

    function getLanguageAndCurrency(countryCode) {
        const mapping = countryMappings[countryCode] || defaultMapping;
        console.log(`Country: ${countryCode} -> Lang: ${mapping.lang}, Currency: ${mapping.currency}`);
        return mapping;
    }

    // Initialize location-based settings
    async function initializeLocationSettings() {
        // ALWAYS run detection for VPN scenarios
        // Only skip if user has manually set preferences
        const hasManualPreferences = localStorage.getItem('dmt_manual_preferences') === 'true';
        
        if (hasManualPreferences) {
            console.log('Using manual preferences, skipping auto-detection');
            return;
        }
        
        try {
            console.log('🚀 Starting IP detection...');
            const location = await detectLocationWithFallback();
            const settings = getLanguageAndCurrency(location.countryCode);
            
            console.log('📍 Location detected:', location);
            console.log('⚙️ Settings to apply:', settings);
            
            // Apply detected settings
            setLanguage(settings.lang);
            changeCurrency(settings.currency);
            
            console.log(`✅ Auto-detected: Language=${settings.lang}, Currency=${settings.currency}`);
            
            // Force update of UI elements
            setTimeout(() => {
                updateAllPrices();
                console.log('🔄 UI updated with new currency');
            }, 500);
            
        } catch (error) {
            console.error('❌ Location detection failed:', error);
            // Use browser language detection as fallback
            const userLang = navigator.language || navigator.userLanguage;
            const browserLang = userLang.startsWith('es') ? 'es' : 'en';
            setLanguage(browserLang);
        }
    }

    // Run auto-detection on page load
    initializeLocationSettings();

    // Initialize currency switcher after language detection
    if (currSwitcher) {
        currSwitcher.addEventListener('change', (e) => {
            changeCurrency(e.target.value);
            // Mark that user has manually set preferences
            localStorage.setItem('dmt_manual_preferences', 'true');
        });
    }

    // Language switcher event
    if (langSwitcher) {
        langSwitcher.addEventListener('change', (e) => {
            setLanguage(e.target.value);
            // Mark that user has manually set preferences
            localStorage.setItem('dmt_manual_preferences', 'true');
        });
    }

    // Apply initial language if no auto-detection happened
    if (!localStorage.getItem('dmt_lang') && !localStorage.getItem('dmt_currency')) {
        const savedLang = localStorage.getItem('dmt_lang') || initialLang;
        setLanguage(savedLang);
        updateAllPrices();
    }

    window.copyAddr = (e, btn, type) => {
        if (e) e.stopPropagation();
        const addrs = {
            'BTC': '1KUpRdQi9QYEJiXKcNkKyfE6RKJJeJ4Jyb',
            'ETH': '0xb8d6d8980295b8a921314c9e6dfb4b353bba0ab1',
            'USDT': 'TDxuWCtzC4qY6uHqxuBqgMmUviWyWe5dqt'
        };
        navigator.clipboard.writeText(addrs[type]).then(() => {
            const originalText = btn.innerHTML;
            btn.innerHTML = initialLang === 'es' ? '¡LISTO!' : 'COPIED!';
            btn.classList.add('success');

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.classList.remove('success');
            }, 2000);
        });
    };

    window.openOrder = () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    };

    window.toggleCrypto = (element) => {
        const accordions = document.querySelectorAll('.crypto-accordion');
        accordions.forEach(acc => {
            if (acc !== element) acc.classList.remove('active');
        });
        element.classList.toggle('active');
    };

    window.updateQty = (btn, delta) => {
        const selector = btn.parentElement;
        const valueEl = selector.querySelector('.qty-value');
        let currentQty = parseInt(valueEl.innerText);
        currentQty += delta;
        if (currentQty < 1) currentQty = 1;
        valueEl.innerText = currentQty;
    };

    window.toggleCart = () => {
        const modal = document.getElementById('cart-modal');
        modal.classList.toggle('active');
        if (modal.classList.contains('active')) {
            renderCart();
        }
    };

    window.addToCart = (id) => {
        const productCard = document.querySelectorAll('.product-card')[id - 1];
        const qtyValue = parseInt(productCard.querySelector('.qty-value').innerText);

        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.qty += qtyValue;
        } else {
            cart.push({ id, qty: qtyValue });
        }

        saveCart();
        updateCartCount();

        // Efecto visual en el botón
        const btn = productCard.querySelector('.buy-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = initialLang === 'es' ? '¡AÑADIDO!' : 'ADDED!';
        setTimeout(() => btn.innerHTML = originalText, 1500);
    };

    window.removeFromCart = (id) => {
        cart = cart.filter(item => item.id !== id);
        saveCart();
        updateCartCount();
        renderCart();
    };



    function updateCartCount() {
        const count = cart.reduce((acc, item) => acc + item.qty, 0);
        document.getElementById('cart-badge').innerText = count;
        document.getElementById('cart-badge').style.display = count > 0 ? 'flex' : 'none';
    }

    function renderCart() {
        const container = document.getElementById('cart-items');
        const totalValueEl = document.getElementById('cart-total-value');
        const currencyLabelEl = document.querySelector('.cart-total .currency');
        if (!container) return;

        container.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            container.innerHTML = `<p style="text-align:center; padding: 2rem; color: var(--dim-text);">${initialLang === 'es' ? 'Tu carrito está vacío' : 'Your cart is empty'}</p>`;
            if (totalValueEl) totalValueEl.innerText = formatPrice(0);
            return;
        }

        cart.forEach(item => {
            const product = products[item.id];
            const productName = product.name[initialLang] || product.name.es;
            const subtotal = product.price.cop * item.qty;
            total += subtotal;

            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div class="cart-item-info">
                    <h4>${productName}</h4>
                    <p>${item.qty} x ${formatPrice(product.price.cop)}</p>
                </div>
                <div class="cart-item-actions">
                    <span class="cart-subtotal">${formatPrice(subtotal)}</span>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">&times;</button>
                </div>
            `;
            container.appendChild(itemEl);
        });

        if (totalValueEl) totalValueEl.innerHTML = formatPrice(total);
        if (currencyLabelEl) currencyLabelEl.style.display = 'none'; // formatPrice now includes currency label
    }

    window.checkoutTelegram = () => {
        if (cart.length === 0) {
            alert(initialLang === 'es' ? 'Tu carrito está vacío. ¡Añade algunos productos primero!' : 'Your cart is empty. Add some products first!');
            return;
        }

        const isEnglish = initialLang === 'en';

        let message = isEnglish ? "Hello! I would like to place an order:\n\n" : "¡Hola! Quisiera realizar un pedido:\n\n";
        let total = 0;

        cart.forEach(item => {
            const product = products[item.id];
            const productName = product.name[initialLang] || product.name.es;
            const subtotal = product.price.cop * item.qty;
            total += subtotal;
            message += `- ${productName} (x${item.qty}): ${formatPrice(subtotal)}\n`;
        });

        message += `\n*TOTAL: ${formatPrice(total)}*\n\n`;
        message += isEnglish ? "I am waiting to schedule the shipment." : "Quedo atento para agendar el envío.";

        const telegramUrl = `https://t.me/shoponline_io?text=${encodeURIComponent(message)}`;
        window.open(telegramUrl, '_blank');

        // Limpiar carrito después de pedir
        cart = [];
        saveCart();
        updateCartCount();
        toggleCart();
    };

    window.checkoutWhatsApp = () => {
        if (cart.length === 0) {
            alert(initialLang === 'es' ? 'Tu carrito está vacío. ¡Añade algunos productos primero!' : 'Your cart is empty. Add some products first!');
            return;
        }

        const isEnglish = initialLang === 'en';

        let message = isEnglish ? "Hello! I would like to place an order:\n\n" : "¡Hola! Quisiera realizar un pedido:\n\n";
        let total = 0;

        cart.forEach(item => {
            const product = products[item.id];
            const productName = product.name[initialLang] || product.name.es;
            const subtotal = product.price.cop * item.qty;
            total += subtotal;
            message += `- ${productName} (x${item.qty}): ${formatPrice(subtotal)}\n`;
        });

        message += `\n*TOTAL: ${formatPrice(total)}*\n\n`;
        message += isEnglish ? "I am waiting to schedule the shipment." : "Quedo atento para agendar el envío.";

        const whatsappUrl = `https://wa.me/573195915248?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');

        cart = [];
        saveCart();
        updateCartCount();
        toggleCart();
    };


    updateCartCount();

    // Magnetic Buttons Logic
    const magneticButtons = document.querySelectorAll('.buy-btn, .btn-order, .btn-telegram, .btn-whatsapp');
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px) scale(1)`;
        });
    });
});
