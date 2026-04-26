'use strict';

/* ══════════════════════════════════════
   GARAGEM MENDES — SCRIPT PREMIUM
══════════════════════════════════════ */

/* ── PRECIFICAÇÃO E DADOS DOS KITS (SÓ PRODUTOS) ── */
const PRECO_OLEO_LITRO = 59.90;

const PRODUCTS = [
    {
        id: 1,
        category: 'kits',
        name: 'Kit Lubrificação Essencial',
        desc: 'Filtro de Óleo Premium + Óleo Sintético ou Semissintético (Específico para o seu motor).',
        hasVariants: true,  // Tem seleção de litros
        hasViscosity: true, // Tem seleção de viscosidade (5W30, etc)
        basePrice: 50.00,   // Preço Base: Valor médio do Filtro
        defaultLiters: 4,   // Exibição inicial com 4 Litros
        img: 'https://images.unsplash.com/photo-1635787680749-3bcafebf9c31?w=400&q=75&auto=format&fit=crop'
    },
    {
        id: 2,
        category: 'kits',
        name: 'Kit Revisão Completa',
        desc: 'Filtro de Óleo + Filtro de Ar + Filtro de Cabine + Óleo de alta performance.',
        hasVariants: true,
        hasViscosity: true,
        basePrice: 150.00, // Preço Base: Valor dos 3 filtros
        defaultLiters: 4,
        img: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=400&q=75&auto=format&fit=crop'
    },
    {
        id: 3,
        category: 'kits',
        name: 'Kit Proteção Arrefecimento',
        desc: 'Kit com Fluido Aditivo Paraflu de alta performance + Água Desmineralizada.',
        hasVariants: true,
        hasViscosity: false, // Arrefecimento não usa 5W30
        basePrice: 80.00, // Preço Base: Insumos base
        defaultLiters: 4, // Considerando 4L de Paraflu para o cálculo
        img: 'https://images.unsplash.com/photo-1555597408-26bc8e548a46?w=400&q=75&auto=format&fit=crop'
    },
    {
        id: 4,
        category: 'kits',
        name: 'Kit Segurança de Freios',
        desc: 'Fluido de freio original (DOT 4 ou superior) de alta performance para o seu veículo.',
        hasVariants: false,
        hasViscosity: false,
        basePrice: 179.90, // Preço Fixo Fechado do Kit
        img: 'https://images.unsplash.com/photo-1616231454558-7e7938fc286c?w=400&q=75&auto=format&fit=crop'
    },
];

let cart = [];

/* ══════════════════════════════════════
   LOADER CINEMATOGRÁFICO
══════════════════════════════════════ */
function initLoader() {
    const fill = document.getElementById('loaderFill');
    const pctEl = document.getElementById('loaderPct');
    const statusEl = document.getElementById('loaderStatus');
    const loader = document.getElementById('loader');

    if (!loader) return;

    const statuses = [
        'INICIALIZANDO SISTEMA',
        'VERIFICANDO DIAGNÓSTICO',
        'CARREGANDO SERVIÇOS',
        'CALIBRANDO SENSORES',
        'PRONTO PARA RODAR',
    ];

    let progress = 0;
    let statusIdx = 0;

    const statusInterval = setInterval(() => {
        statusIdx = (statusIdx + 1) % statuses.length;
        if (statusEl) statusEl.innerHTML = statuses[statusIdx] + '<span>_</span>';
    }, 600);

    const interval = setInterval(() => {
        const increment = progress < 70 ? Math.random() * 14 + 4 : Math.random() * 5 + 1;
        progress = Math.min(progress + increment, 100);

        if (fill) fill.style.width = progress + '%';
        if (pctEl) pctEl.textContent = Math.floor(progress);

        if (progress >= 100) {
            clearInterval(interval);
            clearInterval(statusInterval);
            if (statusEl) statusEl.innerHTML = 'AUTO CAR — ONLINE<span>_</span>';

            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.pointerEvents = 'none';
                setTimeout(() => loader.style.display = 'none', 500);

                document.body.classList.add('loaded');
                document.querySelector('.hero')?.classList.add('loaded');
                initAnimations();
            }, 500);
        }
    }, 70);
}

/* ══════════════════════════════════════
   SCROLL & NAVIGATION
══════════════════════════════════════ */
function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;

    const update = () => {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
}

