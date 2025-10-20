// ===== GLOBAL STATE =====
let currentLanguage = 'en';
let currentTestimonialIndex = 0;

// ===== DOM ELEMENTS =====
const menuToggle = document.getElementById('menuToggle');
const sideMenu = document.getElementById('sideMenu');
const menuOverlay = document.getElementById('menuOverlay');
const langToggle = document.getElementById('langToggle');
const currentLangSpan = document.getElementById('currentLang');
const menuItems = document.querySelectorAll('.menu-item');

// ===== MENU TOGGLE =====
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    sideMenu.classList.toggle('active');
    menuOverlay.classList.toggle('active');
});

// Close menu when clicking overlay
menuOverlay.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    sideMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
});

// Close menu when clicking outside (backup)
document.addEventListener('click', (e) => {
    if (!sideMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        sideMenu.classList.remove('active');
        menuOverlay.classList.remove('active');
    }
});

// ===== SMOOTH SCROLL & MENU HIGHLIGHTING =====
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        const sectionId = item.dataset.section;
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
            // Close menu on navigation
            menuToggle.classList.remove('active');
            sideMenu.classList.remove('active');
            menuOverlay.classList.remove('active');
        }
    });
});

document.addEventListener('click', function(e) {
    // Handle CTA button clicks
    const ctaButton = e.target.closest('.cta-button');
    if (ctaButton && ctaButton.dataset.section) {
        const sectionId = ctaButton.dataset.section;
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });
    menuItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === current) {
            item.classList.add('active');
        }
    });
});

// Set Home as active on page load
window.addEventListener('DOMContentLoaded', () => {
    const homeMenuItem = document.querySelector('.menu-item[data-section="hero"]');
    if (homeMenuItem) {
        homeMenuItem.classList.add('active');
    }
});

// ===== LANGUAGE SWITCHING =====
langToggle.addEventListener('click', () => {
    currentLanguage = currentLanguage === 'en' ? 'es' : 'en';
    currentLangSpan.textContent = currentLanguage.toUpperCase();
    updateLanguage();
});

function updateLanguage() {
    document.querySelectorAll('[data-en]').forEach(element => {
        const text = element.getAttribute(`data-${currentLanguage}`);
        if (text) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = text;
            } else if (element.tagName === 'SELECT') {
                // Skip select elements - handle options separately
            } else if (element.tagName === 'OPTION') {
                element.textContent = text;
            } else {
                element.textContent = text;
            }
        }
    });
}

