// Global variables
let currentLang = 'en';
let visitedMap, futureMap;

// Hero Canvas Animation
function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 100;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }

        draw() {
            ctx.fillStyle = 'rgba(26, 153, 128, 0.5)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Draw connections
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    ctx.strokeStyle = `rgba(26, 153, 128, ${0.2 * (1 - distance / 150)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Manifesto Canvas Animation
function initManifestoCanvas() {
    const canvas = document.getElementById('manifesto-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let time = 0;

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw flowing energy lines
        ctx.strokeStyle = 'rgba(26, 153, 128, 0.3)';
        ctx.lineWidth = 2;

        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            for (let x = 0; x < canvas.width; x += 5) {
                const y = canvas.height / 2 + Math.sin(x * 0.01 + time + i) * 50;
                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
        }

        time += 0.02;
        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Initialize Maps
function initMaps() {
    // Visited locations map
    visitedMap = L.map('map-visited').setView([45.0, 0.0], 5);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19
    }).addTo(visitedMap);

    // Visited locations with company info
    const visitedLocations = [
        {
            name: 'Brussels, Belgium',
            coords: [50.8503, 4.3517],
            info: '<strong>Brussels</strong><br>Starting point of the journey',
            companies: []
        },
        {
            name: 'Lyon, France',
            coords: [45.7640, 4.8357],
            info: '<strong>Lyon</strong><br>Exploring French innovation',
            companies: []
        },
        {
            name: 'Bilbao, Spain',
            coords: [43.2630, -2.9350],
            info: '<strong>Bilbao</strong><br>Sustainable energy hub',
            companies: []
        },
        {
            name: 'Porto, Portugal',
            coords: [41.1579, -8.6291],
            info: '<strong>Porto</strong><br>Maritime innovation',
            companies: []
        },
        {
            name: 'Vigo, Spain',
            coords: [42.2406, -8.7207],
            info: '<strong>Vigo</strong><br>Coastal sustainability',
            companies: []
        }
    ];

    const tealIcon = L.divIcon({
        className: 'custom-marker',
        html: '<div style="background: #1A9980; width: 20px; height: 20px; border-radius: 50%; border: 3px solid #fff; box-shadow: 0 0 20px rgba(26, 153, 128, 0.8);"></div>',
        iconSize: [20, 20],
        iconAnchor: [10, 10]
    });

    visitedLocations.forEach(location => {
        L.marker(location.coords, { icon: tealIcon })
            .addTo(visitedMap)
            .bindPopup(location.info);
    });

    // Future route map
    futureMap = L.map('map-future').setView([45.0, 5.0], 5);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19
    }).addTo(futureMap);

    // Future route locations - Sailing route only (no inland cities)
    const futureRoute = [
        { name: 'Roompot Zeeland, Netherlands', coords: [51.6410, 3.8397], info: '<strong>Starting Point</strong><br>Setting sail from the Netherlands' },
        { name: 'Rotterdam, Netherlands', coords: [51.9244, 4.4777], info: '<strong>Rotterdam</strong><br>Major port city' },
        { name: 'Antwerp, Belgium', coords: [51.2194, 4.4025], info: '<strong>Antwerp</strong><br>Historic port' },
        { name: 'Bruges, Belgium', coords: [51.2093, 3.2247], info: '<strong>Bruges</strong><br>Medieval maritime heritage' },
        { name: 'Le Havre, France', coords: [49.4944, 0.1079], info: '<strong>Le Havre</strong><br>Gateway to France' },
        { name: 'Brest, France', coords: [48.3905, -4.4860], info: '<strong>Brest</strong><br>Atlantic port' },
        { name: 'Bordeaux, France', coords: [44.8378, -0.5792], info: '<strong>Bordeaux</strong><br>Wine and sustainability' },
        { name: 'Bilbao, Spain', coords: [43.2630, -2.9350], info: '<strong>Bilbao</strong><br>Clean energy hub' },
        { name: 'Santander, Spain', coords: [43.4623, -3.8100], info: '<strong>Santander</strong><br>Northern coast' },
        { name: 'La Coruña, Spain', coords: [43.3623, -8.4115], info: '<strong>La Coruña</strong><br>Atlantic gateway' },
        { name: 'Lisbon, Portugal', coords: [38.7223, -9.1393], info: '<strong>Lisbon</strong><br>Portuguese capital' },
        { name: 'Sagres, Portugal', coords: [37.0094, -8.9478], info: '<strong>Sagres</strong><br>Edge of Europe' },
        { name: 'Cádiz, Spain', coords: [36.5271, -6.2886], info: '<strong>Cádiz</strong><br>Ancient port city' },
        { name: 'Gibraltar', coords: [36.1408, -5.3536], info: '<strong>Gibraltar</strong><br>Strategic crossing' },
        { name: 'Estepona, Spain', coords: [36.4280, -5.1478], info: '<strong>Estepona</strong><br>Costa del Sol' },
        { name: 'Marbella, Spain', coords: [36.5090, -4.8850], info: '<strong>Marbella</strong><br>Coastal resort' },
        { name: 'Málaga, Spain', coords: [36.7213, -4.4214], info: '<strong>Málaga</strong><br>Mediterranean culture' },
        { name: 'Almería, Spain', coords: [36.8381, -2.4597], info: '<strong>Almería</strong><br>Solar energy potential' },
        { name: 'Cartagena, Spain', coords: [37.6256, -0.9956], info: '<strong>Cartagena</strong><br>Historic naval port' },
        { name: 'Valencia, Spain', coords: [39.4699, -0.3763], info: '<strong>Valencia</strong><br>Innovation center' },
        { name: 'Palma de Mallorca, Spain', coords: [39.5696, 2.6502], info: '<strong>Palma de Mallorca</strong><br>Balearic Islands' },
        { name: 'Barcelona, Spain', coords: [41.3851, 2.1734], info: '<strong>Barcelona</strong><br>Mediterranean capital' },
        { name: 'Port-Vendres, France', coords: [42.5186, 3.1058], info: '<strong>Port-Vendres</strong><br>Near Perpignan' },
        { name: 'Saint-Cyr-sur-Mer, France', coords: [43.1775, 5.7044], info: '<strong>Saint-Cyr-sur-Mer</strong><br>French Riviera' },
        { name: 'Marseille, France', coords: [43.2965, 5.3698], info: '<strong>Marseille</strong><br>French gateway' },
        { name: 'Bonifacio, Corsica', coords: [41.3874, 9.1598], info: '<strong>Bonifacio</strong><br>Southern Corsica' },
        { name: 'Ajaccio, Corsica', coords: [41.9267, 8.7369], info: '<strong>Ajaccio</strong><br>Capital of Corsica' },
        { name: 'Genoa, Italy', coords: [44.4056, 8.9463], info: '<strong>Genoa</strong><br>Italian Riviera' },
        { name: 'Naples, Italy', coords: [40.8518, 14.2681], info: '<strong>Naples</strong><br>Southern Italy' },
        { name: 'Palermo, Sicily', coords: [38.1157, 13.3615], info: '<strong>Palermo</strong><br>Sicily' },
        { name: 'Dubrovnik, Croatia', coords: [42.6507, 18.0944], info: '<strong>Dubrovnik</strong><br>Adriatic pearl' },
        { name: 'Corfu, Greece', coords: [39.6243, 19.9217], info: '<strong>Corfu</strong><br>Ionian Islands' },
        { name: 'Patras, Greece', coords: [38.2466, 21.7346], info: '<strong>Patras</strong><br>Western Greece' },
        { name: 'Athens, Greece', coords: [37.9838, 23.7275], info: '<strong>Athens</strong><br>Ancient capital' },
        { name: 'Volos, Greece', coords: [39.3614, 22.9422], info: '<strong>Volos</strong><br>Aegean coast' },
        { name: 'Thessaloniki, Greece', coords: [40.6401, 22.9444], info: '<strong>Thessaloniki</strong><br>Northern Greece' },
        { name: 'Istanbul, Turkey', coords: [41.0082, 28.9784], info: '<strong>Istanbul</strong><br>Bridge between continents' },
        { name: 'Izmir, Turkey', coords: [38.4237, 27.1428], info: '<strong>Izmir</strong><br>Aegean coast' },
        { name: 'Antalya, Turkey', coords: [36.8969, 30.7133], info: '<strong>Antalya</strong><br>Turkish Riviera' },
        { name: 'Limassol, Cyprus', coords: [34.6823, 33.0464], info: '<strong>Limassol</strong><br>Cyprus' },
        { name: 'Alexandria, Egypt', coords: [31.2001, 29.9187], info: '<strong>Alexandria</strong><br>Ancient port of Egypt' },
        { name: 'Beirut, Lebanon', coords: [33.8886, 35.4955], info: '<strong>Beirut</strong><br>Levantine coast' }
    ];

    // Add route line
    const routeCoords = futureRoute.map(loc => loc.coords);
    L.polyline(routeCoords, {
        color: '#1A9980',
        weight: 3,
        opacity: 0.7,
        dashArray: '10, 5'
    }).addTo(futureMap);

    // Add markers
    futureRoute.forEach(location => {
        L.marker(location.coords, { icon: tealIcon })
            .addTo(futureMap)
            .bindPopup(location.info);
    });
}

// Map toggle functionality
function initMapToggle() {
    const mapButtons = document.querySelectorAll('.map-btn');
    
    mapButtons.forEach(button => {
        button.addEventListener('click', () => {
            const mapType = button.getAttribute('data-map');
            
            // Update active button
            mapButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Show/hide maps
            document.querySelectorAll('.map-container').forEach(container => {
                container.classList.remove('active');
            });
            
            if (mapType === 'visited') {
                document.getElementById('visited-map').classList.add('active');
                setTimeout(() => visitedMap.invalidateSize(), 100);
            } else {
                document.getElementById('future-map').classList.add('active');
                setTimeout(() => futureMap.invalidateSize(), 100);
            }
        });
    });
}

// Language toggle functionality
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'fr' : 'en';
    const langBtn = document.getElementById('lang-toggle');
    langBtn.textContent = currentLang === 'en' ? 'FR' : 'EN';
    
    // Update all translatable elements
    document.querySelectorAll('[data-en]').forEach(element => {
        if (element.hasAttribute(`data-${currentLang}`)) {
            element.textContent = element.getAttribute(`data-${currentLang}`);
        }
    });
    
    // Update placeholder for email input
    const emailInput = document.querySelector('.join-form input[type="email"]');
    if (emailInput) {
        emailInput.placeholder = currentLang === 'en' 
            ? emailInput.getAttribute('data-placeholder-en')
            : emailInput.getAttribute('data-placeholder-fr');
    }
    
    // Update HTML lang attribute
    document.documentElement.lang = currentLang;
}

// Smooth scroll with offset for fixed navbar
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 80;
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar scroll effect
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
            navbar.style.boxShadow = '0 5px 20px rgba(26, 153, 128, 0.2)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.9)';
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
}

// Intersection Observer for fade-in animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Add fade-in class to sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
}

// Newsletter form submission
function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        
        // Here you would typically send the email to your backend
        alert(currentLang === 'en' 
            ? `Thank you for subscribing! We'll keep you updated.` 
            : `Merci de vous être abonné ! Nous vous tiendrons au courant.`);
        
        form.reset();
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const burger = document.querySelector('.nav-burger');
    const navLinks = document.querySelector('.nav-links');
    
    if (burger) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            burger.classList.toggle('active');
        });
    }
}

// Increment stats animation
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent);
                let current = 0;
                const increment = target / 50;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        entry.target.textContent = target;
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(current);
                    }
                }, 30);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => observer.observe(stat));
}

// Initialize everything on page load
document.addEventListener('DOMContentLoaded', () => {
    initHeroCanvas();
    initManifestoCanvas();
    initMaps();
    initMapToggle();
    initSmoothScroll();
    initNavbarScroll();
    initScrollAnimations();
    initNewsletterForm();
    initMobileMenu();
    animateStats();
    
    // Language toggle button
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.addEventListener('click', toggleLanguage);
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    if (visitedMap) visitedMap.invalidateSize();
    if (futureMap) futureMap.invalidateSize();
});