function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav__link');

    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(l => l.classList.remove('active'));
                const active = document.querySelector(`.nav__link[href="#${entry.target.id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach(s => io.observe(s));
}

/* ══════════════════════════════════════
   ANIMAÇÕES DE NÚMEROS E REVEAL
══════════════════════════════════════ */
function initCounters() {
    const els = document.querySelectorAll('.hero__stat-val[data-count]');
    if (!els.length) return;

    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            io.unobserve(entry.target);

            const el = entry.target;
            const target = parseInt(el.dataset.count);
            const duration = 2000;
            const start = performance.now();

            function update(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * target);

                if (target >= 1000) {
                    el.textContent = (current >= 1000) ? (current / 1000).toFixed(1).replace('.', ',') + 'k' : current;
                } else {
                    el.textContent = current;
                }

                if (progress < 1) requestAnimationFrame(update);
                else el.textContent = target >= 1000 ? (target / 1000).toFixed(0) + 'k' : target;
            }
            requestAnimationFrame(update);
        });
    }, { threshold: 0.5 });

    els.forEach(el => io.observe(el));
}

function observeRevealElements() {
    const io = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

function initTicker() {
    const track = document.getElementById('tickerTrack');
    if (!track) return;
    track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
    track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
}

/* ══════════════════════════════════════
   RENDER STORE (LITROS + VISCOSIDADE)
══════════════════════════════════════ */
function renderStore() {
    const gridHome = document.getElementById('storeGridHome');
    if (!gridHome) return;

    gridHome.innerHTML = PRODUCTS.map(p => {
        let selectorHTML = '';
        let initialPrice = p.basePrice;

        if (p.hasVariants) {
            let labelLiters = p.hasViscosity ? 'Quantidade de Óleo:' : 'Capacidade do Sistema:';

            selectorHTML += `
                <div style="margin-bottom: 12px;">
                    <label style="font-size: 0.65rem; font-weight: 700; text-transform: uppercase; color: var(--red); letter-spacing: 0.2em; display: block; margin-bottom: 8px;">${labelLiters}</label>
                    <select class="variant-select liters-select" id="select-liters-${p.id}" data-id="${p.id}" style="margin-bottom: 0;">
                        <option value="3">3 Litros</option>
                        <option value="4" selected>4 Litros</option>
                        <option value="5">5 Litros</option>
                        <option value="6">6 Litros</option>
                        <option value="7">7 Litros</option>
                        <option value="8">8 Litros (Caminhonetes)</option>
                        <option value="0">Não sei a quantidade</option>
                    </select>
                </div>
            `;
            // Calcula o preço inicial
            initialPrice = p.basePrice + (p.defaultLiters * PRECO_OLEO_LITRO);
        }

        if (p.hasViscosity) {
            selectorHTML += `
                <div style="margin-bottom: 24px; margin-top: 12px;">
                    <label style="font-size: 0.65rem; font-weight: 700; text-transform: uppercase; color: var(--red); letter-spacing: 0.2em; display: block; margin-bottom: 8px;">Especificação (Viscosidade):</label>
                    <select class="variant-select" id="select-viscosity-${p.id}" style="margin-bottom: 0;">
                        <option value="5W30" selected>5W30 (Sintético)</option>
                        <option value="5W40">5W40 (Sintético)</option>
                        <option value="10W30">10W30 (Semissintético)</option>
                        <option value="10W40">10W40 (Semissintético)</option>
                        <option value="15W40">15W40 (Mineral/Semi)</option>
                        <option value="0W20">0W20 (Sintético Premium)</option>
                        <option value="Não sei">Não sei a especificação</option>
                    </select>
                </div>
            `;
        } else if (p.hasVariants) {
            // Apenas adiciona a margem inferior caso tenha só o seletor de litros
            selectorHTML += `<div style="margin-bottom: 24px;"></div>`;
        }

        return `
        <article class="prod-card reveal visible" aria-label="${p.name}">
            ${!p.hasVariants ? '<span class="prod-card__badge" style="background: var(--metal-lt);">Preço Fixo</span>' : '<span class="prod-card__badge">Calculado</span>'}
            <div class="prod-card__img-wrap">
                <img src="${p.img}" alt="${p.name}" loading="lazy"/>
            </div>
            <div class="prod-card__body">
                <h3 class="prod-card__name">${p.name}</h3>
                <p class="prod-card__desc">${p.desc}</p>
                
                ${selectorHTML}

                <div class="prod-card__price" id="price-display-${p.id}">R$ ${initialPrice.toFixed(2).replace('.', ',')}</div>
                
                <div class="prod-card__qty" role="group" aria-label="Quantidade">
                    <button class="qty-btn" data-action="dec" data-id="${p.id}" aria-label="Diminuir">−</button>
                    <span class="qty-disp" id="qty-${p.id}" aria-live="polite">1</span>
                    <button class="qty-btn" data-action="inc" data-id="${p.id}" aria-label="Aumentar">+</button>
                </div>
                <button class="prod-card__add-btn" onclick="addDynamicProductToCart(${p.id})">
                    ADICIONAR AO ORÇAMENTO
                </button>
            </div>
        </article>
        `;
    }).join('');

    // Listener exclusivo para a mudança de LITROS (pois é o único que muda o preço no card)
    gridHome.querySelectorAll('.liters-select').forEach(select => {
        select.addEventListener('change', e => {
            const id = parseInt(e.target.dataset.id);
            const liters = parseInt(e.target.value);
            const product = PRODUCTS.find(p => p.id === id);
            const priceDisplay = document.getElementById(`price-display-${id}`);

            if (liters === 0) {
                priceDisplay.textContent = 'Sob Consulta';
            } else {
                const newPrice = product.basePrice + (liters * PRECO_OLEO_LITRO);
                priceDisplay.textContent = `R$ ${newPrice.toFixed(2).replace('.', ',')}`;
            }
        });
    });

    // Controles de Quantidade (+ e -)
    gridHome.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const { action, id } = e.target.dataset;
            const el = document.getElementById(`qty-${id}`);
            let val = parseInt(el.textContent);
            if (action === 'inc') val = Math.min(val + 1, 99);
            if (action === 'dec') val = Math.max(val - 1, 1);
            el.textContent = val;
        });
    });

    observeRevealElements();
}

/* ══════════════════════════════════════
   LÓGICA DO CARRINHO
══════════════════════════════════════ */

// Adiciona o produto processando Litros e Viscosidade
window.addDynamicProductToCart = function (productId) {
    const p = PRODUCTS.find(x => x.id === productId);
    const qty = parseInt(document.getElementById(`qty-${productId}`).textContent);

    let finalPrice = p.basePrice;
    let variantText = "";
    let litersVal = 0;
    let viscVal = "";

    // Pega os litros se houver
    if (p.hasVariants) {
        litersVal = parseInt(document.getElementById(`select-liters-${productId}`).value);
        if (litersVal === 0) {
            finalPrice = 0; // 0 = Sob Consulta
            variantText = ` (Qtd a definir`;
        } else {
            finalPrice = p.basePrice + (litersVal * PRECO_OLEO_LITRO);
            variantText = ` (${litersVal} Litros`;
        }
    }

    // Pega a viscosidade se houver e fecha o texto
    if (p.hasViscosity) {
        viscVal = document.getElementById(`select-viscosity-${productId}`).value;
        variantText += ` - ${viscVal})`;
    } else if (p.hasVariants) {
        variantText += `)`; // Fecha o parêntese dos litros se não tiver viscosidade
    }

    // Cria um ID único para o carrinho para não agrupar um 5W30 com um 10W40
    const cartItemId = `${p.id}-${litersVal}-${viscVal.replace(' ', '')}`;

    const existing = cart.find(i => i.cartItemId === cartItemId);

    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({
            cartItemId: cartItemId,
            baseId: p.id,
            name: p.name + variantText, // Ex: "Kit Lubrificação (4 Litros - 5W30)"
            price: finalPrice,
            img: p.img,
            qty: qty
        });
    }

    updateCartUI();
    openCart();
};

function changeCartQty(cartItemId, delta) {
    const item = cart.find(i => i.cartItemId === cartItemId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(cartItemId);
    else updateCartUI();
}

window.removeFromCart = function (cartItemId) {
    const idx = cart.findIndex(i => i.cartItemId === cartItemId);
    if (idx > -1) cart.splice(idx, 1);
    updateCartUI();
};

function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const total = cart.reduce((s, i) => s + i.qty, 0);

    if (total > 0) {
        badge.textContent = total;
        badge.classList.add('visible');
    } else {
        badge.classList.remove('visible');
    }
    renderCartItems();
}

function renderCartItems() {
    const container = document.getElementById('cartItems');
    const empty = document.getElementById('cartEmpty');
    const footer = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');

    if (cart.length === 0) {
        empty.style.display = 'block';
        footer.style.display = 'none';
        container.innerHTML = '';
        container.appendChild(empty);
        return;
    }

    empty.style.display = 'none';
    footer.style.display = 'block';

    const subtotal = cart.reduce((s, i) => s + (i.price * i.qty), 0);
    const hasConsultationItem = cart.some(i => i.price === 0);

    // Ajusta o Total caso tenha item "Sob Consulta"
    if (hasConsultationItem && subtotal === 0) {
        totalEl.textContent = 'Sob Consulta';
    } else if (hasConsultationItem) {
        totalEl.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')} + A definir`;
    } else {
        totalEl.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    }

    const itemsHTML = cart.map(item => `
        <div class="cart-item">
            <img class="cart-item__img" src="${item.img}" alt="${item.name}" loading="lazy"/>
            <div class="cart-item__info">
                <div class="cart-item__name" style="font-size:0.9rem; line-height:1.3; margin-bottom: 8px;">${item.name}</div>
                <div style="display:flex;align-items:center;border:1px solid rgba(255,255,255,0.15); border-radius: 4px; width:fit-content; height: 32px; overflow:hidden;">
                    <button onclick="changeCartQty('${item.cartItemId}', -1)" style="width:32px; height:100%; color:#fff; cursor:pointer;">−</button>
                    <span style="width:28px; text-align:center; font-size:0.85rem; font-weight:700; color:#fff;">${item.qty}</span>
                    <button onclick="changeCartQty('${item.cartItemId}', 1)" style="width:32px; height:100%; color:#fff; cursor:pointer;">+</button>
                </div>
            </div>
            <div style="display:flex; flex-direction:column; align-items:flex-end; justify-content:space-between; min-width: 90px;">
                <button class="cart-item__remove" onclick="removeFromCart('${item.cartItemId}')">✕</button>
                <div class="cart-item__price" style="font-size:1.1rem; color: var(--red);">
                    ${item.price === 0 ? 'Sob Consulta' : 'R$ ' + (item.price * item.qty).toFixed(2).replace('.', ',')}
                </div>
            </div>
        </div>
    `).join('');

    container.innerHTML = '';
    container.appendChild(empty);
    container.insertAdjacentHTML('beforeend', itemsHTML);
}

