        // 1. DATOS COMPLETOS DEL MENÚ SEGÚN EL BRIEF DE MARIO'S PIZZA
        const PIZZA_SIZES = [
            { id: 'mini', name: 'Mini (20 cm)', slices: '4 porciones', price: 29500 },
            { id: 'small', name: 'Small (25 cm)', slices: '6 porciones', price: 39500 },
            { id: 'medium', name: 'Medium (35 cm)', slices: '8 porciones', price: 59500 },
            { id: 'grande', name: 'Grande (45 cm)', slices: '10 porciones', price: 78500 },
            { id: 'mega', name: 'Mega Grande (50 cm)', slices: '12 porciones', price: 91500 }
        ];

        const PIZZAS_LIST = [
            { name: 'Fiesta Roja', bestSeller: true, ingredients: ['Peperoni', 'Doble queso'] },
            { name: 'Hawaiana', bestSeller: true, ingredients: ['Jamón premium', 'Piña', 'Doble queso'] },
            { name: 'Orale (Mexicana)', bestSeller: true, ingredients: ['Chorizo campesino', 'Maíz tierno', 'Jalapeño', 'Pico de gallo', 'Guacamole', 'Doble queso'] },
            { name: 'Tentación', ingredients: ['Jamón premium', 'Tomate fresco', 'Champiñón', 'Salchicha grill', 'Doble queso'] },
            { name: 'Chalami', ingredients: ['Salami', 'Champiñón', 'Doble queso'] },
            { name: 'Barbacoa', ingredients: ['Tocineta ahumada', 'Jamón premium', 'Maíz tierno', 'Salsa BBQ', 'Doble queso'] },
            { name: 'Italianísima', ingredients: ['Salami', 'Peperoni', 'Tomate fresco', 'Doble queso'] },
            { name: 'Continental', ingredients: ['Pollo', 'Tocineta ahumada', 'Champiñones', 'Pimentón fresco', 'Doble queso'] },
            { name: 'Otoño', ingredients: ['Jamón premium', 'Maíz tierno', 'Cabano', 'Doble queso'] },
            { name: 'Primavera', ingredients: ['Tomate fresco', 'Maíz tierno', 'Aceitunas negras', 'Pimentón fresco', 'Doble queso'] },
            { name: 'Red Pepper', ingredients: ['Peperoni', 'Tomate fresco', 'Pimentón fresco', 'Pimienta roja', 'Doble queso'] },
            { name: 'Pollo Miel Mostaza', ingredients: ['Pollo', 'Maíz tierno', 'Miel mostaza', 'Doble queso'] },
            { name: 'Jamón Queso', ingredients: ['Jamón premium', 'Doble queso'] },
            { name: 'Champiñón-Pollo', ingredients: ['Pollo', 'Champiñones', 'Doble queso'] },
            { name: 'De la Huerta', ingredients: ['Champiñones', 'Cebolla fresca', 'Pimentón', 'Maíz tierno', 'Doble queso'] },
            { name: 'Carnes', ingredients: ['Chorizo de ternera', 'Jamón premium', 'Salami', 'Tocineta ahumada', 'Doble queso'] },
            { name: 'Nápoles', ingredients: ['Tomate fresco', 'Albahaca', 'Orégano', 'Doble queso'] },
            { name: 'Maizeta', ingredients: ['Maíz tierno', 'Tocineta ahumada', 'Doble queso'] },
            { name: 'Jases', ingredients: ['Jamón premium', 'Salami', 'Peperoni', 'Cebolla', 'Pimentón', 'Champiñones', 'Doble queso'] },
            { name: 'Explosión', ingredients: ['Chorizo de ternera', 'Maíz tierno', 'Salchicha grill', 'Doble queso'] },
            { name: 'Pocineta BQ', ingredients: ['Pollo', 'Salsa BBQ', 'Tocineta ahumada', 'Doble queso'] },
            { name: 'Fusión', ingredients: ['Cabano', 'Maíz tierno', 'Tomate fresco', 'Chorizo campesino', 'Doble queso'] },
            { name: 'Encarcelada', ingredients: ['Bocadillo', 'Arequipe', 'Doble queso'] },
            { name: 'Chorita', ingredients: ['Chorizo campesino', 'Tocineta ahumada', 'Chorizo de ternera', 'Doble queso'] },
            { name: 'Sensación', ingredients: ['Cabano', 'Jamón premium', 'Cebolla fresca', 'Tomate fresco', 'Doble queso'] },
            { name: 'Frutal', ingredients: ['Durazno', 'Piña', 'Cerezas', 'Doble queso'] },
            { name: 'Verano', ingredients: ['Jamón premium', 'Tocineta ahumada', 'Piña', 'Maíz tierno', 'Doble queso'] },
            { name: 'Tradición', ingredients: ['Cebolla fresca', 'Maíz tierno', 'Chorizo campesino', 'Cabano', 'Pimentón fresco', 'Doble queso'] },
            { name: 'Premium', ingredients: ['Peperoni', 'Champiñones', 'Salchicha grill', 'Maíz tierno', 'Doble queso'] },
            { name: 'Delirio', ingredients: ['Salami', 'Pimentón fresco', 'Salchicha grill', 'Cebolla fresca', 'Doble queso'] },
            { name: 'Manita', ingredients: ['Tocineta ahumada', 'Maíz tierno', 'Tomate', 'Cebolla', 'Guacamole', 'Nachos', 'Doble queso'] }
        ];

        const PIZZA_IMAGES = {
            'Fiesta Roja': 'assets/images/1. Fiesta Roja.png',
            'Tentación': 'assets/images/2. Tentación.png',
            'Chalami': 'assets/images/3. Chalami.png',
            'Barbacoa': 'assets/images/4. Barbacoa.png',
            'Italianísima': 'assets/images/5. Italianísima.png',
            'Continental': 'assets/images/6. Continental.png',
            'Orale (Mexicana)': 'assets/images/7. Orale.png',
            'Otoño': 'assets/images/8. Otoño.png',
            'Primavera': 'assets/images/9. Primavera.png',
            'Red Pepper': 'assets/images/10. Red Pepper.png',
            'Pollo Miel Mostaza': 'assets/images/11. Pollo Miel Mostaza.png',
            'Hawaiana': 'assets/images/12. Hawaiana.png',
            'Jamón Queso': 'assets/images/13. Jamón Queso.png',
            'Champiñón-Pollo': 'assets/images/14. Champiñón-Pollo.png',
            'De la Huerta': 'assets/images/15. De la Huerta.png',
            'Carnes': 'assets/images/16. Carnes.png',
            'Nápoles': 'assets/images/17. Nápoles.png',
            'Maizeta': 'assets/images/18. Maizeta.png',
            'Jases': 'assets/images/19. Jases.png',
            'Explosión': 'assets/images/20. Explosión.png',
            'Pocineta BQ': 'assets/images/21. Pocineta BQ.png',
            'Fusión': 'assets/images/22. Fusión.png',
            'Encarcelada': 'assets/images/23. Encarcelada.png',
            'Chorita': 'assets/images/24. Chorita.png',
            'Sensación': 'assets/images/25. Sensación.png',
            'Frutal': 'assets/images/26. Frutal.png',
            'Verano': 'assets/images/27. Verano.png',
            'Tradición': 'assets/images/28. Tradición.png',
            'Premium': 'assets/images/29. Premium.png',
            'Delirio': 'assets/images/30. Delirio.png',
            'Manita': 'assets/images/31. Manita.png'
        };

        const PROMOS_LIST = [
            {
                id: 'promo-1',
                tag: 'PLAN PAREJA',
                name: 'Promoción 1: Plan Pareja',
                desc: '1 Pizza Small (25 cm) a elección + 2 Gaseosas personales. ¡El antojo se comparte!',
                price: 45000,
                badge: 'Ideal para 2',
                img: 'assets/images/Promo 1 prueba 2.jpg'
            },
            {
                id: 'promo-2',
                tag: 'FAMILIAR',
                name: 'Promoción 2: Plan Familiar',
                desc: '1 Pizza Grande (45 cm) a elección + 1 Gaseosa 1.5 litros. ¡Que nadie se quede sin su porción!',
                price: 85000,
                badge: 'Más Vendida',
                img: 'assets/images/promo 2 prueba.jpg'
            },
            {
                id: 'promo-3',
                tag: 'NOCHE DE ANTOJOS',
                name: 'Promoción 3: Noche de Antojos',
                desc: '1 Pizza Medium (35 cm) a elección + 1 Pasta gratinada + 2 Gaseosas personales.',
                price: 95000,
                badge: 'Pizza + Pasta',
                img: 'assets/images/Promo 3 prueba.jpg'
            },
            {
                id: 'promo-4',
                tag: "MARIO'S PARTY",
                name: "Promoción 4: Mario's Party",
                desc: '1 Pizza Mega Grande (50 cm) a elección + 1 Porción de Maicitos con pollo y tocineta + 1 Gaseosa 1.5L.',
                price: 125000,
                badge: 'Para Celebrar',
                img: 'assets/images/Promo 4 prueba.jpg'
            }
        ];

        const OTHER_MENU_ITEMS = {
            entradas: [
                { name: 'Calzone Artesanal', price: 32500, desc: 'Masa artesanal doblada y horneada rellena de queso fundido y tus ingredientes favoritos.' },
                { name: 'Italianmex', price: 15500, desc: 'Entrada especial con toque tex-mex y queso gratinado.' },
                { name: 'Pomodoro / Crema de Tomate', price: 13500, desc: 'Salsa pomodoro artesanal de la casa con especias italianas.' },
                { name: 'Pie de Arequipe', price: 10000, desc: 'Dulce entrada horneada con arequipe cremoso.' },
                { name: 'Minicook', price: 9500, desc: 'Bocado crujiente recién salido del horno.' }
            ],
            pastas: [
                { name: 'Quesagna', price: 35500, desc: 'Bases: Boloñesa, Jases o Blanca. Opciones: Pollo, Tocineta, Champiñones, Especial o Huerta.' },
                { name: 'Pasta Gratinada', price: 33500, desc: 'Gratinada al horno en base Boloñesa, Jases o Blanca con proteína a elección.' },
                { name: 'Lasaña Artesanal', price: 33500, desc: 'Capas de pasta fresca, queso gratinado y base Boloñesa, Jases o Blanca.' },
                { name: 'Maicitos Especiales / Pollo y Tocineta', price: 33500, desc: 'Maíz tierno gratinado con pollo, tocineta ahumada y salchicha grill.' },
                { name: 'Canelones', price: 32500, desc: 'Rellenos de Pollo, Champiñones o De la Huerta.' },
                { name: 'Pizzagna', price: 32500, desc: 'Fusión irresistible entre lasaña y pizza artesanal gratinada.' }
            ],
            bebidas: [
                { name: 'Sodas Saborizadas', price: 12000, desc: 'Refrescantes sodas frutales preparadas al momento.' },
                { name: 'Limonadas', price: 11000, desc: 'Natural, cerezada o de coco recién preparada.' },
                { name: 'Milo Frío', price: 10500, desc: 'Bebida fría achocolatada cremosa.' },
                { name: 'Milo Caliente', price: 10500, desc: 'Bebida caliente achocolatada cremosa.' },
                { name: 'Jugos Naturales en Leche', price: 10000, desc: 'Fruta fresca seleccionada.' },
                { name: 'Jugos Naturales en Agua', price: 9000, desc: 'Fruta fresca seleccionada.' },
                { name: 'Gaseosa 1.5 Litros', price: 9000, desc: 'Ideal para compartir en familia.' },
                { name: 'Cerveza Artesanal / Importada', price: 8000, desc: 'Bien fría para acompañar tu pizza.' },
                { name: 'Cerveza en Lata', price: 5500, desc: 'Nacional bien fría.' },
                { name: 'Gaseosa Personal / Soda / Fuze Tea', price: 4500, desc: 'Presentación individual.' },
                { name: 'Agua Natural / Con Gas / Mini', price: 3500, desc: 'Hidratación fresca.' }
            ]
        };

        const FAQS = [
            { q: '¿Cuánto tarda en llegar mi domicilio?', a: 'Contamos con el servicio más rápido de la región: una vez confirmado tu pedido, te lo entregamos en menos de 30 minutos o es GRATIS (en zona de cobertura Laureles). En nuestro restaurante servimos en mesa en 15 minutos.' },
            { q: '¿Puedo pedir mi pizza mitad de un sabor y mitad de otro?', a: '¡Claro que sí! Al agregar cualquier pizza al carrito puedes activar la opción "Combinar con un 2do sabor (Mitad y Mitad)" y también retirar los ingredientes que prefieras.' },
            { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos Efectivo, Transferencia bancaria y Tarjeta (débito o crédito), tanto en punto físico como en domicilios.' },
            { q: '¿Dónde están ubicados y cuál es el horario?', a: 'Estamos en Tv. 39B #74-39, Laureles - Estadio, Medellín. Atendemos de domingo a domingo de 12:00 pm a 10:00 pm.' }
        ];

        // 2. ESTADO GLOBAL DE LA APLICACIÓN
        let cart = [];
try {
    const savedCart = localStorage.getItem('marios_pizza_cart');
    if (savedCart) cart = JSON.parse(savedCart) || [];
} catch (e) {
    cart = [];
}

function saveCartToStorage() {
    try {
        localStorage.setItem('marios_pizza_cart', JSON.stringify(cart));
    } catch (e) {}
}
        let currentCategory = 'pizzas';
        let heroIndex = 0;
        let currentModalProduct = null;

        const HERO_SLIDES = [
            {
                pizzaName: 'Fiesta Roja',
                title: 'Fiesta Roja',
                desc: 'Nuestra clásica de pepperoni madurado sobre masa delgada, extra crujiente y borde relleno de queso mozzarella fundido.',
                tags: ['Pepperoni Premium', 'Doble Queso', 'Borde Relleno'],
                price: '$29.500',
                imgSrc: 'assets/images/1. Fiesta Roja.png'
            },
            {
                pizzaName: 'Hawaiana',
                title: 'Hawaiana Real',
                desc: 'El equilibrio perfecto entre jamón premium ahumado, piña dulce caramelizada al horno y doble capa de queso.',
                tags: ['Jamón Premium', 'Piña Dulce', 'Borde Relleno'],
                price: '$29.500',
                imgSrc: 'assets/images/12. Hawaiana.png'
            },
            {
                pizzaName: 'Orale (Mexicana)',
                title: 'Orale Mexicana',
                desc: 'Explosión de sabor con chorizo campesino, maíz tierno, jalapeños, pico de gallo fresco, guacamole artesanal y doble queso.',
                tags: ['Chorizo Campesino', 'Guacamole & Pico', 'Jalapeño'],
                price: '$29.500',
                imgSrc: 'assets/images/7. Orale.png'
            }
        ];

        // 4. NAVEGACIÓN MULTIPÁGINA (REDIRECCIÓN ENTRE ARCHIVOS .HTML)
        const PAGE_ROUTES = {
            inicio: 'index.html',
            menu: 'menu.html',
            nosotros: 'nosotros.html',
            reservas: 'reservas.html',
            contacto: 'contacto.html'
        };

        function navigateTo(pageId) {
            const targetFile = PAGE_ROUTES[pageId] || 'index.html';
            window.location.href = targetFile;
        }

        function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
        }

        // 5. HERO INTERACTIVO (GIRO CONTINUO + IMPULSO DE 360° SIN OPACIDAD)
        let heroRotationDeg = 0;
        let heroScale = 1.32;
        let isHeroBurstSpinning = false;
        let heroBurstTimeout = null;
        let heroScaleTimeout = null;
        let heroSwapTimeout = null;

        function applyHeroTransform() {
            const imgEl = document.getElementById('hero-pizza-img');
            if (imgEl) {
                imgEl.style.transform = `scale(${heroScale}) rotate(${heroRotationDeg}deg)`;
            }
        }

        function startContinuousHeroSpin() {
            if (!document.getElementById('hero-pizza-img')) return;
            function step() {
                if (!isHeroBurstSpinning) {
                    // ~4.8° por segundo a 60fps (equivalente a una vuelta suave cada ~75s)
                    heroRotationDeg = (heroRotationDeg + 0.08) % 360000;
                    applyHeroTransform();
                }
                requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        }

        function updateHeroSlide(index, direction = 1) {
            heroIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
            const slide = HERO_SLIDES[heroIndex];
            const imgEl = document.getElementById('hero-pizza-img');

            clearTimeout(heroSwapTimeout);
            clearTimeout(heroScaleTimeout);
            clearTimeout(heroBurstTimeout);

            isHeroBurstSpinning = true;
            heroRotationDeg += 360 * direction;
            heroScale = 1.38;

            imgEl.style.transition = 'transform 0.65s cubic-bezier(0.34, 1.35, 0.64, 1)';
            applyHeroTransform();

            // Cambiamos imagen y textos en el punto medio del giro (sin opacidad)
            heroSwapTimeout = setTimeout(() => {
                document.getElementById('hero-index').textContent = `0${heroIndex + 1} — 0${HERO_SLIDES.length}`;
                document.getElementById('hero-title').textContent = slide.title;
                document.getElementById('hero-desc').textContent = slide.desc;

                const tagsHtml = slide.tags
                .map((t, i) => i === 0
                    ? `<span class="px-3 py-1.5 rounded-lg bg-[#F2B705]/20 border border-[#F2B705] font-mono text-xs font-bold uppercase tracking-wider text-[#1A1412]">${t}</span>`
                    : `<span class="px-3 py-1.5 rounded-lg bg-[#F8F7F3] border border-[#F2B705]/60 font-mono text-xs uppercase tracking-wider text-[#1A1412]">${t}</span>`
                )
                .join('');
                document.getElementById('hero-tags').innerHTML = tagsHtml;

                if (slide.imgSrc) {
                    imgEl.src = slide.imgSrc;
                }
            }, 180);

            // Regresa suavemente a la escala base (1.32) al completar los 360°
            heroScaleTimeout = setTimeout(() => {
                heroScale = 1.32;
                applyHeroTransform();
            }, 520);

            // Devuelve el control al giro continuo suave
            heroBurstTimeout = setTimeout(() => {
                imgEl.style.transition = 'none';
                isHeroBurstSpinning = false;
            }, 660);
        }

        function nextHeroSlide() { updateHeroSlide(heroIndex + 1, 1); }
        function prevHeroSlide() { updateHeroSlide(heroIndex - 1, -1); }

        function orderHeroPizza() {
            const slide = HERO_SLIDES[heroIndex];
            const pizzaObj = PIZZAS_LIST.find(p => p.name === slide.pizzaName) || PIZZAS_LIST[0];
            openPizzaCustomizer(pizzaObj);
        }

        // 6. RENDERIZADO DE PROMOCIONES Y MENÚ
        function formatCOP(val) {
            return '$' + val.toLocaleString('es-CO');
        }

        function renderPromotions() {
            const grid = document.getElementById('promos-grid');
            if (!grid) return;
            grid.innerHTML = PROMOS_LIST.map((promo, idx) => `
                <div class="bg-[#F8F7F3] rounded-3xl p-6 border-2 border-[#F2B705]/50 shadow-sm hover:shadow-xl transition-all flex flex-col items-center text-center justify-between gap-4 group reveal">
                    <div class="w-full flex flex-col items-center">
                        <span class="font-mono text-[10px] font-bold uppercase px-3 py-1 rounded-full mb-3 ${idx % 2 === 0 ? 'bg-[#F20707]/15 text-[#F20707]' : 'bg-[#F2B705]/30 text-[#1A1412]'}">
                            ${promo.badge}
                        </span>
                        <div class="w-full aspect-video mb-4 rounded-2xl overflow-hidden border border-[#F2B705]/50 bg-[#F2B705]/15">
                            <img src="${promo.img}" alt="${promo.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                        </div>
                        <h3 class="font-display font-extrabold text-xl text-[#1A1412] mb-2">${promo.name}</h3>
                        <p class="text-sm text-[#1A1412]/80 leading-relaxed">${promo.desc}</p>
                    </div>
                    <div class="w-full pt-4 border-t border-[#F2B705]/45 space-y-3">
                        <span class="block font-display font-extrabold text-2xl text-[#F20707]">${formatCOP(promo.price)}</span>
                        <button onclick="openPromoCustomizer('${promo.id}')" class="btn-mario w-full bg-[#F20707] hover:bg-[#F2B705] hover:text-[#1A1412] text-[#F8F7F3] px-4 py-3 rounded-xl font-display font-bold text-xs flex items-center justify-center gap-1.5">
                            <i class="fa-solid fa-plus"></i>
                            <span>Elegir</span>
                        </button>
                    </div>
                </div>
            `).join('');
        }

        function syncCategoryTabUI(cat) {
            currentCategory = cat;
            document.querySelectorAll('.cat-tab').forEach(btn => {
                if (btn.dataset.cat === cat) {
                    btn.classList.add('bg-[#F20707]', 'text-[#F8F7F3]', 'shadow-md');
                    btn.classList.remove('bg-[#F8F7F3]', 'text-[#1A1412]', 'border', 'border-[#F2B705]/60');
                } else {
                    btn.classList.remove('bg-[#F20707]', 'text-[#F8F7F3]', 'shadow-md');
                    btn.classList.add('bg-[#F8F7F3]', 'text-[#1A1412]', 'border', 'border-[#F2B705]/60');
                }
            });

            const sizeBanner = document.getElementById('size-banner');
            if (sizeBanner) {
                sizeBanner.style.display = (cat === 'pizzas') ? 'flex' : 'none';
            }
        }

        function setMenuCategory(cat) {
            syncCategoryTabUI(cat);
            renderMenuGrid();
        }

        // Escapa texto del cliente antes de insertarlo con innerHTML (evita que se interprete como HTML)
        function escapeHTML(value) {
            return String(value ?? '').replace(/[&<>"']/g, ch => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            }[ch]));
        }

        // Normaliza texto para buscar sin distinguir mayúsculas ni tildes (jamon = Jamón)
        function normalizeSearchText(text) {
            return String(text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        }

        function getFilteredItemsByCategory(cat, query) {
            if (!query) {
                if (cat === 'pizzas') return PIZZAS_LIST;
                if (cat === 'promos') return PROMOS_LIST;
                return OTHER_MENU_ITEMS[cat] || [];
            }

            if (cat === 'pizzas') {
                return PIZZAS_LIST.filter(p =>
                    normalizeSearchText(p.name).includes(query) ||
                    p.ingredients.some(i => normalizeSearchText(i).includes(query))
                );
            }

            if (cat === 'promos') {
                return PROMOS_LIST.filter(promo =>
                    normalizeSearchText(promo.name).includes(query) ||
                    normalizeSearchText(promo.desc).includes(query) ||
                    normalizeSearchText(promo.tag).includes(query) ||
                    normalizeSearchText(promo.badge).includes(query)
                );
            }

            const items = OTHER_MENU_ITEMS[cat] || [];
            return items.filter(item =>
                normalizeSearchText(item.name).includes(query) ||
                normalizeSearchText(item.desc).includes(query)
            );
        }

        function filterMenu() {
            const query = normalizeSearchText((document.getElementById('menu-search')?.value || '').trim());

            if (query) {
                const currentMatches = getFilteredItemsByCategory(currentCategory, query);
                if (currentMatches.length === 0) {
                    const searchOrder = ['pizzas', 'promos', 'entradas', 'pastas', 'bebidas'];
                    const foundCat = searchOrder.find(cat => getFilteredItemsByCategory(cat, query).length > 0);
                    if (foundCat && foundCat !== currentCategory) {
                        syncCategoryTabUI(foundCat);
                    }
                }
            }

            renderMenuGrid();
        }

        function renderMenuGrid() {
            const grid = document.getElementById('menu-items-grid');
            if (!grid) return;
            const rawQuery = (document.getElementById('menu-search')?.value || '').trim();
            const query = normalizeSearchText(rawQuery);
            const filtered = getFilteredItemsByCategory(currentCategory, query);

            if (filtered.length === 0) {
                grid.innerHTML = `
                    <div class="col-span-full text-center py-12 bg-[#F8F7F3] rounded-3xl border-2 border-dashed border-[#F2B705]">
                        <i class="fa-solid fa-magnifying-glass text-3xl text-[#F20707] mb-3"></i>
                        <p class="font-display font-bold text-base text-[#1A1412]">No encontramos resultados para "${escapeHTML(rawQuery)}"</p>
                        <p class="text-xs text-[#1A1412]/70 mt-1">Prueba buscando otro sabor, ingrediente, pasta, promoción o bebida.</p>
                        <button onclick="document.getElementById('menu-search').value=''; filterMenu();" class="mt-4 px-4 py-2 rounded-xl bg-[#F2B705] text-[#1A1412] font-display font-bold text-xs hover:bg-[#F20707] hover:text-[#F8F7F3] transition-colors">
                            Limpiar búsqueda
                        </button>
                    </div>
                `;
                return;
            }

            if (currentCategory === 'pizzas') {
                grid.innerHTML = filtered.map(pizza => {
                    const imgSrc = PIZZA_IMAGES[pizza.name] || '';
                    const safePizzaJson = JSON.stringify(pizza).replace(/'/g, '&#39;');
                    return `
                        <div class="bg-[#F8F7F3] rounded-3xl p-6 border-2 border-[#F2B705]/50 shadow-[0_1px_2px_0_rgb(0_0_0/0.05)] hover:shadow-lg transition-all flex flex-col items-center text-center justify-between gap-4">
                            <div class="w-full flex flex-col items-center">
                                ${imgSrc ? `
                                    <div class="w-64 h-64 mx-auto mb-4 rounded-full overflow-hidden flex items-center justify-center">
                                        <img src="${imgSrc}" alt="Pizza ${pizza.name}" loading="lazy" class="w-full h-full object-contain">
                                    </div>
                                ` : ''}
                                <div class="flex items-center justify-center gap-2 mb-2">
                                    <h3 class="font-display font-extrabold text-xl text-[#1A1412]">${pizza.name}</h3>
                                    ${pizza.bestSeller ? '<span class="bg-[#F2B705]/35 text-[#1A1412] font-mono text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0">⭐ Top</span>' : ''}
                                </div>
                                <p class="text-sm text-[#1A1412]/80 leading-relaxed">${pizza.ingredients.join(', ')}</p>
                            </div>
                            <button onclick='openPizzaCustomizer(${safePizzaJson})' class="btn-mario w-full bg-[#F20707] hover:bg-[#F2B705] hover:text-[#1A1412] text-[#F8F7F3] px-4 py-3 rounded-xl font-display font-bold text-xs flex items-center justify-center gap-2">
                                <i class="fa-solid fa-cart-plus"></i>
                                <span>Agregar</span>
                            </button>
                        </div>
                    `;
                }).join('');
            } else if (currentCategory === 'promos') {
                grid.innerHTML = filtered.map(promo => `
                    <div class="bg-[#F8F7F3] rounded-3xl p-6 border-2 border-[#F2B705]/50 shadow-[0_1px_2px_0_rgb(0_0_0/0.05)] hover:shadow-lg transition-all flex flex-col items-center text-center justify-between gap-4 group">
                        <div class="w-full flex flex-col items-center">
                            <span class="bg-[#F2B705]/30 text-[#1A1412] font-mono text-[10px] font-bold px-3 py-1 rounded-full mb-3">${promo.badge}</span>
                            <div class="w-full aspect-video mb-4 rounded-2xl overflow-hidden border border-[#F2B705]/50 bg-[#F2B705]/15">
                                <img src="${promo.img}" alt="${promo.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                            </div>
                            <h3 class="font-display font-extrabold text-xl text-[#1A1412] mb-2">${promo.name}</h3>
                            <p class="text-sm text-[#1A1412]/80 leading-relaxed">${promo.desc}</p>
                        </div>
                        <div class="w-full pt-4 border-t border-[#F2B705]/45 space-y-3">
                            <span class="block font-display font-extrabold text-2xl text-[#F20707]">${formatCOP(promo.price)}</span>
                            <button onclick="openPromoCustomizer('${promo.id}')" class="btn-mario w-full bg-[#F20707] hover:bg-[#F2B705] hover:text-[#1A1412] text-[#F8F7F3] px-4 py-3 rounded-xl font-display font-bold text-xs flex items-center justify-center gap-1.5">
                                <i class="fa-solid fa-plus"></i>
                                <span>Configurar Combo</span>
                            </button>
                        </div>
                    </div>
                `).join('');
            } else {
                const itemImages = {
                    'Calzone Artesanal': 'assets/images/1.Calzone Artesanal.png',
                    'Italianmex': 'assets/images/2.Italianmex.png',
                    'Pomodoro / Crema de Tomate': 'assets/images/3.Pomodoro.png',
                    'Pie de Arequipe': 'assets/images/5.Pie de Arequipe.png',
                    'Minicook': 'assets/images/6.Minicook.png',
                    'Quesagna': 'assets/images/7.Quesagna.png',
                    'Pasta Gratinada': 'assets/images/8.Pasta Gratinada.png',
                    'Lasaña Artesanal': 'assets/images/9.Lasaña Artesana.png',
                    'Canelones': 'assets/images/12. Canelones.png',
                    'Maicitos Especiales / Pollo y Tocineta': 'assets/images/13. Maicitos.png',
                    'Pizzagna': 'assets/images/Pizzagna.png',
                    'Sodas Saborizadas': 'assets/images/16. Soda de Maracuyá.png',
                    'Limonadas': 'assets/images/17. Limonada Natural.png',
                    'Gaseosa 1.5 Litros': 'assets/images/20. Gaseosa 1.5 Litros.png',
                    'Cerveza Artesanal / Importada': 'assets/images/22. Cerveza.png',
                    'Milo Caliente': 'assets/images/24. Milo caliente.png',
                    'Milo Frío': 'assets/images/25. Milo frio.png',
                    'Cerveza en Lata': 'assets/images/Lata cerveza.png',
                    'Gaseosa Personal / Soda / Fuze Tea': 'assets/images/26. Botella personal.png',
                    'Agua Natural / Con Gas / Mini': 'assets/images/27. Agua Natural.png',
                    'Jugos Naturales en Agua': 'assets/images/28. Jugo natural.png',
                    'Jugos Naturales en Leche': 'assets/images/29. Jugo natural en leche.png'
                };

                grid.innerHTML = filtered.map(item => {
                    const imgSrc = itemImages[item.name] || '';
                    return `
                        <div class="bg-[#F8F7F3] rounded-3xl p-6 border-2 border-[#F2B705]/50 shadow-[0_1px_2px_0_rgb(0_0_0/0.05)] hover:shadow-lg transition-all flex flex-col items-center text-center justify-between gap-4">
                            <div class="w-full flex flex-col items-center">
                                ${imgSrc ? `
                                    <div class="w-64 h-64 mx-auto mb-4 flex items-center justify-center">
                                        <img src="${imgSrc}" alt="${item.name}" loading="lazy" class="w-full h-full object-contain">
                                    </div>
                                ` : ''}
                                <h3 class="font-display font-extrabold text-xl text-[#1A1412] mb-2">${item.name}</h3>
                                <p class="text-sm text-[#1A1412]/80 leading-relaxed">${item.desc}</p>
                            </div>
                            <div class="w-full pt-4 border-t border-[#F2B705]/45 space-y-3">
                                <span class="block font-display font-extrabold text-2xl text-[#F20707]">${formatCOP(item.price)}</span>
                                <button onclick="${item.name === 'Limonadas' ? `openLimonadaCustomizer(${item.price})` : item.name === 'Sodas Saborizadas' ? `openSodaCustomizer(${item.price})` : item.name === 'Jugos Naturales en Leche' ? `openJugoCustomizer('en Leche', ${item.price})` : item.name === 'Jugos Naturales en Agua' ? `openJugoCustomizer('en Agua', ${item.price})` : item.name === 'Gaseosa 1.5 Litros' ? `openGaseosaCustomizer('1.5 Litros', ${item.price})` : item.name === 'Gaseosa Personal / Soda / Fuze Tea' ? `openGaseosaCustomizer('Personal', ${item.price})` : item.name === 'Agua Natural / Con Gas / Mini' ? `openAguaCustomizer(${item.price})` : item.name === 'Cerveza Artesanal / Importada' ? `openCervezaCustomizer('importada', ${item.price})` : item.name === 'Cerveza en Lata' ? `openCervezaCustomizer('lata', ${item.price})` : (currentCategory === 'entradas' || currentCategory === 'pastas') ? `openDishCustomizer('${currentCategory}', '${item.name.replace(/'/g, "\\'")}', ${item.price}, '${item.desc.replace(/'/g, "\\'")}', ${JSON.stringify(item.ingredients || []).replace(/"/g, '&quot;')})` : `addSimpleItemToCart('${item.name.replace(/'/g, "\\'")}', ${item.price})`}" class="btn-mario w-full bg-[#F20707] hover:bg-[#F2B705] hover:text-[#1A1412] text-[#F8F7F3] px-4 py-3 rounded-xl font-display font-bold text-xs flex items-center justify-center gap-1.5">
                                    <i class="fa-solid fa-plus"></i>
                                    <span>Agregar</span>
                                </button>
                            </div>
                        </div>
                    `;
                }).join('');
            }
        }

        // 7. PERSONALIZADOR DE PIZZAS, ENTRADAS, PASTAS, PROMOS Y BEBIDAS (MODAL)
        const EXTRA_INGREDIENTS = [
            { name: 'Doble Queso Mozzarella', price: 6500 },
            { name: 'Peperoni', price: 6000 },
            { name: 'Tocineta Ahumada', price: 6000 },
            { name: 'Pollo Desmechado', price: 5500 },
            { name: 'Champiñones', price: 5000 },
            { name: 'Jamón Premium', price: 5000 },
            { name: 'Maíz Tierno', price: 4000 },
            { name: 'Jalapeño', price: 4000 },
            { name: 'Cebolla Fresca', price: 3500 },
            { name: 'Pimentón', price: 3500 },
            { name: 'Tomate Fresco', price: 3500 }
        ];

        function ensureExtraIngredientsSection() {
            const halfSection = document.getElementById('modal-half-section');
            if (!halfSection || !halfSection.parentElement) return null;

            let extraSection = document.getElementById('modal-extra-section');
            if (!extraSection) {
                extraSection = document.createElement('div');
                extraSection.id = 'modal-extra-section';
                extraSection.className = 'hidden bg-[#F2B705]/20 p-4 rounded-2xl border border-[#F2B705]';
                extraSection.innerHTML = `
                    <div class="flex items-center justify-between gap-2">
                        <label for="toggle-extra-ingredients" class="font-display font-bold text-sm text-[#1A1412] cursor-pointer flex items-center gap-2">
                            <i class="fa-solid fa-circle-plus text-[#F20707]"></i>
                            <span>¿Deseas adicionar ingredientes?</span>
                        </label>
                        <input type="checkbox" id="toggle-extra-ingredients" onchange="toggleExtraIngredientsBox()" class="w-5 h-5 accent-[#F20707] rounded cursor-pointer">
                    </div>
                    <div id="extra-ingredients-wrapper" class="hidden mt-3">
                        <div id="modal-extra-chips" class="flex flex-wrap gap-2"></div>
                    </div>
                `;
                halfSection.insertAdjacentElement('afterend', extraSection);
            }
            return extraSection;
        }

        function renderExtraIngredientChips() {
            const container = document.getElementById('modal-extra-chips');
            if (!container || !currentModalProduct) return;

            const addedList = currentModalProduct.addedIngredients || [];
            container.innerHTML = EXTRA_INGREDIENTS.map(ext => {
                const isAdded = addedList.some(a => a.name === ext.name);
                const safeName = ext.name.replace(/'/g, "\\'");
                return `
                    <button type="button" onclick="toggleAddIngredient(this, '${safeName}', ${ext.price})" class="px-3 py-1.5 rounded-full border-2 ${isAdded ? 'bg-[#F20707] text-[#F8F7F3] border-[#F20707]' : 'border-[#F2B705]/60 bg-[#F8F7F3] text-[#1A1412]'} text-xs font-medium hover:border-[#F20707] transition-all">
                        <i class="fa-solid fa-plus mr-1 ${isAdded ? 'text-[#F8F7F3]' : 'text-[#F20707]'}"></i>${ext.name} (+${formatCOP(ext.price)})
                    </button>
                `;
            }).join('');
        }

        function toggleExtraIngredientsBox() {
            const checked = Boolean(document.getElementById('toggle-extra-ingredients')?.checked);
            const wrapper = document.getElementById('extra-ingredients-wrapper');
            if (wrapper) {
                wrapper.classList.toggle('hidden', !checked);
            }
            if (!checked && currentModalProduct) {
                currentModalProduct.addedIngredients = [];
                renderExtraIngredientChips();
                updateModalPrice();
            }
        }

        function toggleAddIngredient(btn, name, price) {
            if (!currentModalProduct) return;
            if (!Array.isArray(currentModalProduct.addedIngredients)) {
                currentModalProduct.addedIngredients = [];
            }

            const idx = currentModalProduct.addedIngredients.findIndex(i => i.name === name);
            if (idx === -1) {
                currentModalProduct.addedIngredients.push({ name, price });
            } else {
                currentModalProduct.addedIngredients.splice(idx, 1);
            }

            renderExtraIngredientChips();
            updateModalPrice();
        }

        function applyModalTheme(isPizza, optionsLabel = '1. ELIGE TU OPCIÓN', notesPlaceholder = 'Ej: Sin hielo, poco dulce...') {
            const modalBox = document.querySelector('#customizer-modal > div');
            const headerEl = modalBox?.firstElementChild;
            const badgeEl = document.getElementById('modal-item-badge');
            const titleEl = document.getElementById('modal-item-title');
            const closeBtn = headerEl?.querySelector('button');
            const sizeLabel = document.querySelector('#modal-size-section > label');
            const notesLabel = document.querySelector('#modal-notes')?.previousElementSibling;
            const notesInput = document.getElementById('modal-notes');

            if (sizeLabel) {
                sizeLabel.textContent = isPizza
                    ? '1. Elige el tamaño (Borde relleno incluido)'
                    : optionsLabel;
            }
            if (notesLabel) {
                notesLabel.textContent = isPizza
                    ? 'Observaciones para cocina'
                    : 'Observaciones';
            }
            if (notesInput) {
                notesInput.placeholder = isPizza
                    ? 'Ej: Bien doradita, salsa BBQ aparte...'
                    : notesPlaceholder;
            }

            if (!headerEl || !badgeEl || !titleEl || !closeBtn) return;

            headerEl.className = 'bg-[#F2B705]/25 text-[#1A1412] px-6 py-5 flex items-center justify-between border-b border-[#F2B705]/60';
            badgeEl.className = 'font-mono text-[11px] uppercase tracking-wider text-[#F20707] font-bold';
            titleEl.className = 'font-display font-extrabold text-2xl text-[#1A1412]';
            closeBtn.className = 'w-9 h-9 rounded-full bg-[#F20707] hover:bg-[#F2B705] hover:text-[#1A1412] flex items-center justify-center text-[#F8F7F3] transition-colors shadow-sm';
        }

        const DISH_INGREDIENTS = {
            'Calzone Artesanal': ['Queso mozzarella', 'Salsa pomodoro', 'Jamón', 'Champiñones'],
            'Italianmex': ['Queso gratinado', 'Maíz tierno', 'Jalapeño', 'Salsa de la casa'],
            'Pomodoro / Crema de Tomate': ['Salsa pomodoro', 'Albahaca', 'Orégano', 'Queso'],
            'Pie de Arequipe': ['Arequipe', 'Masa horneada'],
            'Minicook': ['Masa horneada', 'Glaseado'],
            'Quesagna': ['Queso gratinado', 'Salsa base', 'Proteína'],
            'Pasta Gratinada': ['Queso gratinado', 'Salsa base', 'Proteína'],
            'Lasaña Artesanal': ['Queso gratinado', 'Salsa base', 'Pasta fresca'],
            'Maicitos Especiales / Pollo y Tocineta': ['Maíz tierno', 'Pollo', 'Tocineta ahumada', 'Salchicha grill', 'Queso gratinado'],
            'Canelones': ['Queso gratinado', 'Salsa base', 'Relleno'],
            'Pizzagna': ['Queso gratinado', 'Salsa pomodoro', 'Pasta y masa']
        };

        function getDishIngredientsList(name, explicitIngredients) {
            if (Array.isArray(explicitIngredients) && explicitIngredients.length > 0) {
                return explicitIngredients;
            }
            if (DISH_INGREDIENTS[name] && DISH_INGREDIENTS[name].length > 0) {
                return DISH_INGREDIENTS[name];
            }
            return ['Queso gratinado', 'Salsa de la casa'];
        }

        function renderPizzaIngredientChips() {
            const container = document.getElementById('modal-ingredients-chips');
            if (!container || !currentModalProduct) return;

            if (currentModalProduct.type === 'dish') {
                const ingredients = currentModalProduct.ingredients || [];
                const removedList = currentModalProduct.removedIngredients || [];
                container.className = 'flex flex-wrap gap-2';
                container.innerHTML = ingredients.map(ing => {
                    const isRemoved = removedList.includes(ing);
                    const safeIng = ing.replace(/'/g, "\\'");
                    return `
                        <button type="button" onclick="toggleRemoveIngredient(this, '${safeIng}', 1)" class="px-3 py-1.5 rounded-full border-2 ${isRemoved ? 'bg-[#F20707] text-[#F8F7F3] border-[#F20707]' : 'border-[#F2B705]/60 bg-[#F8F7F3] text-[#1A1412]'} text-xs font-medium hover:border-[#F20707] transition-all">
                            <i class="fa-solid fa-xmark text-[#F20707] mr-1 ${isRemoved ? '' : 'hidden'}"></i> Sin ${ing}
                        </button>
                    `;
                }).join('');
                return;
            }

            if (currentModalProduct.type !== 'pizza') return;

            const isHalf = Boolean(document.getElementById('toggle-second-flavor')?.checked);
            const secondName = isHalf ? (document.getElementById('second-flavor-select')?.value || '') : '';
            const secondPizza = isHalf ? PIZZAS_LIST.find(p => p.name === secondName) : null;

            const renderChip = (ing, halfKey) => {
                const list = halfKey === 1
                    ? currentModalProduct.removedIngredients
                    : currentModalProduct.removedIngredientsSecond;
                const isRemoved = list.includes(ing);
                const safeIng = ing.replace(/'/g, "\\'");

                return `
                    <button type="button" onclick="toggleRemoveIngredient(this, '${safeIng}', ${halfKey})" class="px-3 py-1.5 rounded-full border-2 ${isRemoved ? 'bg-[#F20707] text-[#F8F7F3] border-[#F20707]' : 'border-[#F2B705]/60 bg-[#F8F7F3] text-[#1A1412]'} text-xs font-medium hover:border-[#F20707] transition-all">
                        <i class="fa-solid fa-xmark text-[#F20707] mr-1 ${isRemoved ? '' : 'hidden'}"></i> Sin ${ing}
                    </button>
                `;
            };

            if (!isHalf || !secondPizza) {
                container.className = 'flex flex-wrap gap-2';
                container.innerHTML = currentModalProduct.ingredients
                    .map(ing => renderChip(ing, 1))
                    .join('');
                return;
            }

            container.className = 'w-full space-y-3';
            container.innerHTML = `
                <div class="bg-[#F8F7F3] p-3 rounded-2xl border border-[#F2B705]/60 space-y-2">
                    <span class="block font-mono text-[11px] font-bold uppercase text-[#F20707]">Mitad ${currentModalProduct.name}</span>
                    <div class="flex flex-wrap gap-2">
                        ${currentModalProduct.ingredients.map(ing => renderChip(ing, 1)).join('')}
                    </div>
                </div>
                <div class="bg-[#F8F7F3] p-3 rounded-2xl border border-[#F2B705]/60 space-y-2">
                    <span class="block font-mono text-[11px] font-bold uppercase text-[#F20707]">Mitad ${secondPizza.name}</span>
                    <div class="flex flex-wrap gap-2">
                        ${secondPizza.ingredients.map(ing => renderChip(ing, 2)).join('')}
                    </div>
                </div>
            `;
        }

        function openPizzaCustomizer(pizza) {
            applyModalTheme(true);
            ensureExtraIngredientsSection();

            currentModalProduct = {
                type: 'pizza',
                name: pizza.name,
                ingredients: pizza.ingredients,
                selectedSize: PIZZA_SIZES[1], // Small por defecto
                secondFlavor: '',
                removedIngredients: [],
                removedIngredientsSecond: [],
                addedIngredients: []
            };

            document.getElementById('modal-item-badge').textContent = 'Pizza Artesanal • Borde Relleno';
            document.getElementById('modal-item-title').textContent = pizza.name;
            document.getElementById('modal-item-desc').textContent = 'Ingredientes: ' + pizza.ingredients.join(', ') + '.';
            
            document.getElementById('modal-size-section').classList.remove('hidden');
            document.getElementById('modal-half-section').classList.remove('hidden');
            document.getElementById('modal-extra-section')?.classList.remove('hidden');
            document.getElementById('modal-remove-section').classList.remove('hidden');

            document.getElementById('toggle-second-flavor').checked = false;
            document.getElementById('second-flavor-wrapper').classList.add('hidden');

            const extraToggle = document.getElementById('toggle-extra-ingredients');
            if (extraToggle) extraToggle.checked = false;
            document.getElementById('extra-ingredients-wrapper')?.classList.add('hidden');
            renderExtraIngredientChips();

            document.getElementById('modal-notes').value = '';

            // Renderizar tamaños
            document.getElementById('modal-sizes-grid').innerHTML = PIZZA_SIZES.map((sz, idx) => `
                <label class="cursor-pointer">
                    <input type="radio" name="pizza-size" value="${sz.id}" ${idx === 1 ? 'checked' : ''} onchange="selectPizzaSize('${sz.id}')" class="peer hidden">
                    <div class="p-3 rounded-2xl border-2 border-[#F2B705]/50 bg-[#F8F7F3] peer-checked:border-[#F20707] peer-checked:bg-[#F20707]/10 transition-all">
                        <span class="block font-display font-bold text-xs text-[#1A1412]">${sz.name}</span>
                        <span class="block font-mono text-[10px] text-[#1A1412]/65">${sz.slices}</span>
                        <span class="block font-display font-extrabold text-sm text-[#F20707] mt-1">${formatCOP(sz.price)}</span>
                    </div>
                </label>
            `).join('');

            // Llenar selector de 2do sabor
            const otherPizzas = PIZZAS_LIST.filter(p => p.name !== pizza.name);
            document.getElementById('second-flavor-select').innerHTML = otherPizzas.map(p => `<option value="${p.name}">Mitad ${p.name}</option>`).join('');

            // Chips para retirar ingredientes
            renderPizzaIngredientChips();

            updateModalPrice();
            const modal = document.getElementById('customizer-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function openDishCustomizer(category, name, price, desc, explicitIngredients = []) {
            applyModalTheme(false, '1. RESUMEN DEL PLATO', 'Ej: Bien gratinado, sin salsa aparte...');
            ensureExtraIngredientsSection();

            const isPasta = category === 'pastas';
            const ingredients = getDishIngredientsList(name, explicitIngredients);

            currentModalProduct = {
                type: 'dish',
                category,
                name,
                ingredients,
                basePrice: price,
                removedIngredients: [],
                addedIngredients: []
            };

            document.getElementById('modal-item-badge').textContent = isPasta ? 'Pastas, Lasañas & Maicitos' : 'Entradas & Calzone';
            document.getElementById('modal-item-title').textContent = name;
            document.getElementById('modal-item-desc').textContent = desc;

            document.getElementById('modal-size-section').classList.add('hidden');
            document.getElementById('modal-half-section').classList.add('hidden');
            document.getElementById('modal-extra-section')?.classList.remove('hidden');
            document.getElementById('modal-remove-section').classList.remove('hidden');

            const extraToggle = document.getElementById('toggle-extra-ingredients');
            if (extraToggle) extraToggle.checked = false;
            document.getElementById('extra-ingredients-wrapper')?.classList.add('hidden');
            renderExtraIngredientChips();

            renderPizzaIngredientChips();

            document.getElementById('modal-notes').value = '';

            updateModalPrice();
            const modal = document.getElementById('customizer-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        const PROMO_CONFIGS = {
            'promo-1': {
                pizzaSizeLabel: 'Pizza Small (25 cm)',
                drinks: [
                    { label: 'Gaseosa Personal 1', options: ['Coca-Cola', 'Premio', 'Fanta Naranja', 'Sprite', 'Soda', 'Fuze Tea'] },
                    { label: 'Gaseosa Personal 2', options: ['Coca-Cola', 'Premio', 'Fanta Naranja', 'Sprite', 'Soda', 'Fuze Tea'] }
                ],
                sideDish: null
            },
            'promo-2': {
                pizzaSizeLabel: 'Pizza Grande (45 cm)',
                drinks: [
                    { label: 'Gaseosa 1.5 Litros', options: ['Coca-Cola', 'Premio', 'Fanta Naranja', 'Sprite', 'Soda', 'Fuze Tea'] }
                ],
                sideDish: null
            },
            'promo-3': {
                pizzaSizeLabel: 'Pizza Medium (35 cm)',
                drinks: [
                    { label: 'Gaseosa Personal 1', options: ['Coca-Cola', 'Premio', 'Fanta Naranja', 'Sprite', 'Soda', 'Fuze Tea'] },
                    { label: 'Gaseosa Personal 2', options: ['Coca-Cola', 'Premio', 'Fanta Naranja', 'Sprite', 'Soda', 'Fuze Tea'] }
                ],
                sideDish: {
                    name: 'Pasta Gratinada',
                    ingredients: getDishIngredientsList('Pasta Gratinada')
                }
            },
            'promo-4': {
                pizzaSizeLabel: 'Pizza Mega Grande (50 cm)',
                drinks: [
                    { label: 'Gaseosa 1.5 Litros', options: ['Coca-Cola', 'Premio', 'Fanta Naranja', 'Sprite', 'Soda', 'Fuze Tea'] }
                ],
                sideDish: {
                    name: 'Maicitos con pollo y tocineta',
                    ingredients: getDishIngredientsList('Maicitos Especiales / Pollo y Tocineta')
                }
            }
        };

        function getPromoState(promoId) {
            const cfg = PROMO_CONFIGS[promoId] || PROMO_CONFIGS['promo-1'];
            const firstPizza = PIZZAS_LIST[0];
            const secondCandidate = PIZZAS_LIST.find(p => p.name !== firstPizza.name) || firstPizza;

            return {
                type: 'promo',
                promoId,
                name: PROMOS_LIST.find(p => p.id === promoId)?.name || 'Promoción',
                basePrice: PROMOS_LIST.find(p => p.id === promoId)?.price || 0,
                pizzaSizeLabel: cfg.pizzaSizeLabel,
                pizzaFlavor: firstPizza.name,
                halfEnabled: false,
                secondFlavor: secondCandidate.name,
                pizzaRemoved: [],
                pizzaRemovedSecond: [],
                pizzaAdded: [],
                pizzaExtraOpen: false,
                drinks: cfg.drinks.map(d => ({
                    label: d.label,
                    options: d.options,
                    choice: d.options[0]
                })),
                sideDish: cfg.sideDish ? {
                    name: cfg.sideDish.name,
                    ingredients: cfg.sideDish.ingredients,
                    removed: [],
                    added: [],
                    extraOpen: false
                } : null
            };
        }

        function renderPromoExtraChipsHtml(selectedList, scopeKey) {
            return EXTRA_INGREDIENTS.map(ext => {
                const isAdded = (selectedList || []).some(a => a.name === ext.name);
                const safeName = ext.name.replace(/'/g, "\\'");
                return `
                    <button type="button" onclick="togglePromoAddIngredient('${scopeKey}', '${safeName}', ${ext.price})" class="px-3 py-1.5 rounded-full border-2 ${isAdded ? 'bg-[#F20707] text-[#F8F7F3] border-[#F20707]' : 'border-[#F2B705]/60 bg-[#F8F7F3] text-[#1A1412]'} text-xs font-medium hover:border-[#F20707] transition-all">
                        <i class="fa-solid fa-plus mr-1 ${isAdded ? 'text-[#F8F7F3]' : 'text-[#F20707]'}"></i>${ext.name} (+${formatCOP(ext.price)})
                    </button>
                `;
            }).join('');
        }

        function renderPromoRemoveChipsHtml(ingredients, removedList, scopeKey) {
            return (ingredients || []).map(ing => {
                const isRemoved = (removedList || []).includes(ing);
                const safeIng = ing.replace(/'/g, "\\'");
                return `
                    <button type="button" onclick="togglePromoRemoveIngredient('${scopeKey}', '${safeIng}')" class="px-3 py-1.5 rounded-full border-2 ${isRemoved ? 'bg-[#F20707] text-[#F8F7F3] border-[#F20707]' : 'border-[#F2B705]/60 bg-[#F8F7F3] text-[#1A1412]'} text-xs font-medium hover:border-[#F20707] transition-all">
                        <i class="fa-solid fa-xmark text-[#F20707] mr-1 ${isRemoved ? '' : 'hidden'}"></i> Sin ${ing}
                    </button>
                `;
            }).join('');
        }

        function renderPromoCustomizerBody() {
            const state = currentModalProduct;
            if (!state || state.type !== 'promo') return;

            const primaryPizza = PIZZAS_LIST.find(p => p.name === state.pizzaFlavor) || PIZZAS_LIST[0];
            const secondCandidates = PIZZAS_LIST.filter(p => p.name !== primaryPizza.name);
            const secondPizza = state.halfEnabled
                ? (PIZZAS_LIST.find(p => p.name === state.secondFlavor) || secondCandidates[0])
                : null;

            const pizzaRemoveHtml = (state.halfEnabled && secondPizza)
                ? `
                    <div class="w-full space-y-2.5">
                        <div class="bg-[#F8F7F3] p-3 rounded-2xl border border-[#F2B705]/60 space-y-2">
                            <span class="block font-mono text-[11px] font-bold uppercase text-[#F20707]">Mitad ${primaryPizza.name}</span>
                            <div class="flex flex-wrap gap-2">${renderPromoRemoveChipsHtml(primaryPizza.ingredients, state.pizzaRemoved, 'pizza1')}</div>
                        </div>
                        <div class="bg-[#F8F7F3] p-3 rounded-2xl border border-[#F2B705]/60 space-y-2">
                            <span class="block font-mono text-[11px] font-bold uppercase text-[#F20707]">Mitad ${secondPizza.name}</span>
                            <div class="flex flex-wrap gap-2">${renderPromoRemoveChipsHtml(secondPizza.ingredients, state.pizzaRemovedSecond, 'pizza2')}</div>
                        </div>
                    </div>
                `
                : `<div class="flex flex-wrap gap-2">${renderPromoRemoveChipsHtml(primaryPizza.ingredients, state.pizzaRemoved, 'pizza1')}</div>`;

            const drinksHtml = state.drinks.map((dr, idx) => `
                <div class="bg-[#F8F7F3] p-3 rounded-2xl border border-[#F2B705]/60 space-y-1.5">
                    <label class="block font-mono text-[11px] font-bold uppercase text-[#1A1412]">${dr.label}</label>
                    <select onchange="onPromoDrinkChange(${idx}, this.value)" class="w-full px-3 py-2 rounded-xl bg-[#F8F7F3] border-2 border-[#F2B705] text-xs font-bold text-[#1A1412] focus:outline-none focus:border-[#F20707]">
                        ${dr.options.map(opt => `<option value="${opt}" ${opt === dr.choice ? 'selected' : ''}>${opt}</option>`).join('')}
                    </select>
                </div>
            `).join('');

            const sideDishHtml = state.sideDish ? `
                <div class="bg-[#F8F7F3] p-4 rounded-2xl border-2 border-[#F2B705]/70 space-y-3">
                    <div class="flex items-center justify-between gap-2 border-b border-[#F2B705]/40 pb-2">
                        <span class="font-display font-extrabold text-sm text-[#1A1412]">${state.sideDish.name}</span>
                        <span class="font-mono text-[10px] uppercase font-bold text-[#F20707]">Incluido en el combo</span>
                    </div>

                    <div class="bg-[#F2B705]/20 p-3.5 rounded-2xl border border-[#F2B705]">
                        <div class="flex items-center justify-between gap-2">
                            <label for="promo-side-extra-toggle" class="font-display font-bold text-xs text-[#1A1412] cursor-pointer flex items-center gap-2">
                                <i class="fa-solid fa-circle-plus text-[#F20707]"></i>
                                <span>¿Deseas adicionar ingredientes a ${state.sideDish.name}?</span>
                            </label>
                            <input type="checkbox" id="promo-side-extra-toggle" ${state.sideDish.extraOpen ? 'checked' : ''} onchange="togglePromoExtraBox('side', this.checked)" class="w-4 h-4 accent-[#F20707] rounded cursor-pointer">
                        </div>
                        <div id="promo-side-extra-wrap" class="${state.sideDish.extraOpen ? '' : 'hidden'} mt-3">
                            <div class="flex flex-wrap gap-2">${renderPromoExtraChipsHtml(state.sideDish.added, 'side')}</div>
                        </div>
                    </div>

                    <div>
                        <label class="block font-display font-bold text-xs uppercase text-[#1A1412] mb-2">¿Deseas retirar algún ingrediente?</label>
                        <div class="flex flex-wrap gap-2">${renderPromoRemoveChipsHtml(state.sideDish.ingredients, state.sideDish.removed, 'side')}</div>
                    </div>
                </div>
            ` : '';

            document.getElementById('modal-sizes-grid').innerHTML = `
                <div class="col-span-full space-y-4">
                    <!-- Bloque Pizza del Combo (Tamaño ya fijado en la promo) -->
                    <div class="bg-[#F8F7F3] p-4 rounded-2xl border-2 border-[#F2B705]/70 space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2B705]/40 pb-2">
                            <span class="font-display font-extrabold text-sm text-[#1A1412]">Sabor de Pizza</span>
                            <span class="font-mono text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F2B705]/30 text-[#1A1412]">${state.pizzaSizeLabel}</span>
                        </div>

                        <div>
                            <label class="block font-mono text-[11px] font-bold uppercase text-[#1A1412]/80 mb-1">1er sabor:</label>
                            <select onchange="onPromoPizzaFlavorChange(this.value)" class="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border-2 border-[#F2B705] text-sm font-bold text-[#1A1412] focus:outline-none focus:border-[#F20707]">
                                ${PIZZAS_LIST.map(p => `<option value="${p.name}" ${p.name === primaryPizza.name ? 'selected' : ''}>${p.name} (${p.ingredients.slice(0,3).join(', ')})</option>`).join('')}
                            </select>
                        </div>

                        <div class="bg-[#F2B705]/20 p-3.5 rounded-2xl border border-[#F2B705]">
                            <div class="flex items-center justify-between gap-2">
                                <label for="promo-half-toggle" class="font-display font-bold text-xs text-[#1A1412] cursor-pointer flex items-center gap-2">
                                    <i class="fa-solid fa-circle-half-stroke text-[#F20707]"></i>
                                    <span>¿Combinar con un 2do sabor? (Mitad y Mitad)</span>
                                </label>
                                <input type="checkbox" id="promo-half-toggle" ${state.halfEnabled ? 'checked' : ''} onchange="onPromoHalfToggle(this.checked)" class="w-4 h-4 accent-[#F20707] rounded cursor-pointer">
                            </div>
                            <div class="${state.halfEnabled ? '' : 'hidden'} mt-2.5">
                                <select onchange="onPromoSecondFlavorChange(this.value)" class="w-full px-3 py-2 rounded-xl bg-[#F8F7F3] border-2 border-[#F2B705] text-xs font-bold text-[#1A1412] focus:outline-none focus:border-[#F20707]">
                                    ${secondCandidates.map(p => `<option value="${p.name}" ${p.name === (secondPizza?.name || '') ? 'selected' : ''}>Mitad ${p.name}</option>`).join('')}
                                </select>
                            </div>
                        </div>

                        <div class="bg-[#F2B705]/20 p-3.5 rounded-2xl border border-[#F2B705]">
                            <div class="flex items-center justify-between gap-2">
                                <label for="promo-pizza-extra-toggle" class="font-display font-bold text-xs text-[#1A1412] cursor-pointer flex items-center gap-2">
                                    <i class="fa-solid fa-circle-plus text-[#F20707]"></i>
                                    <span>¿Deseas adicionar ingredientes?</span>
                                </label>
                                <input type="checkbox" id="promo-pizza-extra-toggle" ${state.pizzaExtraOpen ? 'checked' : ''} onchange="togglePromoExtraBox('pizza', this.checked)" class="w-4 h-4 accent-[#F20707] rounded cursor-pointer">
                            </div>
                            <div id="promo-pizza-extra-wrap" class="${state.pizzaExtraOpen ? '' : 'hidden'} mt-3">
                                <div class="flex flex-wrap gap-2">${renderPromoExtraChipsHtml(state.pizzaAdded, 'pizza')}</div>
                            </div>
                        </div>

                        <div>
                            <label class="block font-display font-bold text-xs uppercase text-[#1A1412] mb-2">¿Deseas retirar algún ingrediente?</label>
                            ${pizzaRemoveHtml}
                        </div>
                    </div>

                    ${sideDishHtml}

                    <!-- Bebidas del Combo -->
                    <div class="space-y-2.5">
                        <label class="block font-display font-bold text-xs uppercase text-[#1A1412]">Elige el sabor o marca de tus bebidas</label>
                        <div class="grid grid-cols-1 ${state.drinks.length > 1 ? 'sm:grid-cols-2' : ''} gap-2.5">
                            ${drinksHtml}
                        </div>
                    </div>
                </div>
            `;
        }

        function onPromoPizzaFlavorChange(newFlavor) {
            if (!currentModalProduct || currentModalProduct.type !== 'promo') return;
            currentModalProduct.pizzaFlavor = newFlavor;
            currentModalProduct.pizzaRemoved = [];
            const candidates = PIZZAS_LIST.filter(p => p.name !== newFlavor);
            if (!candidates.some(p => p.name === currentModalProduct.secondFlavor)) {
                currentModalProduct.secondFlavor = candidates[0]?.name || '';
                currentModalProduct.pizzaRemovedSecond = [];
            }
            renderPromoCustomizerBody();
        }

        function onPromoHalfToggle(checked) {
            if (!currentModalProduct || currentModalProduct.type !== 'promo') return;
            currentModalProduct.halfEnabled = Boolean(checked);
            const candidates = PIZZAS_LIST.filter(p => p.name !== currentModalProduct.pizzaFlavor);
            if (currentModalProduct.halfEnabled && !candidates.some(p => p.name === currentModalProduct.secondFlavor)) {
                currentModalProduct.secondFlavor = candidates[0]?.name || '';
            }
            currentModalProduct.pizzaRemovedSecond = [];
            renderPromoCustomizerBody();
        }

        function onPromoSecondFlavorChange(newSecond) {
            if (!currentModalProduct || currentModalProduct.type !== 'promo') return;
            currentModalProduct.secondFlavor = newSecond;
            currentModalProduct.pizzaRemovedSecond = [];
            renderPromoCustomizerBody();
        }

        function togglePromoExtraBox(target, checked) {
            if (!currentModalProduct || currentModalProduct.type !== 'promo') return;
            if (target === 'pizza') {
                currentModalProduct.pizzaExtraOpen = Boolean(checked);
                if (!checked) currentModalProduct.pizzaAdded = [];
            } else if (target === 'side' && currentModalProduct.sideDish) {
                currentModalProduct.sideDish.extraOpen = Boolean(checked);
                if (!checked) currentModalProduct.sideDish.added = [];
            }
            renderPromoCustomizerBody();
            updateModalPrice();
        }

        function togglePromoAddIngredient(scopeKey, name, price) {
            if (!currentModalProduct || currentModalProduct.type !== 'promo') return;
            const list = scopeKey === 'side'
                ? currentModalProduct.sideDish?.added
                : currentModalProduct.pizzaAdded;
            if (!Array.isArray(list)) return;

            const idx = list.findIndex(i => i.name === name);
            if (idx === -1) {
                list.push({ name, price });
            } else {
                list.splice(idx, 1);
            }
            renderPromoCustomizerBody();
            updateModalPrice();
        }

        function togglePromoRemoveIngredient(scopeKey, ingredient) {
            if (!currentModalProduct || currentModalProduct.type !== 'promo') return;
            let list = null;
            if (scopeKey === 'pizza1') list = currentModalProduct.pizzaRemoved;
            else if (scopeKey === 'pizza2') list = currentModalProduct.pizzaRemovedSecond;
            else if (scopeKey === 'side') list = currentModalProduct.sideDish?.removed;
            if (!Array.isArray(list)) return;

            const idx = list.indexOf(ingredient);
            if (idx === -1) list.push(ingredient);
            else list.splice(idx, 1);
            renderPromoCustomizerBody();
        }

        function onPromoDrinkChange(drinkIdx, value) {
            if (!currentModalProduct || currentModalProduct.type !== 'promo') return;
            if (currentModalProduct.drinks[drinkIdx]) {
                currentModalProduct.drinks[drinkIdx].choice = value;
            }
        }

        function openPromoCustomizer(promoId) {
            const promo = PROMOS_LIST.find(p => p.id === promoId);
            if (!promo) return;

            applyModalTheme(false, '1. PERSONALIZA TU COMBO', 'Ej: Sin cebolla en una mitad, bien dorada...');
            document.getElementById('modal-half-section')?.classList.add('hidden');
            document.getElementById('modal-extra-section')?.classList.add('hidden');
            document.getElementById('modal-remove-section')?.classList.add('hidden');

            currentModalProduct = getPromoState(promoId);

            document.getElementById('modal-item-badge').textContent = 'Promoción Especial';
            document.getElementById('modal-item-title').textContent = promo.name;
            document.getElementById('modal-item-desc').textContent = promo.desc;

            document.getElementById('modal-size-section').classList.remove('hidden');
            renderPromoCustomizerBody();

            document.getElementById('modal-notes').value = '';

            updateModalPrice();
            const modal = document.getElementById('customizer-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function openLimonadaCustomizer(price = 11000) {
            const flavors = ['Natural', 'Cerezada', 'de Coco'];

            applyModalTheme(false, '1. ELIGE EL SABOR DE LA LIMONADA', 'Ej: Sin azúcar, con bastante hielo...');
            document.getElementById('modal-extra-section')?.classList.add('hidden');

            currentModalProduct = {
                type: 'limonada',
                name: 'Limonadas',
                basePrice: price,
                chosenFlavor: flavors[0]
            };

            document.getElementById('modal-item-badge').textContent = 'Bebida Recién Preparada';
            document.getElementById('modal-item-title').textContent = 'Limonadas';
            document.getElementById('modal-item-desc').textContent = 'Natural, cerezada o de coco recién preparada.';

            document.getElementById('modal-size-section').classList.remove('hidden');
            document.getElementById('modal-sizes-grid').innerHTML = `
                <div class="col-span-full grid grid-cols-1 sm:grid-cols-3 gap-2">
                    ${flavors.map((fl, idx) => `
                        <label class="cursor-pointer">
                            <input type="radio" name="limonada-flavor" value="${fl}" ${idx === 0 ? 'checked' : ''} onchange="currentModalProduct.chosenFlavor = this.value" class="peer hidden">
                            <div class="p-3 rounded-2xl border-2 border-[#F2B705]/50 bg-[#F8F7F3] peer-checked:border-[#F20707] peer-checked:bg-[#F20707]/10 text-center transition-all">
                                <span class="block font-display font-bold text-xs text-[#1A1412]">Limonada ${fl}</span>
                            </div>
                        </label>
                    `).join('')}
                </div>
            `;

            document.getElementById('modal-half-section').classList.add('hidden');
            document.getElementById('modal-remove-section').classList.add('hidden');
            document.getElementById('modal-notes').value = '';

            updateModalPrice();
            const modal = document.getElementById('customizer-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function openSodaCustomizer(price = 12000) {
            const flavors = ['Maracuyá', 'Sandía', 'Piña'];

            applyModalTheme(false, '1. ELIGE EL SABOR DE LA SODA', 'Ej: Sin hielo, poco dulce...');
            document.getElementById('modal-extra-section')?.classList.add('hidden');

            currentModalProduct = {
                type: 'soda',
                name: 'Sodas Saborizadas',
                basePrice: price,
                chosenFlavor: flavors[0]
            };

            document.getElementById('modal-item-badge').textContent = 'Bebida Preparada al Momento';
            document.getElementById('modal-item-title').textContent = 'Sodas Saborizadas';
            document.getElementById('modal-item-desc').textContent = 'Refrescantes sodas frutales preparadas al momento.';

            document.getElementById('modal-size-section').classList.remove('hidden');
            document.getElementById('modal-sizes-grid').innerHTML = `
                <div class="col-span-full grid grid-cols-1 sm:grid-cols-3 gap-2">
                    ${flavors.map((fl, idx) => `
                        <label class="cursor-pointer">
                            <input type="radio" name="soda-flavor" value="${fl}" ${idx === 0 ? 'checked' : ''} onchange="currentModalProduct.chosenFlavor = this.value" class="peer hidden">
                            <div class="p-3 rounded-2xl border-2 border-[#F2B705]/50 bg-[#F8F7F3] peer-checked:border-[#F20707] peer-checked:bg-[#F20707]/10 text-center transition-all">
                                <span class="block font-display font-bold text-xs text-[#1A1412]">Soda de ${fl}</span>
                            </div>
                        </label>
                    `).join('')}
                </div>
            `;

            document.getElementById('modal-half-section').classList.add('hidden');
            document.getElementById('modal-remove-section').classList.add('hidden');
            document.getElementById('modal-notes').value = '';

            updateModalPrice();
            const modal = document.getElementById('customizer-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function openJugoCustomizer(base, price) {
            const flavors = ['Mango', 'Fresa', 'Mora'];

            applyModalTheme(false, '1. ELIGE LA FRUTA DEL JUGO', 'Ej: Sin azúcar, con hielo...');
            document.getElementById('modal-extra-section')?.classList.add('hidden');

            currentModalProduct = {
                type: 'jugo',
                name: `Jugos Naturales ${base}`,
                base,
                basePrice: price,
                chosenFlavor: flavors[0]
            };

            document.getElementById('modal-item-badge').textContent = 'Fruta Fresca Seleccionada';
            document.getElementById('modal-item-title').textContent = `Jugos Naturales ${base}`;
            document.getElementById('modal-item-desc').textContent = `Elige tu fruta favorita preparada ${base.toLowerCase()}.`;

            document.getElementById('modal-size-section').classList.remove('hidden');
            document.getElementById('modal-sizes-grid').innerHTML = `
                <div class="col-span-full grid grid-cols-1 sm:grid-cols-3 gap-2">
                    ${flavors.map((fl, idx) => `
                        <label class="cursor-pointer">
                            <input type="radio" name="jugo-flavor" value="${fl}" ${idx === 0 ? 'checked' : ''} onchange="currentModalProduct.chosenFlavor = this.value" class="peer hidden">
                            <div class="p-3 rounded-2xl border-2 border-[#F2B705]/50 bg-[#F8F7F3] peer-checked:border-[#F20707] peer-checked:bg-[#F20707]/10 text-center transition-all">
                                <span class="block font-display font-bold text-xs text-[#1A1412]">${fl}</span>
                            </div>
                        </label>
                    `).join('')}
                </div>
            `;

            document.getElementById('modal-half-section').classList.add('hidden');
            document.getElementById('modal-remove-section').classList.add('hidden');
            document.getElementById('modal-notes').value = '';

            updateModalPrice();
            const modal = document.getElementById('customizer-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function openGaseosaCustomizer(presentation, price) {
            const flavors = ['Coca-Cola', 'Premio', 'Fanta Naranja', 'Sprite', 'Soda', 'Fuze Tea'];
            const isLarge = presentation === '1.5 Litros';

            applyModalTheme(false, '1. ELIGE EL SABOR DE TU BEBIDA', 'Ej: Bien fría, con vaso...');
            document.getElementById('modal-extra-section')?.classList.add('hidden');

            currentModalProduct = {
                type: 'gaseosa',
                name: isLarge ? 'Gaseosa 1.5 Litros' : 'Gaseosa Personal / Soda / Fuze Tea',
                presentation,
                basePrice: price,
                chosenFlavor: flavors[0]
            };

            document.getElementById('modal-item-badge').textContent = isLarge ? 'Presentación Familiar 1.5L' : 'Presentación Individual';
            document.getElementById('modal-item-title').textContent = currentModalProduct.name;
            document.getElementById('modal-item-desc').textContent = 'Selecciona el sabor de tu bebida fría.';

            document.getElementById('modal-size-section').classList.remove('hidden');
            document.getElementById('modal-sizes-grid').innerHTML = `
                <div class="col-span-full grid grid-cols-2 sm:grid-cols-3 gap-2">
                    ${flavors.map((fl, idx) => `
                        <label class="cursor-pointer">
                            <input type="radio" name="gaseosa-flavor" value="${fl}" ${idx === 0 ? 'checked' : ''} onchange="currentModalProduct.chosenFlavor = this.value" class="peer hidden">
                            <div class="p-3 rounded-2xl border-2 border-[#F2B705]/50 bg-[#F8F7F3] peer-checked:border-[#F20707] peer-checked:bg-[#F20707]/10 text-center transition-all">
                                <span class="block font-display font-bold text-xs text-[#1A1412]">${fl}</span>
                            </div>
                        </label>
                    `).join('')}
                </div>
            `;

            document.getElementById('modal-half-section').classList.add('hidden');
            document.getElementById('modal-remove-section').classList.add('hidden');
            document.getElementById('modal-notes').value = '';

            updateModalPrice();
            const modal = document.getElementById('customizer-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function openAguaCustomizer(price = 3500) {
            const options = ['Sin Gas', 'Con Gas', 'Mini'];

            applyModalTheme(false, '1. ELIGE LA PRESENTACIÓN DEL AGUA', 'Ej: Bien fría, al clima...');
            document.getElementById('modal-extra-section')?.classList.add('hidden');

            currentModalProduct = {
                type: 'agua',
                name: 'Agua Natural / Con Gas / Mini',
                basePrice: price,
                chosenOption: options[0]
            };

            document.getElementById('modal-item-badge').textContent = 'Hidratación Fresca';
            document.getElementById('modal-item-title').textContent = 'Agua Natural / Con Gas / Mini';
            document.getElementById('modal-item-desc').textContent = 'Selecciona la presentación de agua que prefieras.';

            document.getElementById('modal-size-section').classList.remove('hidden');
            document.getElementById('modal-sizes-grid').innerHTML = `
                <div class="col-span-full grid grid-cols-1 sm:grid-cols-3 gap-2">
                    ${options.map((opt, idx) => `
                        <label class="cursor-pointer">
                            <input type="radio" name="agua-option" value="${opt}" ${idx === 0 ? 'checked' : ''} onchange="currentModalProduct.chosenOption = this.value" class="peer hidden">
                            <div class="p-3 rounded-2xl border-2 border-[#F2B705]/50 bg-[#F8F7F3] peer-checked:border-[#F20707] peer-checked:bg-[#F20707]/10 text-center transition-all">
                                <span class="block font-display font-bold text-xs text-[#1A1412]">Agua ${opt}</span>
                            </div>
                        </label>
                    `).join('')}
                </div>
            `;

            document.getElementById('modal-half-section').classList.add('hidden');
            document.getElementById('modal-remove-section').classList.add('hidden');
            document.getElementById('modal-notes').value = '';

            updateModalPrice();
            const modal = document.getElementById('customizer-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function openCervezaCustomizer(beerType, price) {
            const isImported = beerType === 'importada';
            const brands = isImported ? ['Heineken', 'Corona'] : ['Águila', 'Poker', 'Club Colombia'];
            const title = isImported ? 'Cerveza Artesanal / Importada' : 'Cerveza en Lata';

            applyModalTheme(false, '1. ELIGE LA MARCA DE CERVEZA', 'Ej: Bien fría, con limón...');
            document.getElementById('modal-extra-section')?.classList.add('hidden');

            currentModalProduct = {
                type: 'cerveza',
                beerType,
                name: title,
                basePrice: price,
                chosenBrand: brands[0]
            };

            document.getElementById('modal-item-badge').textContent = isImported ? 'Importada Bien Fría' : 'Nacional en Lata';
            document.getElementById('modal-item-title').textContent = title;
            document.getElementById('modal-item-desc').textContent = 'Elige tu marca de cerveza preferida.';

            document.getElementById('modal-size-section').classList.remove('hidden');
            document.getElementById('modal-sizes-grid').innerHTML = `
                <div class="col-span-full grid grid-cols-1 ${isImported ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-2">
                    ${brands.map((brand, idx) => `
                        <label class="cursor-pointer">
                            <input type="radio" name="cerveza-brand" value="${brand}" ${idx === 0 ? 'checked' : ''} onchange="currentModalProduct.chosenBrand = this.value" class="peer hidden">
                            <div class="p-3 rounded-2xl border-2 border-[#F2B705]/50 bg-[#F8F7F3] peer-checked:border-[#F20707] peer-checked:bg-[#F20707]/10 text-center transition-all">
                                <span class="block font-display font-bold text-xs text-[#1A1412]">${brand}</span>
                            </div>
                        </label>
                    `).join('')}
                </div>
            `;

            document.getElementById('modal-half-section').classList.add('hidden');
            document.getElementById('modal-remove-section').classList.add('hidden');
            document.getElementById('modal-notes').value = '';

            updateModalPrice();
            const modal = document.getElementById('customizer-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function selectPizzaSize(sizeId) {
            currentModalProduct.selectedSize = PIZZA_SIZES.find(s => s.id === sizeId);
            updateModalPrice();
        }

        function toggleSecondFlavorSelect() {
            const checked = document.getElementById('toggle-second-flavor').checked;
            const wrapper = document.getElementById('second-flavor-wrapper');
            if (checked) {
                wrapper.classList.remove('hidden');
                currentModalProduct.secondFlavor = document.getElementById('second-flavor-select').value;
                currentModalProduct.removedIngredientsSecond = [];
            } else {
                wrapper.classList.add('hidden');
                currentModalProduct.secondFlavor = '';
                currentModalProduct.removedIngredientsSecond = [];
            }
            renderPizzaIngredientChips();
        }

        function onSecondFlavorChange() {
            if (!currentModalProduct || currentModalProduct.type !== 'pizza') return;
            currentModalProduct.secondFlavor = document.getElementById('second-flavor-select').value;
            currentModalProduct.removedIngredientsSecond = [];
            renderPizzaIngredientChips();
            updateModalPrice();
        }

        function toggleRemoveIngredient(btn, ingredient, half = 1) {
            const targetList = half === 2
                ? currentModalProduct.removedIngredientsSecond
                : currentModalProduct.removedIngredients;
            const idx = targetList.indexOf(ingredient);
            const icon = btn.querySelector('i');
            if (idx === -1) {
                targetList.push(ingredient);
                btn.classList.add('bg-[#F20707]', 'text-[#F8F7F3]', 'border-[#F20707]');
                btn.classList.remove('bg-[#F8F7F3]', 'text-[#1A1412]');
                icon.classList.remove('hidden');
            } else {
                targetList.splice(idx, 1);
                btn.classList.remove('bg-[#F20707]', 'text-[#F8F7F3]', 'border-[#F20707]');
                btn.classList.add('bg-[#F8F7F3]', 'text-[#1A1412]');
                icon.classList.add('hidden');
            }
        }

        function getPromoExtrasTotal(promoState) {
            if (!promoState || promoState.type !== 'promo') return 0;
            const pizzaExtras = promoState.pizzaExtraOpen
                ? (promoState.pizzaAdded || []).reduce((s, i) => s + (i.price || 0), 0)
                : 0;
            const sideExtras = (promoState.sideDish && promoState.sideDish.extraOpen)
                ? (promoState.sideDish.added || []).reduce((s, i) => s + (i.price || 0), 0)
                : 0;
            return pizzaExtras + sideExtras;
        }

        function updateModalPrice() {
            if (!currentModalProduct) return;
            const basePrice = currentModalProduct.type === 'pizza'
                ? currentModalProduct.selectedSize.price
                : currentModalProduct.basePrice;
            const extrasPrice = currentModalProduct.type === 'promo'
                ? getPromoExtrasTotal(currentModalProduct)
                : (currentModalProduct.addedIngredients || [])
                    .reduce((sum, ing) => sum + (ing.price || 0), 0);
            document.getElementById('modal-live-price').textContent = formatCOP(basePrice + extrasPrice);
        }

        function closeCustomizer() {
            const modal = document.getElementById('customizer-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function confirmAddToCart() {
            if (!currentModalProduct) return;
            const notes = (document.getElementById('modal-notes')?.value || '').trim();
            const itemId = Date.now() + Math.floor(Math.random() * 1000);
            const addedList = (document.getElementById('toggle-extra-ingredients')?.checked)
                ? (currentModalProduct.addedIngredients || [])
                : [];
            const extrasTotal = addedList.reduce((sum, ing) => sum + (ing.price || 0), 0);
            const addedLabels = addedList.map(ing => `${ing.name} (+${formatCOP(ing.price)})`);

            if (currentModalProduct.type === 'pizza') {
                const sizeObj = currentModalProduct.selectedSize || PIZZA_SIZES[1];
                const isHalf = Boolean(document.getElementById('toggle-second-flavor')?.checked);
                const secondName = isHalf ? (document.getElementById('second-flavor-select')?.value || '') : '';
                const title = isHalf && secondName
                    ? `Pizza Mitad ${currentModalProduct.name} / Mitad ${secondName}`
                    : `Pizza ${currentModalProduct.name}`;

                const removedFirst = currentModalProduct.removedIngredients || [];
                const removedSecond = (isHalf && secondName)
                    ? (currentModalProduct.removedIngredientsSecond || [])
                    : [];

                let combinedRemoved = [];
                if (isHalf && secondName) {
                    if (removedFirst.length) {
                        combinedRemoved.push(`${removedFirst.join(', ')} (Mitad ${currentModalProduct.name})`);
                    }
                    if (removedSecond.length) {
                        combinedRemoved.push(`${removedSecond.join(', ')} (Mitad ${secondName})`);
                    }
                } else {
                    combinedRemoved = [...removedFirst];
                }

                cart.push({
                    id: itemId,
                    title,
                    subtitle: `${sizeObj.name} (${sizeObj.slices})`,
                    removed: combinedRemoved,
                    added: addedLabels,
                    notes,
                    price: sizeObj.price + extrasTotal,
                    qty: 1
                });
            } else if (currentModalProduct.type === 'dish') {
                cart.push({
                    id: itemId,
                    title: currentModalProduct.name,
                    subtitle: '',
                    removed: currentModalProduct.removedIngredients || [],
                    added: addedLabels,
                    notes,
                    price: currentModalProduct.basePrice + extrasTotal,
                    qty: 1
                });
            } else if (currentModalProduct.type === 'limonada') {
                const selectedRadio = document.querySelector('input[name="limonada-flavor"]:checked');
                const flavor = selectedRadio ? selectedRadio.value : currentModalProduct.chosenFlavor;
                cart.push({
                    id: itemId,
                    title: `Limonada ${flavor}`,
                    subtitle: '',
                    removed: [],
                    notes,
                    price: currentModalProduct.basePrice,
                    qty: 1
                });
            } else if (currentModalProduct.type === 'soda') {
                const selectedRadio = document.querySelector('input[name="soda-flavor"]:checked');
                const flavor = selectedRadio ? selectedRadio.value : currentModalProduct.chosenFlavor;
                cart.push({
                    id: itemId,
                    title: `Soda de ${flavor}`,
                    subtitle: '',
                    removed: [],
                    notes,
                    price: currentModalProduct.basePrice,
                    qty: 1
                });
            } else if (currentModalProduct.type === 'jugo') {
                const selectedRadio = document.querySelector('input[name="jugo-flavor"]:checked');
                const flavor = selectedRadio ? selectedRadio.value : currentModalProduct.chosenFlavor;
                cart.push({
                    id: itemId,
                    title: `Jugo Natural de ${flavor} ${currentModalProduct.base}`,
                    subtitle: '',
                    removed: [],
                    notes,
                    price: currentModalProduct.basePrice,
                    qty: 1
                });
            } else if (currentModalProduct.type === 'gaseosa') {
                const selectedRadio = document.querySelector('input[name="gaseosa-flavor"]:checked');
                const flavor = selectedRadio ? selectedRadio.value : currentModalProduct.chosenFlavor;
                cart.push({
                    id: itemId,
                    title: `${flavor} (${currentModalProduct.presentation})`,
                    subtitle: '',
                    removed: [],
                    notes,
                    price: currentModalProduct.basePrice,
                    qty: 1
                });
            } else if (currentModalProduct.type === 'agua') {
                const selectedRadio = document.querySelector('input[name="agua-option"]:checked');
                const option = selectedRadio ? selectedRadio.value : currentModalProduct.chosenOption;
                cart.push({
                    id: itemId,
                    title: `Agua ${option}`,
                    subtitle: '',
                    removed: [],
                    notes,
                    price: currentModalProduct.basePrice,
                    qty: 1
                });
            } else if (currentModalProduct.type === 'cerveza') {
                const selectedRadio = document.querySelector('input[name="cerveza-brand"]:checked');
                const brand = selectedRadio ? selectedRadio.value : currentModalProduct.chosenBrand;
                const presentation = currentModalProduct.beerType === 'importada' ? 'Importada' : 'Lata';
                cart.push({
                    id: itemId,
                    title: `Cerveza ${brand} (${presentation})`,
                    subtitle: '',
                    removed: [],
                    notes,
                    price: currentModalProduct.basePrice,
                    qty: 1
                });
            } else if (currentModalProduct.type === 'promo') {
                const st = currentModalProduct;
                const pizzaTitle = (st.halfEnabled && st.secondFlavor)
                    ? `${st.pizzaSizeLabel}: Mitad ${st.pizzaFlavor} / Mitad ${st.secondFlavor}`
                    : `${st.pizzaSizeLabel}: ${st.pizzaFlavor}`;

                const includesLines = [pizzaTitle];
                if (st.sideDish) includesLines.push(st.sideDish.name);
                (st.drinks || []).forEach(d => includesLines.push(`${d.label}: ${d.choice}`));

                const subtitleParts = [pizzaTitle];
                if (st.sideDish) subtitleParts.push(st.sideDish.name);
                if (st.drinks?.length) {
                    subtitleParts.push(st.drinks.map(d => `${d.label}: ${d.choice}`).join(' • '));
                }

                const removedList = [];
                if (st.halfEnabled && st.secondFlavor) {
                    if (st.pizzaRemoved?.length) removedList.push(`${st.pizzaRemoved.join(', ')} (Mitad ${st.pizzaFlavor})`);
                    if (st.pizzaRemovedSecond?.length) removedList.push(`${st.pizzaRemovedSecond.join(', ')} (Mitad ${st.secondFlavor})`);
                } else if (st.pizzaRemoved?.length) {
                    removedList.push(`${st.pizzaRemoved.join(', ')} (${st.pizzaFlavor})`);
                }
                if (st.sideDish?.removed?.length) {
                    removedList.push(`${st.sideDish.removed.join(', ')} (${st.sideDish.name})`);
                }

                const addedList = [];
                if (st.pizzaExtraOpen && st.pizzaAdded?.length) {
                    addedList.push(...st.pizzaAdded.map(a => `${a.name} (+${formatCOP(a.price)}) en Pizza`));
                }
                if (st.sideDish?.extraOpen && st.sideDish.added?.length) {
                    addedList.push(...st.sideDish.added.map(a => `${a.name} (+${formatCOP(a.price)}) en ${st.sideDish.name}`));
                }

                const extrasTotal = getPromoExtrasTotal(st);

                cart.push({
                    id: itemId,
                    title: st.name,
                    subtitle: subtitleParts.join(' | '),
                    promoDetail: {
                        includes: includesLines
                    },
                    removed: removedList,
                    added: addedList,
                    notes,
                    price: st.basePrice + extrasTotal,
                    qty: 1
                });
            }

            currentModalProduct = null;
            closeCustomizer();
            updateCartUI();
            showToast('¡Agregado a tu pedido!');
        }

        function addSimpleItemToCart(name, price) {
            const existing = cart.find(i => i.title === name && !i.subtitle);
            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({
                    id: Date.now(),
                    title: name,
                    subtitle: '',
                    removed: [],
                    notes: '',
                    price,
                    qty: 1
                });
            }
            updateCartUI();
            showToast(`${name} agregado al carrito`);
        }

        // 8. GESTIÓN DEL CARRITO Y ENVÍO FORMATEADO A WHATSAPP (3126428844)
        function toggleCartDrawer(open) {
            const drawer = document.getElementById('cart-drawer');
            if (open) {
                drawer.classList.remove('hidden');
                updateCartUI();
            } else {
                drawer.classList.add('hidden');
            }
        }

        function toggleCheckoutAddress() {
            const deliveryType = document.querySelector('input[name="delivery-type"]:checked').value;
            const addrGroup = document.getElementById('checkout-address-group');
            addrGroup.style.display = (deliveryType === 'Domicilio') ? 'block' : 'none';
        }

        function updateItemQty(id, delta) {
            const idx = cart.findIndex(i => i.id === id);
            if (idx === -1) return;
            cart[idx].qty += delta;
            if (cart[idx].qty <= 0) cart.splice(idx, 1);
            updateCartUI();
        }

        function updateCartUI() {
            saveCartToStorage();
            const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
            const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

            document.getElementById('cart-badge').textContent = totalCount;
            document.getElementById('cart-total-amount').textContent = formatCOP(totalPrice);

            const listEl = document.getElementById('cart-items-list');
            if (cart.length === 0) {
                listEl.innerHTML = `
                    <div class="text-center py-8 bg-[#F8F7F3] rounded-2xl border-2 border-dashed border-[#F2B705]">
                        <i class="fa-solid fa-pizza-slice text-3xl text-[#F20707] mb-2"></i>
                        <p class="font-display font-bold text-sm text-[#1A1412]">Tu carrito está vacío</p>
                        <p class="text-xs text-[#1A1412]/75 mt-1">Agrega una pizza artesanal o promoción para comenzar.</p>
                    </div>
                `;
                return;
            }

            listEl.innerHTML = cart.map(item => {
                const isPromo = Boolean(item.promoDetail);
                const promoBodyHtml = isPromo ? `
                    <div class="mt-2.5 pl-3 border-l-2 border-[#F2B705] space-y-2 text-xs leading-relaxed">
                        <div class="space-y-0.5">
                            <span class="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#1A1412]/70">Incluye:</span>
                            ${(item.promoDetail.includes || []).map(line => `
                                <p class="pl-2 text-[#1A1412] font-medium">• ${escapeHTML(line)}</p>
                            `).join('')}
                        </div>
                        ${item.removed?.length ? `
                            <div class="space-y-0.5 pt-0.5">
                                <span class="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#F20707]">Sin:</span>
                                ${item.removed.map(r => `
                                    <p class="pl-2 text-[#F20707] font-medium">• ${escapeHTML(r)}</p>
                                `).join('')}
                            </div>
                        ` : ''}

                        ${item.added?.length ? `
                            <div class="space-y-0.5 pt-0.5">
                                <span class="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#1A1412]">Adiciones:</span>
                                ${item.added.map(a => {
                                    const cleanAdd = a.replace(/^\+\s*/, '');
                                    return `<p class="pl-2 text-[#1A1412] font-semibold">• ${escapeHTML(cleanAdd)}</p>`;
                                }).join('')}
                            </div>
                        ` : ''}
                        ${item.notes ? `<p class="pl-2 text-[11px] text-[#1A1412]/75 italic pt-0.5">"${escapeHTML(item.notes)}"</p>` : ''}
                    </div>
                ` : `
                    <div class="mt-2.5 pl-3 border-l-2 border-[#F2B705] space-y-2 text-xs leading-relaxed">
                        ${item.subtitle ? `
                            <p class="font-mono text-[11px] font-bold text-[#1A1412]/80">${escapeHTML(item.subtitle)}</p>
                        ` : ''}
                        ${item.removed?.length ? `
                            <div class="space-y-0.5 pt-0.5">
                                <span class="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#F20707]">Sin:</span>
                                ${item.removed.map(r => `
                                    <p class="pl-2 text-[#F20707] font-medium">• ${escapeHTML(r)}</p>
                                `).join('')}
                            </div>
                        ` : ''}
                        ${item.added?.length ? `
                            <div class="space-y-0.5 pt-0.5">
                                <span class="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#1A1412]">Adiciones:</span>
                                ${item.added.map(a => {
                                    const cleanAdd = a.replace(/^\+\s*/, '');
                                    return `<p class="pl-2 text-[#1A1412] font-semibold">• ${escapeHTML(cleanAdd)}</p>`;
                                }).join('')}
                            </div>
                        ` : ''}
                        ${item.notes ? `<p class="pl-2 text-[11px] text-[#1A1412]/75 italic pt-0.5">"${escapeHTML(item.notes)}"</p>` : ''}
                    </div>
                `;

                return `
                    <div class="bg-[#F8F7F3] p-4 rounded-2xl border-2 border-[#F2B705]/60 shadow-[0_1px_rgb(0_0_0/0.05)] space-y-2">
                        <div class="flex justify-between items-start gap-3">
                            <div class="min-w-0 flex-1">
                                <h5 class="font-display font-bold text-sm text-[#1A1412]">${escapeHTML(item.title)}</h5>
                                ${promoBodyHtml}
                            </div>
                            <span class="font-display font-extrabold text-sm text-[#F20707] shrink-0">${formatCOP(item.price * item.qty)}</span>
                        </div>
                        <div class="flex items-center justify-end gap-2 pt-1">
                            <button onclick="updateItemQty(${item.id}, -1)" class="w-7 h-7 rounded-lg bg-[#F2B705]/30 hover:bg-[#F20707] hover:text-[#F8F7F3] font-bold text-xs transition-colors">-</button>
                            <span class="font-mono text-xs font-bold px-2">${item.qty}</span>
                            <button onclick="updateItemQty(${item.id}, 1)" class="w-7 h-7 rounded-lg bg-[#F2B705]/30 hover:bg-[#F2B705] hover:text-[#1A1412] font-bold text-xs transition-colors">+</button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function checkoutToWhatsApp() {
            if (cart.length === 0) {
                showToast('Agrega al menos un producto a tu pedido');
                return;
            }

            const clientName = document.getElementById('checkout-name').value.trim();
            const clientPhone = document.getElementById('checkout-phone').value.trim();
            const deliveryType = document.querySelector('input[name="delivery-type"]:checked').value;
            const address = document.getElementById('checkout-address').value.trim();
            const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

            if (!clientName) {
                showToast('Por favor ingresa tu nombre');
                document.getElementById('checkout-name').focus();
                return;
            }
            if (!clientPhone) {
                showToast('Por favor ingresa tu número de celular');
                document.getElementById('checkout-phone').focus();
                return;
            }
            if (deliveryType === 'Domicilio' && !address) {
                showToast('Por favor ingresa la dirección del domicilio');
                document.getElementById('checkout-address').focus();
                return;
            }

            const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

            // Construcción de mensaje estructurado para cocina (Mario's Pizza)
            let msg = `*NUEVO PEDIDO - MARIO'S PIZZA*\n`;
            msg += `━━━━━━━━━━━━━━━━━━━━\n`;
            msg += `*Cliente:* ${clientName}\n`;
            msg += `*Celular:* ${clientPhone}\n`;
            msg += `*Entrega:* ${deliveryType}\n`;
            if (deliveryType === 'Domicilio') {
                msg += `*Dirección:* ${address}\n`;
            }
            msg += `*Método de Pago:* ${paymentMethod}\n`;
            msg += `━━━━━━━━━━━━━━━━━━━━\n`;
            msg += `*DETALLE DEL PEDIDO:*\n\n`;

            cart.forEach((item, index) => {
                msg += `${index + 1}. *${item.qty}x ${item.title}*\n`;
                if (item.subtitle) msg += `   • ${item.subtitle}\n`;
                if (item.removed?.length) msg += `   • *Retirar:* ${item.removed.join(', ')}\n`;
                if (item.added?.length) msg += `   • *Adiciones:* ${item.added.join(', ')}\n`;
                if (item.notes) msg += `   • *Nota cocina:* ${item.notes}\n`;
                msg += `   • Subtotal: ${formatCOP(item.price * item.qty)}\n\n`;
            });

            msg += `━━━━━━━━━━━━━━━━━━━━\n`;
            msg += `*TOTAL A PAGAR: ${formatCOP(totalPrice)}*`;

            const waUrl = `https://wa.me/573126428844?text=${encodeURIComponent(msg)}`;
            window.open(waUrl, '_blank', 'noopener,noreferrer');

            // Vaciar el carrito (y su copia en localStorage) para no reenviar el mismo pedido
            cart = [];
            updateCartUI();
            toggleCartDrawer(false);
            showToast('Pedido enviado a WhatsApp');
        }

        // 9. RESERVAS Y COTIZADOR DE EVENTOS A WHATSAPP
        function isWithinServiceHours(timeStr) {
            if (!timeStr || !/^\d{2}:\d{2}$/.test(timeStr)) return false;
            const [hours, minutes] = timeStr.split(':').map(Number);
            const totalMinutes = (hours * 60) + minutes;
            const openMinutes = 12 * 60;  // 12:00 pm
            const closeMinutes = 22 * 60; // 10:00 pm
            return totalMinutes >= openMinutes && totalMinutes <= closeMinutes;
        }

        function validateReservationTime() {
            const timeInput = document.getElementById('res-time');
            if (!timeInput || !timeInput.value) return false;

            if (!isWithinServiceHours(timeInput.value)) {
                showToast('La hora de atención es de 12 pm a 10 pm');
                return false;
            }
            return true;
        }

        function sendReservationWhatsApp(e) {
            e.preventDefault();
            const name = document.getElementById('res-name').value.trim();
            const phone = document.getElementById('res-phone').value.trim();
            const date = document.getElementById('res-date').value;
            const timeInput = document.getElementById('res-time');
            const time = timeInput.value;
            const guestsInput = document.getElementById('res-guests');
            const guestsCount = parseInt(guestsInput.value, 10);
            const notes = document.getElementById('res-notes').value.trim();

            if (!isWithinServiceHours(time)) {
                showToast('La hora de atención es de 12 pm a 10 pm');
                timeInput.focus();
                return;
            }

            if (!guestsCount || guestsCount < 1) {
                showToast('Ingresa un número válido de personas');
                guestsInput.focus();
                return;
            }

            const guestsLabel = `${guestsCount} ${guestsCount === 1 ? 'persona' : 'personas'}`;

            let msg = `*🍽️ RESERVA DE MESA - MARIO'S PIZZA LAURELES*\n`;
            msg += `━━━━━━━━━━━━━━━━━━━━\n`;
            msg += `*A nombre de:* ${name}\n`;
            if (phone) msg += `*Celular:* ${phone}\n`;
            msg += `*Fecha:* ${date}\n`;
            msg += `*Hora:* ${time}\n`;
            msg += `*Personas:* ${guestsLabel}\n`;
            if (notes) msg += `*Notas:* ${notes}\n`;
            msg += `━━━━━━━━━━━━━━━━━━━━\n`;
            msg += `¡Hola! Quisiera confirmar disponibilidad para esta reserva.`;

            window.open(`https://wa.me/573126428844?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
        }

        function toggleEventAddress() {
            const modalType = document.querySelector('input[name="ev-delivery"]:checked').value;
            const box = document.getElementById('ev-address-box');
            if (modalType === 'Domicilio') {
                box.classList.remove('hidden');
            } else {
                box.classList.add('hidden');
            }
        }

        let evProductRowCounter = 0;
        let evDrinkRowCounter = 0;

        function getEventProductCatalog() {
            const items = [];
            PIZZAS_LIST.forEach(p => {
                items.push({
                    key: `pizza::${p.name}`,
                    label: `${p.name} (Pizza)`,
                    category: 'pizza',
                    name: p.name
                });
            });
            (OTHER_MENU_ITEMS.entradas || []).forEach(item => {
                items.push({
                    key: `entrada::${item.name}`,
                    label: `${item.name} (Entrada - ${formatCOP(item.price)})`,
                    category: 'entrada',
                    name: item.name,
                    price: item.price
                });
            });
            (OTHER_MENU_ITEMS.pastas || []).forEach(item => {
                items.push({
                    key: `pasta::${item.name}`,
                    label: `${item.name} (Pasta - ${formatCOP(item.price)})`,
                    category: 'pasta',
                    name: item.name,
                    price: item.price
                });
            });
            return items;
        }

        function getEventProductMeta(key) {
            if (!key) return null;
            return getEventProductCatalog().find(i => i.key === key) || null;
        }

        function initEventQuoteSelectors() {
            const prodList = document.getElementById('ev-products-list');
            const drinkList = document.getElementById('ev-drinks-list');
            if (!prodList || !drinkList) return;

            prodList.innerHTML = '';
            drinkList.innerHTML = '';
            evProductRowCounter = 0;
            evDrinkRowCounter = 0;

            addEventProductRow('', 0, 'mega', false, '');
            addEventDrinkRow('', 0);
            calculateEventQuote();
        }

        function addEventProductRow(defaultKey = '', defaultQty = 0, defaultSizeId = 'mega', defaultHalf = false, defaultSecondFlavor = '') {
            const list = document.getElementById('ev-products-list');
            if (!list) return;

            const rowId = ++evProductRowCounter;
            const catalog = getEventProductCatalog();
            const secondPizzas = PIZZAS_LIST;

            const row = document.createElement('div');
            row.className = 'ev-product-row w-full min-w-0 bg-[#F8F7F3] p-3 rounded-xl border border-[#F2B705]/70 space-y-2.5';
            row.dataset.rowId = rowId;

            row.innerHTML = `
                <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 min-w-0">
                    <select id="ev-prod-select-${rowId}" onchange="onEventProductChange(${rowId})" class="w-full sm:flex-1 min-w-0 px-3 py-2 rounded-lg bg-[#F8F7F3] border-2 border-[#F2B705]/70 text-[#1A1412] font-bold text-xs focus:outline-none focus:border-[#F20707] truncate">
                        <option value="" ${!defaultKey ? 'selected' : ''}>Seleccionar producto...</option>
                        ${catalog.map(item => `<option value="${item.key}" ${item.key === defaultKey ? 'selected' : ''}>${item.label}</option>`).join('')}
                    </select>
                    <div class="flex items-center justify-between sm:justify-start gap-2 shrink-0">
                        <span class="sm:hidden font-mono text-[11px] font-bold text-[#1A1412]/70">Cantidad:</span>
                        <div class="w-24 sm:w-20 shrink-0">
                            <label class="sr-only" for="ev-prod-qty-${rowId}">Cantidad</label>
                            <input type="number" id="ev-prod-qty-${rowId}" min="0" value="${defaultQty}" oninput="calculateEventQuote()" title="Cantidad" class="w-full px-2.5 py-2 rounded-lg bg-[#F8F7F3] border-2 border-[#F2B705]/70 text-[#1A1412] font-bold text-xs text-center focus:outline-none focus:border-[#F20707]">
                        </div>
                        ${rowId > 1 ? `
                            <button type="button" onclick="removeEventRow(this)" class="w-8 h-8 rounded-lg bg-[#F20707]/15 hover:bg-[#F20707] text-[#F20707] hover:text-[#F8F7F3] flex items-center justify-center text-xs transition-colors shrink-0 cursor-pointer" title="Quitar producto">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        ` : ''}
                    </div>
                </div>

                <div id="ev-pizza-options-${rowId}" class="hidden space-y-2 pt-1 min-w-0">
                    <div class="min-w-0">
                        <label class="block font-mono text-[10px] uppercase text-[#1A1412]/70 mb-1">Tamaño de pizza</label>
                        <select id="ev-prod-size-${rowId}" onchange="calculateEventQuote()" class="w-full min-w-0 px-3 py-2 rounded-lg bg-[#F8F7F3] border-2 border-[#F2B705]/70 text-[#1A1412] font-bold text-xs focus:outline-none focus:border-[#F20707] truncate">
                            ${PIZZA_SIZES.map(sz => `<option value="${sz.id}" ${sz.id === defaultSizeId ? 'selected' : ''}>${sz.name} (${sz.slices}) - ${formatCOP(sz.price)}</option>`).join('')}
                        </select>
                    </div>

                    <div class="bg-[#F2B705]/20 px-3 py-2 rounded-xl border border-[#F2B705] min-w-0">
                        <div class="flex items-center justify-between gap-2">
                            <label for="ev-prod-half-${rowId}" class="font-display font-bold text-xs text-[#1A1412] cursor-pointer flex items-center gap-2 min-w-0">
                                <i class="fa-solid fa-circle-half-stroke text-[#F20707] shrink-0"></i>
                                <span class="leading-snug">¿Combinar con un 2do sabor? (Mitad y Mitad)</span>
                            </label>
                            <input type="checkbox" id="ev-prod-half-${rowId}" ${defaultHalf ? 'checked' : ''} onchange="toggleEventHalfFlavor(${rowId})" class="w-4 h-4 shrink-0 accent-[#F20707] rounded cursor-pointer">
                        </div>
                        <div id="ev-prod-half-wrap-${rowId}" class="${defaultHalf ? '' : 'hidden'} mt-2 min-w-0">
                            <select id="ev-prod-second-${rowId}" onchange="calculateEventQuote()" class="w-full min-w-0 px-3 py-2 rounded-lg bg-[#F8F7F3] border-2 border-[#F2B705] text-[#1A1412] text-xs font-medium focus:outline-none focus:border-[#F20707] truncate">
                                <option value="">Seleccionar 2do sabor...</option>
                                ${secondPizzas.map(p => `<option value="${p.name}" ${p.name === defaultSecondFlavor ? 'selected' : ''}>Mitad ${p.name}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                </div>
            `;

            list.appendChild(row);
            onEventProductChange(rowId);
        }

        function onEventProductChange(rowId) {
            const selectEl = document.getElementById(`ev-prod-select-${rowId}`);
            const pizzaOptsEl = document.getElementById(`ev-pizza-options-${rowId}`);
            if (!selectEl || !pizzaOptsEl) return;

            const meta = getEventProductMeta(selectEl.value);
            if (meta && meta.category === 'pizza') {
                pizzaOptsEl.classList.remove('hidden');
                refreshEventSecondFlavorOptions(rowId, meta.name);
            } else {
                pizzaOptsEl.classList.add('hidden');
            }
            calculateEventQuote();
        }

        function refreshEventSecondFlavorOptions(rowId, primaryPizzaName) {
            const secondSelect = document.getElementById(`ev-prod-second-${rowId}`);
            if (!secondSelect) return;

            const currentVal = secondSelect.value;
            const candidates = PIZZAS_LIST.filter(p => p.name !== primaryPizzaName);
            secondSelect.innerHTML = `<option value="">Seleccionar 2do sabor...</option>` +
                candidates.map(p => `<option value="${p.name}">Mitad ${p.name}</option>`).join('');
            if (candidates.some(p => p.name === currentVal)) {
                secondSelect.value = currentVal;
            }
        }

        function toggleEventHalfFlavor(rowId) {
            const checked = document.getElementById(`ev-prod-half-${rowId}`)?.checked;
            const wrap = document.getElementById(`ev-prod-half-wrap-${rowId}`);
            if (wrap) {
                wrap.classList.toggle('hidden', !checked);
            }
            calculateEventQuote();
        }

        function addEventDrinkRow(defaultDrinkName = '', defaultQty = 0) {
            const list = document.getElementById('ev-drinks-list');
            if (!list) return;

            const drinks = OTHER_MENU_ITEMS.bebidas || [];
            if (drinks.length === 0) return;

            const rowId = ++evDrinkRowCounter;

            const row = document.createElement('div');
            row.className = 'ev-drink-row flex items-center gap-2 bg-[#F8F7F3] p-2.5 rounded-xl border border-[#F2B705]/70';
            row.dataset.rowId = rowId;

            row.innerHTML = `
                <select id="ev-drink-select-${rowId}" onchange="calculateEventQuote()" class="flex-1 px-3 py-2 rounded-lg bg-[#F8F7F3] border-2 border-[#F2B705]/70 text-[#1A1412] font-bold text-xs focus:outline-none focus:border-[#F20707]">
                    <option value="" ${!defaultDrinkName ? 'selected' : ''}>Seleccionar bebida...</option>
                    ${drinks.map(d => `<option value="${d.name}" ${d.name === defaultDrinkName ? 'selected' : ''}>${d.name} (${formatCOP(d.price)})</option>`).join('')}
                </select>
                <div class="w-20 shrink-0">
                    <label class="sr-only" for="ev-drink-qty-${rowId}">Cantidad bebida</label>
                    <input type="number" id="ev-drink-qty-${rowId}" min="0" value="${defaultQty}" oninput="calculateEventQuote()" title="Cantidad" class="w-full px-2.5 py-2 rounded-lg bg-[#F8F7F3] border-2 border-[#F2B705]/70 text-[#1A1412] font-bold text-xs text-center focus:outline-none focus:border-[#F20707]">
                </div>
                ${rowId > 1 ? `
                    <button type="button" onclick="removeEventRow(this)" class="w-8 h-8 rounded-lg bg-[#F20707]/15 hover:bg-[#F20707] text-[#F20707] hover:text-[#F8F7F3] flex items-center justify-center text-xs transition-colors shrink-0 cursor-pointer" title="Quitar bebida">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                ` : ''}
            `;

            list.appendChild(row);
            calculateEventQuote();
        }

        function removeEventRow(btn) {
            const row = btn.closest('.ev-product-row, .ev-drink-row');
            if (row) {
                row.remove();
                calculateEventQuote();
            }
        }

        function collectEventQuoteItems() {
            const productLines = [];
            const drinkLines = [];
            let subtotal = 0;

            document.querySelectorAll('#ev-products-list .ev-product-row').forEach(row => {
                const id = row.dataset.rowId;
                const selectEl = document.getElementById(`ev-prod-select-${id}`);
                const qtyEl = document.getElementById(`ev-prod-qty-${id}`);
                if (!selectEl || !qtyEl) return;

                const qty = Math.max(0, parseInt(qtyEl.value, 10) || 0);
                const meta = getEventProductMeta(selectEl.value);
                if (!meta || qty <= 0) return;

                if (meta.category === 'pizza') {
                    const sizeId = document.getElementById(`ev-prod-size-${id}`)?.value || 'mega';
                    const sizeObj = PIZZA_SIZES.find(s => s.id === sizeId) || PIZZA_SIZES[4];
                    const isHalf = document.getElementById(`ev-prod-half-${id}`)?.checked || false;
                    const secondFlavor = isHalf ? (document.getElementById(`ev-prod-second-${id}`)?.value || '') : '';
                    const lineTotal = sizeObj.price * qty;
                    subtotal += lineTotal;

                    const saborTexto = isHalf && secondFlavor
                        ? `Mitad ${meta.name} / Mitad ${secondFlavor}`
                        : meta.name;

                    productLines.push({
                        text: `• ${qty}x Pizza ${saborTexto} (${sizeObj.name} - ${sizeObj.slices}) — ${formatCOP(lineTotal)}`
                    });
                } else {
                    const unitPrice = meta.price || 0;
                    const lineTotal = unitPrice * qty;
                    subtotal += lineTotal;
                    productLines.push({
                        text: `• ${qty}x ${meta.name} — ${formatCOP(lineTotal)}`
                    });
                }
            });

            document.querySelectorAll('#ev-drinks-list .ev-drink-row').forEach(row => {
                const id = row.dataset.rowId;
                const selectEl = document.getElementById(`ev-drink-select-${id}`);
                const qtyEl = document.getElementById(`ev-drink-qty-${id}`);
                if (!selectEl || !qtyEl) return;

                const qty = Math.max(0, parseInt(qtyEl.value, 10) || 0);
                if (!selectEl.value || qty <= 0) return;

                const drinkObj = (OTHER_MENU_ITEMS.bebidas || []).find(d => d.name === selectEl.value);
                if (!drinkObj) return;

                const lineTotal = (drinkObj.price || 0) * qty;
                subtotal += lineTotal;

                drinkLines.push({
                    text: `• ${qty}x ${drinkObj.name} — ${formatCOP(lineTotal)}`
                });
            });

            return { productLines, drinkLines, total: subtotal };
        }

        function calculateEventQuote() {
            const { total } = collectEventQuoteItems();
            const display = document.getElementById('ev-total-display');
            if (display) {
                display.textContent = formatCOP(total);
            }
            return total;
        }

        function validateEventTime() {
            const timeInput = document.getElementById('ev-time');
            if (!timeInput || !timeInput.value) return false;

            if (!isWithinServiceHours(timeInput.value)) {
                showToast('La hora de atención es de 12 pm a 10 pm');
                return false;
            }
            return true;
        }

        function sendEventQuoteWhatsApp(e) {
            e.preventDefault();
            const name = document.getElementById('ev-name').value.trim();
            const phone = document.getElementById('ev-phone')?.value.trim() || '';
            const guestsInput = document.getElementById('ev-guests');
            const guestsCount = parseInt(guestsInput.value, 10);
            const date = document.getElementById('ev-date').value;
            const timeInput = document.getElementById('ev-time');
            const time = timeInput.value;
            const delivery = document.querySelector('input[name="ev-delivery"]:checked').value;
            const address = document.getElementById('ev-address').value.trim();
            const addressDetails = document.getElementById('ev-address-details')?.value.trim() || '';
            const notes = document.getElementById('ev-notes')?.value.trim() || '';
            const { productLines, drinkLines, total } = collectEventQuoteItems();

            if (isNaN(guestsCount) || guestsCount < 1) {
                showToast('Ingresa el número aproximado de invitados (mínimo 1)');
                guestsInput.focus();
                return;
            }

            if (productLines.length === 0 && drinkLines.length === 0) {
                showToast('Agrega al menos un producto o bebida con cantidad mayor a 0');
                document.querySelector('#ev-products-list select')?.focus();
                return;
            }

            if (!isWithinServiceHours(time)) {
                showToast('La hora de atención es de 12 pm a 10 pm');
                timeInput.focus();
                return;
            }

            if (delivery === 'Domicilio' && !address) {
                showToast('Ingresa la dirección del evento para domicilio');
                document.getElementById('ev-address').focus();
                return;
            }

            const guestsLabel = `${guestsCount} ${guestsCount === 1 ? 'persona' : 'personas'}`;

            let msg = `*COTIZACIÓN DE EVENTO - MARIO'S PIZZA*\n`;
            msg += `━━━━━━━━━━━━━━━━━━━━\n`;
            msg += `*A nombre de:* ${name}\n`;
            if (phone) msg += `*Celular:* ${phone}\n`;
            msg += `*Fecha del evento:* ${date}\n`;
            msg += `*Hora requerida:* ${time}\n`;
            msg += `*Invitados aprox.:* ${guestsLabel}\n`;
            msg += `*Modalidad:* ${delivery}\n`;
            if (delivery === 'Domicilio') {
                msg += `*Dirección:* ${address}\n`;
                if (addressDetails) msg += `*Lugar / Indicaciones:* ${addressDetails}\n`;
            }
            if (notes) msg += `*Observaciones del pedido:* ${notes}\n`;
            msg += `━━━━━━━━━━━━━━━━━━━━\n`;
            msg += `*DETALLE COTIZADO:*\n`;
            if (productLines.length > 0) {
                msg += productLines.map(l => l.text).join('\n') + `\n`;
            }
            if (drinkLines.length > 0) {
                msg += drinkLines.map(l => l.text).join('\n') + `\n`;
            }
            msg += `*TOTAL ESTIMADO: ${formatCOP(total)}*\n`;
            msg += `━━━━━━━━━━━━━━━━━━━━\n`;
            msg += `¡Hola! Me gustaría agendar y confirmar los detalles para este evento.`;

            window.open(`https://wa.me/573126428844?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
        }

        // PQRS: envío real al correo de la empresa mediante Web3Forms (https://web3forms.com).
        // La clave es PÚBLICA por diseño (funciona como alias del correo). Se crea en web3forms.com
        // escribiendo el correo de la empresa; llega a ese correo. Pégala aquí:
        const WEB3FORMS_ACCESS_KEY = 'PEGA_AQUI_TU_CLAVE';
        const PQRS_FALLBACK_EMAIL = 'mariospizza@gmail.com';

        async function sendPqrsEmail(e) {
            e.preventDefault();
            const form = e.target;
            const name = document.getElementById('pqrs-name').value.trim();
            const email = document.getElementById('pqrs-email').value.trim();
            const phone = document.getElementById('pqrs-phone').value.trim() || 'No especificado';
            const type = document.getElementById('pqrs-type').value;
            const message = document.getElementById('pqrs-message').value.trim();
            const subject = `PQRS (${type}) - ${name} | Mario's Pizza`;

            // Campo trampa anti-spam: las personas no lo ven; los bots sí lo marcan
            if (form.querySelector('[name="botcheck"]')?.checked) return;

            // Mientras no se pegue la clave, se mantiene el comportamiento anterior (abrir el correo del cliente)
            if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'PEGA_AQUI_TU_CLAVE') {
                const body = [
                    `Tipo de solicitud: ${type}`, `Nombre: ${name}`, `Correo del cliente: ${email}`,
                    `Teléfono / WhatsApp: ${phone}`, ``, `Mensaje:`, message
                ].join('\n');
                window.location.href = `mailto:${PQRS_FALLBACK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                showToast('Abriendo tu correo para enviar a ' + PQRS_FALLBACK_EMAIL);
                return;
            }

            const submitBtn = form.querySelector('button[type="submit"]');
            const btnLabel = submitBtn?.querySelector('span');
            const originalLabel = btnLabel ? btnLabel.textContent : '';
            if (submitBtn) submitBtn.disabled = true;
            if (btnLabel) btnLabel.textContent = 'Enviando...';

            try {
                const res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify({
                        access_key: WEB3FORMS_ACCESS_KEY,
                        subject,
                        from_name: name,
                        name,
                        email,                       // el equipo puede responderle con "Responder"
                        telefono: phone,
                        tipo_de_solicitud: type,
                        message
                    })
                });
                const data = await res.json().catch(() => ({}));
                if (res.ok && data.success === true) {
                    form.reset();
                    showToast('¡PQRS enviada! Te responderemos al correo que indicaste');
                } else {
                    throw new Error(data.message || 'Respuesta no válida');
                }
            } catch (err) {
                // El formulario conserva lo que escribió el cliente para que pueda reintentar
                showToast('No pudimos enviar tu PQRS. Intenta de nuevo o escríbenos a ' + PQRS_FALLBACK_EMAIL);
            } finally {
                if (submitBtn) submitBtn.disabled = false;
                if (btnLabel) btnLabel.textContent = originalLabel;
            }
        }

        // 10. FAQ ACORDEÓN, TOAST Y ANIMACIONES DE SCROLL
        function renderFaqs() {
            const container = document.getElementById('faq-container');
            if (!container) return;
            container.innerHTML = FAQS.map((item, idx) => `
                <div class="bg-[#F8F7F3] rounded-2xl border-2 border-[#F2B705]/50 overflow-hidden">
                    <button onclick="toggleFaq(${idx})" class="w-full px-6 py-4 text-left flex items-center justify-between font-display font-bold text-[#1A1412] text-sm sm:text-base hover:bg-[#F2B705]/20 transition-colors">
                        <span>${item.q}</span>
                        <i id="faq-icon-${idx}" class="fa-solid fa-chevron-down text-[#F20707] transition-transform duration-300"></i>
                    </button>
                    <div id="faq-body-${idx}" class="hidden px-6 pb-4 text-sm text-[#1A1412]/80 leading-relaxed border-t border-[#F2B705]/40 pt-3">
                        ${item.a}
                    </div>
                </div>
            `).join('');
        }

        function toggleFaq(idx) {
            const body = document.getElementById(`faq-body-${idx}`);
            const icon = document.getElementById(`faq-icon-${idx}`);
            body.classList.toggle('hidden');
            icon.classList.toggle('rotate-180');
        }

        function showToast(text) {
            const toast = document.getElementById('toast-notification');
            document.getElementById('toast-message').textContent = text;
            toast.classList.remove('hidden');
            toast.classList.add('flex');
            clearTimeout(window._toastTimer);
            window._toastTimer = setTimeout(() => {
                toast.classList.add('hidden');
                toast.classList.remove('flex');
            }, 2800);
        }

        function triggerRevealAnimations() {
            const reveals = document.querySelectorAll('.reveal');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, { threshold: 0.12 });

            reveals.forEach(el => observer.observe(el));
        }

        // Barra de progreso de scroll superior
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            document.getElementById('scroll-progress').style.width = `${pct}%`;
        });

        // INICIALIZACIÓN AL CARGAR LA PÁGINA
        window.onload = function() {
            // Precargar imágenes del Hero para que el giro sea instantáneo
            if (document.getElementById('hero-pizza-img')) HERO_SLIDES.forEach(slide => {
                const preloadImg = new Image();
                preloadImg.src = slide.imgSrc;
            });

            startContinuousHeroSpin();
            renderPromotions();
            renderMenuGrid();
            renderFaqs();
            initEventQuoteSelectors();
            updateCartUI();
            triggerRevealAnimations();

            // Fecha mínima de hoy en reservas y eventos
            const today = new Date().toISOString().split('T')[0];
            if (document.getElementById('res-date')) document.getElementById('res-date').min = today;
            if (document.getElementById('ev-date')) document.getElementById('ev-date').min = today;
        };