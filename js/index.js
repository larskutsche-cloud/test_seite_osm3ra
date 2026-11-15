// osmera.de - Seitenskript (vorher inline in index.html; ausgelagert wegen Content-Security-Policy ohne 'unsafe-inline')
document.getElementById('nav-logo').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        // --- Mobile Menu Toggle ---
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => menu.classList.add('hidden'));
        });

        // --- Sticky Slideshow Logic ---
        let isTicking = false;

        window.addEventListener('scroll', () => {
            if (!isTicking) {
                window.requestAnimationFrame(() => {
                    const scrollY = window.scrollY;
                    const windowHeight = window.innerHeight;

                    // --- Navbar Dark Mode Logic ---
                    const navbar = document.getElementById('navbar');
                    const darkSections = ['sicherheit', 'abschluss-band'].map(id => document.getElementById(id)).filter(Boolean);
                    if (navbar && darkSections.length) {
                        const navRect = navbar.getBoundingClientRect();
                        const overDark = darkSections.some(section => {
                            const darkRect = section.getBoundingClientRect();
                            return navRect.top + navRect.height / 2 >= darkRect.top && navRect.top <= darkRect.bottom;
                        });
                        navbar.classList.toggle('nav-dark-mode', overDark);
                    }

                    // --- Security Graphic Scroll-Linked Animation ---
                    const securityGraphic = document.getElementById('security-graphic');
                    if (securityGraphic) {
                        const rect = securityGraphic.getBoundingClientRect();
                        
                        const startScroll = windowHeight * 0.75;
                        const endScroll = windowHeight * -0.15;
                        
                        let animProgress = (startScroll - rect.top) / (startScroll - endScroll);
                        animProgress = Math.max(0, Math.min(1, animProgress));

                        const graphicTop = securityGraphic.getBoundingClientRect().top;
                        const yExport = document.getElementById('anchor-export').getBoundingClientRect().top - graphicTop;
                        const yBridge = document.getElementById('anchor-bridge').getBoundingClientRect().top - graphicTop;
                        const yConnector = document.getElementById('anchor-connector').getBoundingClientRect().top - graphicTop;

                        const pktKlartext = document.getElementById('anim-klartext');
                        const pktToken = document.getElementById('anim-token');
                        const uiExport = document.getElementById('ui-export-box');
                        const uiConnector = document.getElementById('ui-connector');
                        const uiBridge = document.getElementById('ui-bridge');

                        uiExport.style.boxShadow = 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)';
                        uiExport.style.borderColor = 'rgba(51, 65, 85, 0.3)';
                        uiConnector.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                        uiConnector.style.borderColor = 'rgba(16, 185, 129, 0.5)';
                        if (uiBridge) {
                            uiBridge.style.boxShadow = '0 4px 20px rgba(2, 132, 199, 0.3)';
                            uiBridge.style.borderColor = 'rgba(56, 189, 248, 0.5)';
                        }

                        if (animProgress > 0.0 && animProgress < 0.20) {
                            uiExport.style.boxShadow = '0 0 15px rgba(148, 163, 184, 0.5)';
                            uiExport.style.borderColor = 'rgba(148, 163, 184, 0.8)';
                        }

                        if (animProgress >= 0.10 && animProgress <= 0.45) {
                            let travelProgress = Math.max(0, Math.min(1, (animProgress - 0.10) / 0.30));
                            let currentY = yExport + (yBridge - yExport) * travelProgress;
                            pktKlartext.style.transform = `translateX(-50%) translateY(${currentY - 15}px)`; 
                            
                            if (animProgress < 0.15) {
                                pktKlartext.style.opacity = (animProgress - 0.10) / 0.05;
                            } else if (animProgress > 0.35) {
                                pktKlartext.style.opacity = 1 - ((animProgress - 0.35) / 0.10);
                            } else {
                                pktKlartext.style.opacity = 1;
                            }
                        } else {
                            pktKlartext.style.opacity = 0;
                        }

                        if (uiBridge && animProgress >= 0.35 && animProgress <= 0.55) {
                            uiBridge.style.boxShadow = '0 0 30px rgba(56, 189, 248, 0.8)';
                            uiBridge.style.borderColor = 'rgba(56, 189, 248, 1)';
                        }

                        if (animProgress >= 0.45 && animProgress <= 0.95) {
                            let travelProgress = Math.max(0, Math.min(1, (animProgress - 0.45) / 0.50));
                            let currentY = yBridge + (yConnector - yBridge) * travelProgress;
                            pktToken.style.transform = `translateX(-50%) translateY(${currentY - 15}px)`;
                            
                            if (animProgress < 0.50) {
                                pktToken.style.opacity = (animProgress - 0.45) / 0.05;
                            } else if (animProgress > 0.85) {
                                pktToken.style.opacity = 1 - ((animProgress - 0.85) / 0.10);
                                uiConnector.style.boxShadow = '0 0 30px rgba(16, 185, 129, 1)';
                                uiConnector.style.borderColor = '#6ee7b7';
                            } else {
                                pktToken.style.opacity = 1;
                            }
                        } else {
                            pktToken.style.opacity = 0;
                        }
                    }

                    isTicking = false;
                });
                isTicking = true;
            }
        });

        // --- Canvas Network Animation ---
        const canvas = document.getElementById('bg-canvas');
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let lastScrollY = window.scrollY;

        function resizeCanvas() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        }

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.baseY = this.y;
            }
            update(scrollDelta) {
                this.x += this.vx;
                this.y += this.vy;
                this.y -= scrollDelta * 0.15;

                if (this.x < 0) this.x = width;
                if (this.x > width) this.x = 0;
                if (this.y < 0) this.y = height;
                if (this.y > height) this.y = 0;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(148, 163, 184, 0.4)';
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            const density = window.innerWidth < 768 ? 20000 : 15000;
            const numParticles = Math.floor((width * height) / density); 
            for (let i = 0; i < numParticles; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            
            const currentScrollY = window.scrollY;
            const scrollDelta = currentScrollY - lastScrollY;
            lastScrollY = currentScrollY;

            particles.forEach(p => p.update(scrollDelta));
            
            const connectDistance = 150;
            for (let i = 0; i < particles.length; i++) {
                particles[i].draw();
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < connectDistance) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        const opacity = 1 - (distance / connectDistance);
                        ctx.strokeStyle = `rgba(2, 132, 199, ${opacity * 0.25})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animate);
        }

        window.addEventListener('resize', () => {
            clearTimeout(window.resizeTimer);
            window.resizeTimer = setTimeout(() => {
                resizeCanvas();
                initParticles();
            }, 200);
        });
        
        resizeCanvas();
        initParticles();
        animate();

        // --- Robust Smooth Scrolling ---
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    
                    const menu = document.getElementById('mobile-menu');
                    if (menu && !menu.classList.contains('hidden')) {
                        menu.classList.add('hidden');
                    }
                    
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Ausklappbare Modul-Kacheln: Hover (Maus) öffnet, Klick/Tippen oder Knopf hält offen bzw. schließt
        (function () {
            var cards = document.querySelectorAll('.expand-card');
            if (!cards.length) return;
            var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
            function render(card) {
                var open = card._hover || card._pinned;
                card.classList.toggle('is-open', open);
                var b = card.querySelector('.expand-toggle');
                if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
            }
            cards.forEach(function (card) {
                card._hover = false; card._pinned = false;
                card.addEventListener('mouseenter', function () { if (fine.matches) { card._hover = true; render(card); } });
                card.addEventListener('mouseleave', function () { card._hover = false; render(card); });
                card.addEventListener('click', function () {
                    var sel = window.getSelection && window.getSelection().toString();
                    if (sel) return; // Textmarkierung nicht als Klick werten
                    card._pinned = !card._pinned; render(card);
                });
            });
        })();

        // --- Ihr Mehrwert (#vorteile): Rollen-Auswahl, Hintergrund-Schimmer ---
        (function () {
            const root = document.getElementById('vorteile');
            if (!root) return;
            const $$ = (s) => Array.from(root.querySelectorAll(s));
            const items = $$('.mw-item'), list = $$('.mw-al-i'), chips = $$('.mw-chp');
            const N = items.length;
            const mqD = window.matchMedia('(min-width:1024px)'), mqT = window.matchMedia('(min-width:640px)');
            const mode = () => (mqD.matches ? 'd' : (mqT.matches ? 't' : 'p'));
            let cur = 0, stopAuto = null;

            // Hintergrund: weiche Farbflächen gleichmäßig über die ganze Höhe, Blau rechts, warmer Farbspot links
            const FLIP = true, WARM = -16;
            function paintBg() {
                let fx = root.querySelector(':scope > .mw-bg');
                if (!fx) { fx = document.createElement('div'); fx.className = 'mw-bg'; fx.setAttribute('aria-hidden', 'true'); root.insertBefore(fx, root.firstChild); }
                const H = root.offsetHeight, W = root.offsetWidth; if (!H) return;
                const R = Math.max(2, Math.round(H / 620)), size = Math.max(520, Math.min(W * .62, 920)), step = H / R;
                // Ohne style-Attribut im HTML-Text (CSP): Elemente einzeln anlegen, Werte per CSSOM setzen
                const frag = document.createDocumentFragment();
                const blob = (x, y, s, col) => {
                    if (FLIP) x = 100 - x;
                    if (col === '--mw-w1' || col === '--mw-w2') x += WARM;
                    const el = document.createElement('i');
                    el.style.setProperty('left', x.toFixed(1) + '%');
                    el.style.setProperty('top', Math.round(y) + 'px');
                    el.style.setProperty('width', Math.round(s) + 'px');
                    el.style.setProperty('height', Math.round(s) + 'px');
                    el.style.setProperty('--col', 'var(' + col + ')');
                    frag.appendChild(el);
                };
                for (let j = 0; j < R; j++) {
                    const y = (j + .5) * step, odd = j % 2;
                    blob(odd ? 6 : 14, y, size, '--mw-b1'); blob(odd ? 90 : 82, y + step * .5, size * .95, '--mw-w1');
                    blob(odd ? 30 : 22, y + step * .78, size * .78, '--mw-b2'); blob(odd ? 74 : 80, y + step * .12, size * .72, '--mw-w2'); blob(50, y + step * .42, size * .9, '--mw-m1');
                }
                fx.replaceChildren(frag);
            }
            paintBg();
            if ('ResizeObserver' in window) { let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(paintBg, 120); }).observe(root); }

            function setChips(i, auto) {
                chips.forEach((c, k) => { c.classList.toggle('on', k === i); c.classList.remove('auto'); c.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
                const on = chips[i];
                if (auto && on) { void on.offsetWidth; on.classList.add('auto'); }
                const box = on && on.parentNode;
                if (box && box.scrollWidth > box.clientWidth) box.scrollTo({ left: on.offsetLeft - (box.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' });
            }
            function openAcc(i) {
                items.forEach((it, k) => { const o = k === i; it.classList.toggle('open', o); it.querySelector('.mw-acc-h').setAttribute('aria-expanded', o ? 'true' : 'false'); });
            }
            function apply(i, auto) {
                cur = i;
                items.forEach((it, k) => it.classList.toggle('on', k === i));
                list.forEach((it, k) => it.classList.toggle('on', k === i));
                setChips(i, auto && mode() === 't');
            }

            // Desktop: die Karte, die der Bildschirmmitte am nächsten ist, ist aktiv
            let tick = false;
            function upd() {
                if (mode() !== 'd') return;
                const vh = innerHeight; let best = 0, bd = 1e9;
                items.forEach((c, i) => { const r = c.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - vh * .5); if (r.bottom > vh * .2 && r.top < vh * .85 && d < bd) { bd = d; best = i; } });
                const f = items[0].getBoundingClientRect(), l = items[N - 1].getBoundingClientRect();
                if (f.top > vh * .55) best = 0;
                if (l.bottom < vh * .5) best = N - 1;
                apply(best);
            }
            addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { upd(); tick = false; }); } }, { passive: true });
            list.forEach((it, i) => it.addEventListener('click', () => { const r = items[i].getBoundingClientRect(); scrollTo({ top: scrollY + r.top - (innerHeight - r.height) / 2, behavior: 'smooth' }); }));

            // Tablet: Chips wählen die Karte, Wischen wechselt, zunächst alle 7 Sekunden
            chips.forEach((c, k) => c.addEventListener('click', () => { apply(k); if (stopAuto) stopAuto(); }));
            const cardsBox = root.querySelector('.mw-cards');
            let x0 = 0, y0 = 0;
            cardsBox.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
            cardsBox.addEventListener('touchend', (e) => {
                if (mode() !== 't') return;
                const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
                if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) { apply((cur + (dx < 0 ? 1 : N - 1)) % N); if (stopAuto) stopAuto(); }
            }, { passive: true });
            (function () {
                let timer = null, stopped = false;
                const start = () => { if (stopped || timer) return; timer = setInterval(() => { if (mode() === 't') apply((cur + 1) % N, true); }, 7000); };
                stopAuto = () => { stopped = true; clearInterval(timer); timer = null; };
                const box = root.querySelector('.mw-chips');
                if (box && 'IntersectionObserver' in window) new IntersectionObserver((en) => { if (en[0].isIntersecting) start(); else { clearInterval(timer); timer = null; } }, { threshold: .35 }).observe(box);
            })();

            // Handy: Akkordeon, immer nur eine Rolle offen
            items.forEach((it, k) => it.querySelector('.mw-acc-h').addEventListener('click', () => {
                if (it.classList.contains('open')) { openAcc(-1); return; }
                apply(k); openAcc(k);
                setTimeout(() => it.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 480);
            }));

            const sync = () => { const m = mode(); if (m === 'd') upd(); else if (m === 't') apply(cur, true); else openAcc(cur); };
            [mqD, mqT].forEach((mq) => mq.addEventListener('change', sync));
            addEventListener('resize', () => { if (mode() === 'd') upd(); });
            apply(0, true); openAcc(0); sync();
        })();
