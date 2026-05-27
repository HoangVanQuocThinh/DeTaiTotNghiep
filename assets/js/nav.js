const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navMenu.classList.remove('active');
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
    });
});

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

export function scrollToSection(id) {
    const targetSection = document.querySelector(id);
    if (!targetSection) return;
    const offsetTop = targetSection.offsetTop - 80;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
}

export function changeLanguage(lang) {
    const langBtn = document.getElementById('langBtn');
    if (!langBtn) return;
    langBtn.textContent = lang === 'vi' ? '🌐 VI' : lang === 'en' ? '🌐 EN' : '🌐 中文';
    const title = document.querySelector('.hero-content h2');
    const subtitle = document.querySelector('.hero-content p');
    if (!title || !subtitle) return;

    if (lang === 'en') {
        title.textContent = 'Educational Facilities';
        subtitle.textContent = 'Discover modern campus amenities at Hue University of Sciences';
    } else if (lang === 'zh') {
        title.textContent = '教育设施';
        subtitle.textContent = '探索顺化大学科学学院的现代校园设施';
    } else {
        title.textContent = 'Cơ Sở Vật Chất Phục Vụ Giáo Dục';
        subtitle.textContent = 'Khám phá những tiện ích hiện đại tại Trường Đại Học Khoa Học Huế';
    }
}

const themeToggleBtn = document.getElementById('themeToggle');
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        themeToggleBtn.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    });
}

window.scrollToSection = scrollToSection;
window.changeLanguage = changeLanguage;
