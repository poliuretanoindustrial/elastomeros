/* ==========================================================================
   /design-system/ds-bridge.js
   PUENTE JS: Inyecta el Header, Footer, Modo Oscuro y Animaciones Apple.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Calcular la ruta raíz para links relativos
    const rootPath = (() => {
        const links = document.querySelectorAll('link[rel="stylesheet"]');
        for (let link of links) {
            const href = link.getAttribute('href') || '';
            if (href.includes('design-system/ds-core.css')) {
                return href.replace('design-system/ds-core.css', '');
            }
        }
        return '';
    })();

    // 2. Inyectar Navegación Apple
    const oldHeader = document.querySelector('header.topbar');
    if (oldHeader) {
        const appleNav = document.createElement('nav');
        appleNav.className = 'ds-nav-apple';
        appleNav.innerHTML = `
            <div class="ds-nav-content" style="display: flex; align-items: center; width: 100%; justify-content: space-between;">
                <a href="${rootPath}index.html" style="font-weight: 600; font-size: 14px; letter-spacing: -0.02em;">elastomeros<span style="color:var(--ds-text-link)">.org</span></a>
                
                <div style="display: flex; gap: 28px; align-items: center;" class="ds-desktop-menu">
                    <a href="${rootPath}materiales/index.html">Materiales</a>
                    <a href="${rootPath}procesos/index.html">Procesos</a>
                    <a href="${rootPath}compatibilidad/index.html">Compatibilidad</a>
                    <a href="${rootPath}pruebas/index.html">Pruebas ASTM</a>
                    <a href="${rootPath}tops/index.html">Proveedores</a>
                </div>

                <div style="display: flex; gap: 16px; align-items: center;">
                    <div style="position: relative;">
                        <input type="text" id="ds-global-search" placeholder="Buscar..." autocomplete="off" 
                               style="background: rgba(120,120,128,0.12); border: none; padding: 6px 12px; border-radius: 8px; color: var(--ds-text-title); font-size: 12px; width: 120px; transition: width 0.3s;">
                        <div id="searchResults" class="searchbox" style="position: absolute; top: 35px; right: 0; background: var(--ds-bg-card); width: 300px; border-radius: 12px; box-shadow: var(--ds-shadow-apple); border: 1px solid var(--ds-border-light); z-index: 1000; display: none;"></div>
                    </div>
                    <button id="ds-theme-toggle" style="background:none; border:none; color:inherit; cursor:pointer; font-size: 16px;" aria-label="Cambiar tema">🌓</button>
                </div>
            </div>
        `;
        oldHeader.replaceWith(appleNav);

        // Lógica del Buscador
        const newSearchInput = document.getElementById('ds-global-search');
        if (newSearchInput) {
            newSearchInput.addEventListener('focus', () => newSearchInput.style.width = '200px');
            newSearchInput.addEventListener('blur', () => {
                if(!newSearchInput.value) newSearchInput.style.width = '120px';
            });
            
            newSearchInput.addEventListener('input', function() {
                const box = document.getElementById('searchResults');
                const q = this.value.trim().toLowerCase();
                box.innerHTML = ''; 
                if(q.length < 2) { box.style.display = 'none'; return; } 
                
                if(window.SITE_INDEX) {
                    const hits = window.SITE_INDEX.filter(p => (p.title + ' ' + p.description).toLowerCase().includes(q)).slice(0, 8); 
                    hits.forEach(p => {
                        const a = document.createElement('a');
                        a.href = rootPath + (p.file || p.url || '');
                        a.style.cssText = "display: block; padding: 12px 16px; border-bottom: 1px solid var(--ds-border-light); text-decoration: none; color: var(--ds-text-title); font-size: 13px;";
                        a.innerHTML = `<strong style="display:block; margin-bottom: 4px;">${p.title}</strong><span style="color: var(--ds-text-body); font-size: 12px;">${p.description}</span>`;
                        a.onmouseover = () => a.style.backgroundColor = "var(--ds-bg-page)";
                        a.onmouseout = () => a.style.backgroundColor = "transparent";
                        box.appendChild(a);
                    });
                    if(!hits.length) { box.innerHTML = '<div style="padding: 12px 16px; font-size: 13px; color: var(--ds-text-body);">Sin resultados.</div>'; }
                    box.style.display = 'block';
                }
            });
            document.addEventListener('click', (e) => {
                const box = document.getElementById('searchResults');
                if(box && !box.contains(e.target) && e.target !== newSearchInput) box.style.display = 'none';
            });
        }
    }

    // 3. Inyectar Footer Apple
    const oldFooter = document.querySelector('footer.footer');
    if (oldFooter) {
        const appleFooter = document.createElement('footer');
        appleFooter.style.cssText = "background-color: var(--ds-bg-page); border-top: 1px solid var(--ds-border-light); padding: 40px 20px; font-size: 12px; color: var(--ds-text-body); margin-top: 80px;";
        appleFooter.innerHTML = `
            <div style="max-width: 1000px; margin: 0 auto;">
                <div style="border-bottom: 1px solid var(--ds-border-light); padding-bottom: 20px; margin-bottom: 20px;">
                    <strong>elastomeros.org</strong> — Enciclopedia técnica industrial independiente.
                </div>
                <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 20px;">
                    <p>Copyright © ${new Date().getFullYear()} elastomeros.org. Todos los derechos reservados.</p>
                    <div style="display: flex; gap: 16px;">
                        <a href="${rootPath}mapa/index.html" style="color: var(--ds-text-body); text-decoration: none;">Mapa del sitio</a>
                        <a href="${rootPath}rutas/index.html" style="color: var(--ds-text-body); text-decoration: none;">Rutas de lectura</a>
                    </div>
                </div>
            </div>
        `;
        oldFooter.replaceWith(appleFooter);
    }

    // 4. LÓGICA DE MODO OSCURO (Recuperada de ds-ui.js)
    const rootHtml = document.documentElement;
    const storedTheme = localStorage.getItem('ds-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
        rootHtml.classList.add('ds-dark');
    }

    const themeToggleBtn = document.getElementById('ds-theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            rootHtml.classList.toggle('ds-dark');
            const isDark = rootHtml.classList.contains('ds-dark');
            localStorage.setItem('ds-theme', isDark ? 'dark' : 'light');
        });
    }

    // 5. ANIMACIONES SUAVES APPLE AL HACER SCROLL
    const elementsToAnimate = document.querySelectorAll('.article, .card, .route-card, .tablewrap');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)';
    });

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });

    elementsToAnimate.forEach(el => observer.observe(el));
});