function openCart() {
    document.getElementById('cartOverlay').classList.add('open');
    document.getElementById('cartDrawer').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartOverlay').classList.remove('open');
    document.getElementById('cartDrawer').classList.remove('open');
    document.body.style.overflow = '';
}

/* ══════════════════════════════════════
   WHATSAPP (ENVIO ESTRUTURADO)
══════════════════════════════════════ */
function buildWhatsAppMessage() {
    const NUM = '5541995907697';
    let msg = '⚙️ *PEDIDO DE PEÇAS/PRODUTOS | Garagem Mendes Auto Car*\n\n';
    msg += 'Segue minha seleção:\n\n';

    cart.forEach(item => {
        let linePrice = item.price === 0 ? 'Sob Consulta' : `R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}`;
        msg += `▸ ${item.qty}x ${item.name}\n  Valor Ref: ${linePrice}\n\n`;
    });

    const sub = cart.reduce((s, i) => s + (i.price * i.qty), 0);
    const hasConsultationItem = cart.some(i => i.price === 0);

    if (sub > 0 && hasConsultationItem) {
        msg += `*TOTAL ESTIMADO: R$ ${sub.toFixed(2).replace('.', ',')} + Itens a definir*\n`;
    } else if (sub > 0) {
        msg += `*TOTAL ESTIMADO: R$ ${sub.toFixed(2).replace('.', ',')}*\n`;
    } else {
        msg += `*TOTAL ESTIMADO: Sob Consulta*\n`;
    }

    msg += '\n─────────────────\n';
    msg += '🚗 *DADOS DO VEÍCULO:*\n';
    msg += '▸ Modelo: \n▸ Ano: \n▸ Motor (Ex: 1.6, 2.0): \n\n';
    msg += '📋 Observações: ';

    return `https://wa.me/${NUM}?text=${encodeURIComponent(msg)}`;
}