// ===== PARTICLE CANVAS =====
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() * 1.5 - 0.75) * 1.5;  // 1.5x faster
        this.speedY = (Math.random() * 1.5 - 0.75) * 1.5;  // 1.5x faster
        this.opacity = Math.random() * 0.5 + 0.2;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
    }
    draw() {
        ctx.fillStyle = `rgba(0, 240, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

let particles = [];
const particleCount = 100;

function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 150) {
                ctx.strokeStyle = `rgba(0, 240, 255, ${0.2 - distance / 750})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    document.querySelectorAll('.parallax-layer').forEach((layer, index) => {
        const speed = (index + 1) * 0.3;
        layer.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== LOAD SECTIONS =====
window.addEventListener('DOMContentLoaded', () => {
    loadAllSections();
    
    // Set current year in footer
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

function loadAllSections() {
    const container = document.getElementById('sectionsContainer');
    if (!container) return;
    
    // Load About section first
    loadAboutSection();
    // Then load dynamic sections
    loadProjects();
    loadTestimonials();
    loadContactForm();
    // Apply translations
    updateLanguage();
}

function loadAboutSection() {
    const aboutHTML = `
    <section id="about" class="section about-section">
        <div class="parallax-layer layer-4"></div>
        <div class="container">
            <h2 class="section-title">
                <svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span data-en="About Me" data-es="Acerca de Mí">About Me</span>
            </h2>
            <div class="about-content">
                <div class="about-text">
                    <h3 data-en="Hi, I'm Andres" data-es="Hola, soy Andres">Hi, I'm Andres</h3>
                    <p data-en="a web designer passionate about creating ✏️ digital solutions that help businesses grow. Artificial Intelligence helps me deliver projects faster and with high quality." data-es="un diseñador web apasionado por crear ✏️ soluciones digitales que ayudan a las empresas a crecer. La Inteligencia Artificial me ayuda a entregar proyectos más rápido y con alta calidad.">
                        a web designer passionate about creating ✏️ digital solutions that help businesses grow. Artificial Intelligence helps me deliver projects faster and with high quality.
                    </p>
                    <p data-en="I have experience setting up 🛡️ secure hosting and advising on 👑 custom domains. My goal is for your website to not only look professional but also function and deliver results from day one." data-es="Tengo experiencia configurando 🛡️ hosting seguro y asesorando sobre 👑 dominios personalizados. Mi objetivo es que tu sitio web no solo se vea profesional, sino que también funcione y entregue resultados desde el primer día.">
                        I have experience setting up 🛡️ secure hosting and advising on 👑 custom domains. My goal is for your website to not only look professional but also function and deliver results from day one.
                    </p>
                    
                    <div class="strengths">
                        <h4 data-en="Core Strengths" data-es="Fortalezas Principales">Core Strengths</h4>
                        <div class="strength-grid">
                            <div class="strength-item glow-hover">
                                <svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polyline points="16 18 22 12 16 6"></polyline>
                                    <polyline points="8 6 2 12 8 18"></polyline>
                                </svg>
                                <span data-en="Clean Code" data-es="Código Limpio">Clean Code</span>
                            </div>
                            <div class="strength-item glow-hover">
                                <svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
                                </svg>
                                <span data-en="Performance" data-es="Rendimiento">Performance</span>
                            </div>
                            <div class="strength-item glow-hover">
                                <svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                                    <line x1="8" y1="21" x2="16" y2="21"></line>
                                    <line x1="12" y1="17" x2="12" y2="21"></line>
                                </svg>
                                <span data-en="Responsive" data-es="Responsivo">Responsive</span>
                            </div>
                            <div class="strength-item glow-hover">
                                <svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                </svg>
                                <span data-en="Secure" data-es="Seguro">Secure</span>
                            </div>
                        </div>
                    </div>

                    <div class="skills">
                        <h4 data-en="Technical Skills" data-es="Habilidades Técnicas">Technical Skills</h4>
                        <div class="skill-tags">
                            <span class="skill-tag glow-hover">React</span>
                            <span class="skill-tag glow-hover">Vue.js</span>
                            <span class="skill-tag glow-hover">Next.js</span>
                            <span class="skill-tag glow-hover">Node.js</span>
                            <span class="skill-tag glow-hover">TypeScript</span>
                            <span class="skill-tag glow-hover">JavaScript ES6+</span>
                            <span class="skill-tag glow-hover">HTML5/CSS3</span>
                            <span class="skill-tag glow-hover">Tailwind CSS</span>
                            <span class="skill-tag glow-hover">SASS/SCSS</span>
                            <span class="skill-tag glow-hover">WebGL/Three.js</span>
                            <span class="skill-tag glow-hover">GSAP Animation</span>
                            <span class="skill-tag glow-hover">REST APIs</span>
                            <span class="skill-tag glow-hover">GraphQL</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
    
    document.getElementById('sectionsContainer').innerHTML = aboutHTML + '<div id="projectsPlaceholder"></div><div id="testimonialsPlaceholder"></div><div id="contactPlaceholder"></div>';
}

function loadProjects() {
    const projectsData = [
        { title: { en: 'AI-Powered E-Commerce Platform', es: 'Plataforma E-Commerce con IA' }, description: { en: 'Modern shopping experience with AI recommendations and real-time inventory management', es: 'Experiencia de compra moderna con recomendaciones de IA y gestión de inventario en tiempo real' }, image: 'project1.png', rating: 5, reviews: 127, tags: ['React', 'Node.js', 'AI/ML'] },
        { title: { en: 'Real-Time Collaboration Dashboard', es: 'Panel de Colaboración en Tiempo Real' }, description: { en: 'Enterprise-grade dashboard with live updates and team collaboration features', es: 'Panel de nivel empresarial con actualizaciones en vivo y funciones de colaboración en equipo' }, image: 'project2.jpg', rating: 5, reviews: 94, tags: ['Vue.js', 'WebSocket', 'D3.js'] },
        { title: { en: 'Crypto Trading Platform', es: 'Plataforma de Trading de Cripto' }, description: { en: 'Secure cryptocurrency exchange with advanced charting and portfolio management', es: 'Intercambio seguro de criptomonedas con gráficos avanzados y gestión de portafolio' }, image: 'project3.jpg', rating: 5, reviews: 156, tags: ['Next.js', 'Blockchain', 'Charts'] },
        { title: { en: 'Healthcare Management System', es: 'Sistema de Gestión de Salud' }, description: { en: 'HIPAA-compliant patient management system with telemedicine features', es: 'Sistema de gestión de pacientes compatible con HIPAA con funciones de telemedicina' }, image: 'project4.jpg', rating: 5, reviews: 83, tags: ['React', 'Security', 'WebRTC'] },
        { title: { en: 'Social Media Analytics Platform', es: 'Plataforma de Análisis de Redes Sociales' }, description: { en: 'Comprehensive social analytics with AI-powered insights and reporting', es: 'Análisis social integral con información impulsada por IA y reportes' }, image: 'hero2.jpg', rating: 5, reviews: 112, tags: ['Angular', 'Analytics', 'AI'] },
        { title: { en: 'FinTech Mobile Application', es: 'Aplicación Móvil FinTech' }, description: { en: 'Banking app with biometric authentication and instant transfers', es: 'App bancaria con autenticación biométrica y transferencias instantáneas' }, image: 'hero3.jpg', rating: 5, reviews: 145, tags: ['React Native', 'Security', 'Finance'] }
    ];

    const projectsHTML = `<section id="projects" class="section projects-section"><div class="parallax-layer layer-5"></div><div class="container"><h2 class="section-title"><svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg><span data-en="Featured Projects" data-es="Proyectos Destacados">Featured Projects</span></h2><div class="projects-grid">${projectsData.map(p => `<div class="project-card glow-hover floating"><div class="project-image"><img src="${p.image}" alt="${p.title.en}" loading="lazy"><div class="project-overlay"><button class="view-project-btn" data-en="View Project" data-es="Ver Proyecto">View Project</button></div></div><div class="project-content"><h3 data-en="${p.title.en}" data-es="${p.title.es}">${currentLanguage === 'es' ? p.title.es : p.title.en}</h3><p data-en="${p.description.en}" data-es="${p.description.es}">${currentLanguage === 'es' ? p.description.es : p.description.en}</p><div class="project-rating"><div class="stars">${'<svg class="star filled" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>'.repeat(p.rating)}</div><span class="review-count">(${p.reviews} <span data-en="reviews" data-es="reseñas">${currentLanguage === 'es' ? 'reseñas' : 'reviews'}</span>)</span></div><div class="project-tags">${p.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div></div></div>`).join('')}</div></div></section>`;
    
    document.getElementById('projectsPlaceholder').outerHTML = projectsHTML;
    updateLanguage();
}

function loadTestimonials() {
    const testimonialsData = [
        { name: 'Sarah Johnson', handle: '@sarahjdev', avatar: 'https://i.pravatar.cc/150?img=1', social: 'LinkedIn', location: 'San Francisco, CA', date: '2024-12-15', rating: 5, text: { en: 'Working with Andres was a game-changer! The e-commerce platform exceeded expectations. Remarkable attention to detail!', es: '¡Trabajar con Andres fue un cambio total! La plataforma superó expectativas. ¡Notable atención al detalle!' }, verified: true },
        { name: 'Michael Chen', handle: '@mchen_tech', avatar: 'https://i.pravatar.cc/150?img=12', social: 'Twitter', location: 'New York, NY', date: '2024-11-28', rating: 5, text: { en: 'Incredible developer! Dashboard delivered ahead of schedule with zero bugs. Flawless implementation!', es: '¡Desarrollador increíble! Panel entregado antes de plazo sin errores. ¡Implementación impecable!' }, verified: true },
        { name: 'Emily Rodriguez', handle: '@emilyrodriguez', avatar: 'https://i.pravatar.cc/150?img=5', social: 'Facebook', location: 'Miami, FL', date: '2024-12-03', rating: 5, text: { en: 'Best investment! The crypto platform handles thousands of transactions seamlessly. Top-notch security!', es: '¡Mejor inversión! La plataforma cripto maneja miles de transacciones sin problemas. ¡Seguridad de primera!' }, verified: true },
        { name: 'David Park', handle: '@davidpark_health', avatar: 'https://i.pravatar.cc/150?img=13', social: 'Instagram', location: 'Seattle, WA', date: '2024-11-20', rating: 5, text: { en: 'HIPAA compliant and user-friendly! Telemedicine features work perfectly across all devices.', es: '¡Compatible con HIPAA y fácil de usar! Funciones de telemedicina funcionan perfectamente en todos los dispositivos.' }, verified: true },
        { name: 'Lisa Thompson', handle: '@lisathompson_marketing', avatar: 'https://i.pravatar.cc/150?img=9', social: 'Pinterest', location: 'Austin, TX', date: '2024-12-08', rating: 5, text: { en: 'Social analytics platform transformed our campaigns. Saves us hours every week!', es: 'Plataforma de análisis transformó nuestras campañas. ¡Nos ahorra horas cada semana!' }, verified: true },
        { name: 'James Williams', handle: '@jwilliams_fintech', avatar: 'https://i.pravatar.cc/150?img=14', social: 'Reddit', location: 'Boston, MA', date: '2024-11-15', rating: 5, text: { en: 'Exceptional work on mobile banking app! Biometric integration is seamless. Highly recommend!', es: '¡Trabajo excepcional en app bancaria! Integración biométrica es perfecta. ¡Recomiendo altamente!' }, verified: true }
    ];

    const videoTestimonials = [
        { name: 'Mark Thompson', title: { en: 'CEO, Tech Innovators', es: 'CEO, Tech Innovators' }, video: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9a064f3ae35579b2bbdf&profile_id=164&oauth2_token_id=57447761', thumbnail: 'https://i.pravatar.cc/300?img=33', subtitle: { en: 'Andres delivered our platform ahead of schedule with exceptional quality.', es: 'Andres entregó nuestra plataforma antes de plazo con calidad excepcional.' } },
        { name: 'Rachel Martinez', title: { en: 'Founder, Digital Solutions', es: 'Fundadora, Digital Solutions' }, video: 'https://player.vimeo.com/external/395261525.sd.mp4?s=82138e3b88a5aae7ef7c324365eef61f5db5c521&profile_id=164&oauth2_token_id=57447761', thumbnail: 'https://i.pravatar.cc/300?img=26', subtitle: { en: 'The best developer I\'ve worked with. Highly professional!', es: 'El mejor desarrollador con quien he trabajado. ¡Altamente profesional!' } },
        { name: 'Kevin Lee', title: { en: 'CTO, StartupHub', es: 'CTO, StartupHub' }, video: 'https://player.vimeo.com/external/373787302.sd.mp4?s=89f3a6dd4b95b42f8edb1b8ed2c5e0c0f7c8b0e1&profile_id=164&oauth2_token_id=57447761', thumbnail: 'https://i.pravatar.cc/300?img=51', subtitle: { en: 'Outstanding work! Our app performance improved by 300%.', es: '¡Trabajo excepcional! Nuestro rendimiento mejoró 300%.' } }
    ];

    const testimonialsHTML = `<section id="testimonials" class="section testimonials-section"><div class="container"><h2 class="section-title"><svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg><span data-en="Client Testimonials" data-es="Testimonios de Clientes">Client Testimonials</span></h2><div class="video-testimonials"><h3 class="subsection-title" data-en="Video Testimonials" data-es="Testimonios en Video">Video Testimonials</h3><div class="video-grid">${videoTestimonials.map((v, i) => `<div class="video-card" data-video-index="${i}"><div class="video-thumbnail"><img src="${v.thumbnail}" alt="${v.name}"><div class="play-overlay"><svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div></div><div class="video-info"><h4>${v.name}</h4><p class="video-title" data-en="${v.title.en}" data-es="${v.title.es}">${currentLanguage === 'es' ? v.title.es : v.title.en}</p></div></div>`).join('')}</div></div><div class="testimonials-carousel"><div class="testimonials-track" id="testimonialsTrack">${testimonialsData.map(t => `<div class="testimonial-card"><div class="testimonial-header"><img src="${t.avatar}" alt="${t.name}" class="testimonial-avatar"><div class="testimonial-info"><h4>${t.name}</h4><div class="testimonial-meta"><span class="social-badge"><svg class="icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>${t.social}</span><span>${t.handle}</span></div></div></div><div class="testimonial-content"><div class="testimonial-rating">${'<svg class="star filled" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>'.repeat(t.rating)}</div><p class="testimonial-text" data-en="${t.text.en}" data-es="${t.text.es}">${t.text.en}</p></div><div class="testimonial-footer"><span>${t.location}</span><span>${t.date}</span>${t.verified ? '<span class="verified-badge"><svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg><span data-en="Verified" data-es="Verificado">Verified</span></span>' : ''}</div></div>`).join('')}</div><div class="carousel-controls"><button class="carousel-btn" id="prevBtn"><svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg></button><button class="carousel-btn" id="nextBtn"><svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></button></div><div class="carousel-dots" id="carouselDots">${testimonialsData.map((_, i) => `<div class="dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>`).join('')}</div></div><div class="video-modal" id="videoModal"><div class="modal-backdrop"></div><div class="modal-content"><button class="modal-close">&times;</button><video class="modal-video" id="modalVideo" controls><source src="" type="video/mp4"></video><div class="video-subtitle" id="videoSubtitle"></div></div></div></div></section>`;
    
    document.getElementById('testimonialsPlaceholder').outerHTML = testimonialsHTML;
    updateLanguage();
    initCarousel();
    initVideoModals();
}

function initCarousel() {
    const track = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');
    
    function updateCarousel() {
        const cardWidth = track.querySelector('.testimonial-card').offsetWidth;
        const gap = 40;
        track.style.transform = `translateX(-${currentTestimonialIndex * (cardWidth + gap)}px)`;
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentTestimonialIndex);
        });
    }
    
    prevBtn.addEventListener('click', () => {
        currentTestimonialIndex = currentTestimonialIndex > 0 ? currentTestimonialIndex - 1 : 5;
        updateCarousel();
    });
    
    nextBtn.addEventListener('click', () => {
        currentTestimonialIndex = currentTestimonialIndex < 5 ? currentTestimonialIndex + 1 : 0;
        updateCarousel();
    });
    
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            currentTestimonialIndex = parseInt(dot.dataset.index);
            updateCarousel();
        });
    });
    
    setInterval(() => {
        currentTestimonialIndex = currentTestimonialIndex < 5 ? currentTestimonialIndex + 1 : 0;
        updateCarousel();
    }, 5000);
}

function initVideoModals() {
    const videoTestimonials = [
        { video: 'https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9a064f3ae35579b2bbdf&profile_id=164&oauth2_token_id=57447761', subtitle: { en: 'Andres delivered our platform ahead of schedule with exceptional quality.', es: 'Andres entregó nuestra plataforma antes de plazo con calidad excepcional.' } },
        { video: 'https://player.vimeo.com/external/395261525.sd.mp4?s=82138e3b88a5aae7ef7c324365eef61f5db5c521&profile_id=164&oauth2_token_id=57447761', subtitle: { en: 'The best developer I\'ve worked with. Highly professional!', es: 'El mejor desarrollador con quien he trabajado. ¡Altamente profesional!' } },
        { video: 'https://player.vimeo.com/external/373787302.sd.mp4?s=89f3a6dd4b95b42f8edb1b8ed2c5e0c0f7c8b0e1&profile_id=164&oauth2_token_id=57447761', subtitle: { en: 'Outstanding work! Our app performance improved by 300%.', es: '¡Trabajo excepcional! Nuestro rendimiento mejoró 300%.' } }
    ];

    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    const videoSubtitle = document.getElementById('videoSubtitle');
    const closeBtn = modal.querySelector('.modal-close');
    const backdrop = modal.querySelector('.modal-backdrop');
    const videoCards = document.querySelectorAll('.video-card');

    videoCards.forEach(card => {
        card.addEventListener('click', () => {
            const index = parseInt(card.dataset.videoIndex);
            const testimonial = videoTestimonials[index];
            
            modalVideo.querySelector('source').src = testimonial.video;
            modalVideo.load();
            videoSubtitle.textContent = currentLanguage === 'es' ? testimonial.subtitle.es : testimonial.subtitle.en;
            
            modal.classList.add('active');
            setTimeout(() => modalVideo.play(), 300);
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        modalVideo.pause();
        modalVideo.currentTime = 0;
    };

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

function loadContactForm() {
    const contactHTML = `<section id="contact" class="section contact-section"><div class="container"><h2 class="section-title"><svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg><span data-en="Get a Free Quote" data-es="Obtener Cotización Gratis">Get a Free Quote</span></h2><div class="contact-content"><div class="success-message" id="successMessage"><p data-en="Thank you! I'll send you a detailed quote within 24 hours." data-es="¡Gracias! Te enviaré una cotización detallada en 24 horas.">Thank you! I'll send you a detailed quote within 24 hours.</p></div><form id="contactForm" method="POST"><input type="hidden" name="access_key" value="771026f5-038e-4128-b73f-075fa85e8ec9"><input type="hidden" name="subject" value="New Quote Request from Portfolio"><input type="hidden" name="from_name" value="Portfolio Contact Form"><input type="checkbox" name="botcheck" class="hidden" style="display: none;"><div class="form-group"><label class="form-label" data-en="Full Name *" data-es="Nombre Completo *">Full Name *</label><input type="text" class="form-input" name="name" data-en="Enter your full name" data-es="Ingresa tu nombre completo" placeholder="Enter your full name" required minlength="2"><span class="form-error" data-en="Please enter your name" data-es="Por favor ingresa tu nombre">Please enter your name</span></div><div class="form-group"><label class="form-label" data-en="Email Address *" data-es="Correo Electrónico *">Email Address *</label><input type="email" class="form-input" name="email" data-en="your@email.com" data-es="tu@correo.com" placeholder="your@email.com" required><span class="form-error" data-en="Please enter a valid email" data-es="Por favor ingresa un correo válido">Please enter a valid email</span></div><div class="form-group"><label class="form-label" data-en="Phone Number (Optional)" data-es="Teléfono (Opcional)">Phone Number (Optional)</label><input type="tel" class="form-input" name="phone" data-en="+1 (555) 000-0000" data-es="+1 (555) 000-0000" placeholder="+1 (555) 000-0000"></div><div class="form-group"><label class="form-label" data-en="Project Type *" data-es="Tipo de Proyecto *">Project Type *</label><select class="form-select" name="project_type" required><option value="" data-en="Select project type" data-es="Selecciona tipo de proyecto">Select project type</option><option value="website" data-en="Website Development" data-es="Desarrollo de Sitio Web">Website Development</option><option value="webapp" data-en="Web Application" data-es="Aplicación Web">Web Application</option><option value="ecommerce" data-en="E-Commerce Store" data-es="Tienda E-Commerce">E-Commerce Store</option><option value="landing" data-en="Landing Page" data-es="Página de Aterrizaje">Landing Page</option><option value="redesign" data-en="Website Redesign" data-es="Rediseño de Sitio">Website Redesign</option><option value="maintenance" data-en="Maintenance/Updates" data-es="Mantenimiento/Actualizaciones">Maintenance/Updates</option><option value="other" data-en="Other" data-es="Otro">Other</option></select><span class="form-error" data-en="Please select a project type" data-es="Por favor selecciona un tipo">Please select a project type</span></div><div class="form-group"><label class="form-label" data-en="Estimated Budget" data-es="Presupuesto Estimado">Estimated Budget</label><select class="form-select" name="budget"><option value="" data-en="Select budget range (Optional)" data-es="Selecciona rango (Opcional)">Select budget range (Optional)</option><option value="500-1000" data-en="$500 - $1,000" data-es="$500 - $1,000">$500 - $1,000</option><option value="300-500" data-en="$300 - $500" data-es="$300 - $500">$300 - $500</option><option value="150-300" data-en="$150 - $300" data-es="$150 - $300">$150 - $300</option><option value="under-150" data-en="Under $150" data-es="Menos de $150">Under $150</option><option value="flexible" data-en="Flexible/Not Sure" data-es="Flexible/No Estoy Seguro">Flexible/Not Sure</option></select></div><div class="form-group"><label class="form-label" data-en="Timeline/Deadline" data-es="Plazo/Fecha Límite">Timeline/Deadline</label><select class="form-select" name="timeline"><option value="" data-en="When do you need this? (Optional)" data-es="¿Cuándo lo necesitas? (Opcional)">When do you need this? (Optional)</option><option value="asap" data-en="ASAP (Within 2 weeks)" data-es="Lo antes posible (2 semanas)">ASAP (Within 2 weeks)</option><option value="1month" data-en="Within 1 month" data-es="En 1 mes">Within 1 month</option><option value="2-3months" data-en="2-3 months" data-es="2-3 meses">2-3 months</option><option value="flexible" data-en="Flexible timeline" data-es="Plazo flexible">Flexible timeline</option></select></div><div class="form-group"><label class="form-label" data-en="Project Description *" data-es="Descripción del Proyecto *">Project Description *</label><textarea class="form-textarea" name="message" data-en="Please describe your project, goals, and any specific requirements..." data-es="Describe tu proyecto, objetivos y requisitos específicos..." placeholder="Please describe your project, goals, and any specific requirements..." required minlength="10"></textarea><span class="form-error" data-en="Please describe your project" data-es="Por favor describe tu proyecto">Please describe your project</span></div><div class="form-group"><label class="form-label" data-en="Reference Website (Optional)" data-es="Sitio de Referencia (Opcional)">Reference Website (Optional)</label><input type="url" class="form-input" name="reference" data-en="https://example.com" data-es="https://ejemplo.com" placeholder="https://example.com"></div><input type="hidden" name="redirect" value="false"><button type="submit" class="submit-btn" id="submitBtn"><span data-en="Send Quote Request" data-es="Enviar Solicitud">Send Quote Request</span></button></form></div></div></section>`;
    
    document.getElementById('contactPlaceholder').outerHTML = contactHTML;
    updateLanguage();
    initContactForm();
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    const submitBtn = document.getElementById('submitBtn');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Honeypot check
        const botcheck = form.querySelector('[name="botcheck"]');
        if (botcheck && botcheck.checked) return;
        
        // Simple validation
        const name = form.querySelector('[name="name"]').value.trim();
        const email = form.querySelector('[name="email"]').value.trim();
        const projectType = form.querySelector('[name="project_type"]').value;
        const message = form.querySelector('[name="message"]').value.trim();
        
        // Validate required fields
        if (!name || name.length < 2) {
            showToast(currentLanguage === 'es' ? 'Por favor ingresa tu nombre' : 'Please enter your name', 'error');
            form.querySelector('[name="name"]').focus();
            return;
        }
        
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast(currentLanguage === 'es' ? 'Por favor ingresa un correo válido' : 'Please enter a valid email', 'error');
            form.querySelector('[name="email"]').focus();
            return;
        }
        
        if (!projectType) {
            showToast(currentLanguage === 'es' ? 'Por favor selecciona tipo de proyecto' : 'Please select project type', 'error');
            form.querySelector('[name="project_type"]').focus();
            return;
        }
        
        if (!message || message.length < 10) {
            showToast(currentLanguage === 'es' ? 'Por favor describe tu proyecto (mínimo 10 caracteres)' : 'Please describe your project (minimum 10 characters)', 'error');
            form.querySelector('[name="message"]').focus();
            return;
        }
        
        // Show loading
        const originalText = submitBtn.querySelector('span').textContent;
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = currentLanguage === 'es' ? 'Enviando...' : 'Sending...';
        submitBtn.style.opacity = '0.6';
        
        try {
            // Create FormData manually (Web3Forms recommended approach)
            const formData = new FormData();
            
            // Required: Access key
            formData.append('access_key', '771026f5-038e-4128-b73f-075fa85e8ec9');
            
            // Required fields
            formData.append('name', name);
            formData.append('email', email);
            formData.append('message', message);
            
            // Additional fields
            formData.append('project_type', projectType);
            
            // Optional fields (only if filled)
            const phone = form.querySelector('[name="phone"]').value.trim();
            if (phone) formData.append('phone', phone);
            
            const budget = form.querySelector('[name="budget"]').value;
            if (budget) formData.append('budget', budget);
            
            const timeline = form.querySelector('[name="timeline"]').value;
            if (timeline) formData.append('timeline', timeline);
            
            const reference = form.querySelector('[name="reference"]').value.trim();
            if (reference) formData.append('reference', reference);
            
            // Submit to Web3Forms
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            // Check success in response
            if (data.success) {
                // Show success message
                successMessage.classList.add('show');
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Show success toast
                showToast(
                    currentLanguage === 'es' 
                        ? '¡Mensaje enviado! Te responderé en 24 horas.' 
                        : 'Message sent! I\'ll respond within 24 hours.',
                    'success'
                );
                
                // Reset form
                form.reset();
                
                // Hide success message after 8 seconds
                setTimeout(() => successMessage.classList.remove('show'), 8000);
            } else {
                throw new Error(data.message || 'Failed to send');
            }
        } catch (error) {
            showToast(
                currentLanguage === 'es' 
                    ? 'Error al enviar. Intenta de nuevo.' 
                    : 'Failed to send. Please try again.',
                'error'
            );
        } finally {
            submitBtn.disabled = false;
            submitBtn.querySelector('span').textContent = originalText;
            submitBtn.style.opacity = '1';
        }
    });
}

// Toast notification system
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                ${type === 'success' 
                    ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'
                    : '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>'
                }
            </svg>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}
