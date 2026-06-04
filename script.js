        /* ==========================================================================
           A. APPLICATION INITIALIZATION & PRELOADER MANAGEMENT
           ========================================================================== */
        window.addEventListener('DOMContentLoaded', () => {
            // Initialize Interactive Canvas Backdrop Environment
            initParticleCanvas();
            
            // Wire up UI element Scroll Trigger Observers
            setupScrollReveal();

            // Simulate Asset Array Processing Sequence for Preloader
            setTimeout(() => {
                const preloader = document.getElementById('preloader');
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
                // Trigger stats count execution on immediate active visible zone
                runStatsCounter();
            }, 1200);
        });

        /* ==========================================================================
           B. EXCLUSIVE SINGLE-PAGE APPLICATION VIEW ROUTER (SPA Engine)
           ========================================================================== */
        function switchPage(pageId) {
            // Close active fullscreen menu interface cleanly
            toggleMenu(false);

            // Deactivate existing visible view nodes
            const pages = document.querySelectorAll('.page-view');
            pages.forEach(page => page.classList.remove('active-page'));

            // Target and transition to specific requested container view state
            const targetPage = document.getElementById(pageId);
            if(targetPage) {
                targetPage.classList.add('active-page');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                
                // Fire dynamic animations inside target views
                setTimeout(() => {
                    setupScrollReveal();
                    if(pageId === 'home') runStatsCounter();
                }, 50);
            }
        }

        /* ==========================================================================
           C. NAVIGATION HAMBURGER TRACKING CONTROLLER
           ========================================================================== */
        const menuToggle = document.getElementById('menuToggle');
        const mainMenu = document.getElementById('mainMenu');

        menuToggle.addEventListener('click', () => {
            const isOpen = mainMenu.classList.contains('open');
            toggleMenu(!isOpen);
        });

        function toggleMenu(state) {
            if(state) {
                menuToggle.classList.add('active');
                mainMenu.classList.add('open');
                menuToggle.setAttribute('aria-expanded', 'true');
                mainMenu.setAttribute('aria-hidden', 'false');
            } else {
                menuToggle.classList.remove('active');
                mainMenu.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                mainMenu.setAttribute('aria-hidden', 'true');
            }
        }

        /* ==========================================================================
           D. HIGH-PERFORMANCE INTERACTIVE HERO BACKGROUND CANVAS ENGINE
           ========================================================================== */
        function initParticleCanvas() {
            const canvas = document.getElementById('hero-canvas');
            const ctx = canvas.getContext('2d');
            let particlesArray = [];

            function resizeCanvas() {
                canvas.width = canvas.parentElement.offsetWidth;
                canvas.height = canvas.parentElement.offsetHeight;
            }
            window.addEventListener('resize', resizeCanvas);
            resizeCanvas();

            class Particle {
                constructor() {
                    this.x = Math.random() * canvas.width;
                    this.y = Math.random() * canvas.height;
                    this.size = Math.random() * 3 + 1;
                    this.speedX = Math.random() * 0.8 - 0.4;
                    this.speedY = Math.random() * 0.8 - 0.4;
                }
                update() {
                    this.x += this.speedX;
                    this.y += this.speedY;

                    if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
                    if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
                }
                draw() {
                    ctx.fillStyle = 'rgba(0, 217, 255, 0.4)';
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            function setupParticles() {
                particlesArray = [];
                const particleCount = Math.min(60, Math.floor(canvas.width / 20));
                for (let i = 0; i < particleCount; i++) {
                    particlesArray.push(new Particle());
                }
            }

            function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                particlesArray.forEach(p => {
                    p.update();
                    p.draw();
                });
                requestAnimationFrame(animate);
            }

            setupParticles();
            animate();
            window.addEventListener('resize', setupParticles);
        }

        /* ==========================================================================
           E. INTERSECTION OBSERVER SCROLL REVEAL UTILITY FRAMEWORK
           ========================================================================== */
        function setupScrollReveal() {
            const revealElements = document.querySelectorAll('.reveal');
            
            const observerOptions = {
                root: null,
                threshold: 0.1,
                rootMargin: '0px'
            };

            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if(entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            revealElements.forEach(el => observer.observe(el));
        }

        /* ==========================================================================
           F. STATISTICS INCREMENTAL METRIC ENGINE
           ========================================================================== */
        function runStatsCounter() {
            const counters = document.querySelectorAll('.stat-number');
            counters.forEach(counter => {
                counter.innerText = '0';
                const target = +counter.getAttribute('data-target');
                const increment = target / 40; 
                
                const updateCounter = () => {
                    const current = +counter.innerText;
                    if (current < target) {
                        counter.innerText = `${Math.ceil(current + increment)}`;
                        setTimeout(updateCounter, 20);
                    } else {
                        counter.innerText = target + (target === 99 ? '%' : '+');
                    }
                };
                updateCounter();
            });
        }

        /* ==========================================================================
           G. SYSTEM LIGHTBOX GALLERY IMAGE INTERACTION INTERFACES
           ========================================================================== */
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');

        function openLightbox(src) {
            lightboxImg.src = src;
            lightbox.style.display = 'flex';
            lightbox.setAttribute('aria-hidden', 'false');
        }

        function closeLightbox() {
            lightbox.style.display = 'none';
            lightbox.setAttribute('aria-hidden', 'true');
            lightboxImg.src = '';
        }

        // Close lightbox via Keyboard Escape key configuration
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.style.display === 'flex') {
                closeLightbox();
            }
        });

        /* ==========================================================================
           H. TESTIMONIAL SLIDER INTERACTION TRACK ENGINE
           ========================================================================== */
        let currentSlideIndex = 0;
        const track = document.getElementById('testimonialTrack');

        function moveCarousel(direction) {
            const slides = document.querySelectorAll('.carousel-slide');
            const totalSlides = slides.length;
            
            currentSlideIndex += direction;
            
            if (currentSlideIndex >= totalSlides) currentSlideIndex = 0;
            if (currentSlideIndex < 0) currentSlideIndex = totalSlides - 1;
            
            track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
        }