function agendarServico(servico) {
    const NUM = '5541995907697';
    const msg = `Olá! Gostaria de falar sobre o serviço/peça de *${servico}* na Garagem Mendes Auto Car.`;
    window.open(`https://wa.me/${NUM}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
}

/* ══════════════════════════════════════
   EVENTOS E INICIALIZAÇÃO
══════════════════════════════════════ */
function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (!hamburger || !mobileMenu) return;
    hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburger.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', isOpen.toString());
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
}

function initFAQ() {
    document.querySelectorAll('.faq__question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const answer = btn.nextElementSibling;
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq__item').forEach(i => {
                i.classList.remove('open');
                i.querySelector('.faq__answer').classList.remove('open');
                i.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('open');
                answer.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

function initParallax() {
    const heroImg = document.querySelector('.hero__bg img');
    if (!heroImg) return;
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
    }, { passive: true });
}

function initCartEvents() {
    const toggle = document.getElementById('cartToggle');
    const close = document.getElementById('cartClose');
    const overlay = document.getElementById('cartOverlay');
    const wppBtn = document.getElementById('cartWhatsappBtn');

    if (toggle) toggle.addEventListener('click', openCart);
    if (close) close.addEventListener('click', closeCart);
    if (overlay) overlay.addEventListener('click', closeCart);
    if (wppBtn) wppBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        window.open(buildWhatsAppMessage(), '_blank', 'noopener,noreferrer');
    });

    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
}

function setYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = new Date().getFullYear();
}

function initAnimations() {
    observeRevealElements();
    initCounters();
    initParallax();
}

/* ══════════════════════════════════════
   BOOT
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
    setYear();
    renderStore();
    initHamburger();
    initFAQ();
    initCartEvents();
    initHeaderScroll();
    initActiveNav();
    initTicker();
    initLoader();
});