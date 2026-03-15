const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const hireBtn = document.getElementById('hireBtn');
const contactSection = document.getElementById('contact');

const setTheme = (theme) => {
    html.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    const icon = themeToggle.querySelector('i');
    if (theme === 'light') {
        icon.className = 'fa-solid fa-sun';
    } else {
        icon.className = 'fa-solid fa-moon';
    }
};

const initTheme = () => {
    const stored = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored || (systemPrefersDark ? 'dark' : 'light');
    setTheme(theme);
};

themeToggle.addEventListener('click', () => {
    setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
});

const typewriter = (element) => {
    const words = JSON.parse(element.dataset.words || '[]');
    if (!words.length) return;

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 100;
    const deleteSpeed = 50;
    const delay = 2000;

    const tick = () => {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            element.textContent = currentWord.substring(0, charIndex--);
            if (charIndex < 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(tick, 500);
                return;
            }
        } else {
            element.textContent = currentWord.substring(0, charIndex++);
            if (charIndex > currentWord.length) {
                isDeleting = true;
                setTimeout(tick, delay);
                return;
            }
        }
        setTimeout(tick, isDeleting ? deleteSpeed : typeSpeed);
    };

    tick();
};

document.querySelectorAll('.typewriter').forEach(typewriter);

const scrollToContact = () => {
    contactSection?.scrollIntoView({ behavior: 'smooth' });
};

hireBtn?.addEventListener('click', scrollToContact);

const scrollSpy = () => {
    const sections = document.querySelectorAll('section[id]');
    let currentId = '';

    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top <= window.innerHeight * 0.35) {
            currentId = section.id;
        }
    });

    document.querySelectorAll('nav a').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
};

window.addEventListener('scroll', () => {
    scrollSpy();

    if (window.scrollY > 420) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            event.preventDefault();
            const target = document.querySelector(href);
            target?.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -80px 0px',
});

document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
});

document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.className = 'ripple';

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 650);
    });
});

document.querySelector('.contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! I\'ll get back to you soon.');
    this.reset();
});
