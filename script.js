/**
 * Developer Portfolio interactive behavior:
 * Mobile nav drawer, scroll-spy, typing role rotation, project filtering,
 * back-to-top visibility, and accessible form validation.
 */
(function () {
    const backToTop = document.querySelector('.back-to-top');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (backToTop) {
            backToTop.classList.toggle('visible', window.scrollY > 400);
        }
    });

    menuToggle?.addEventListener('click', () => {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        navMenu?.classList.toggle('open');
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navMenu?.classList.remove('open');
            menuToggle?.setAttribute('aria-expanded', 'false');
        });
    });

    // Scroll-spy active section
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navLinks.forEach((link) => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
                    });
                }
            });
        }, { threshold: 0.45 });

        document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
    }

    // Role rotation
    const roles = ['Web Architecture', 'PHP & Node.js Systems', 'Accessible UI Engineering'];
    const typingEl = document.getElementById('typing-role');
    let roleIdx = 0;
    if (typingEl) {
        setInterval(() => {
            roleIdx = (roleIdx + 1) % roles.length;
            typingEl.textContent = roles[roleIdx];
        }, 3000);
    }

    // Project category filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.dataset.category;
            projectCards.forEach((card) => {
                const match = category === 'all' || card.dataset.category === category;
                card.style.display = match ? 'flex' : 'none';
            });
        });
    });

    // Accessible Contact Form Validation
    const contactForm = document.getElementById('contact-form');
    const statusEl = document.getElementById('form-status');
    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name || !emailOk || message.length < 5) {
            statusEl.textContent = 'Please enter your name, a valid email address, and a message (at least 5 characters).';
            statusEl.className = 'form-status error';
            return;
        }

        statusEl.textContent = `Thank you, ${name}! Your inquiry has been validated and logged locally.`;
        statusEl.className = 'form-status success';
        contactForm.reset();
    });

    const footerYear = document.getElementById('footer-year');
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());
})();
