document.addEventListener('DOMContentLoaded', () => {
    initializeMobileMenu();
    initializeThemeToggle();
    initializeScrollEffects();
    initializeTagFilters();
    initializeGalleryInteractions();
});

function initializeMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuOpen = document.getElementById('menu-open');
    const menuClose = document.getElementById('menu-close');

    menuToggle?.addEventListener('click', () => {
        const isOpen = !mobileMenu.classList.contains('hidden');
        
        if (isOpen) {
            mobileMenu.classList.add('hidden');
            menuOpen.classList.remove('hidden');
            menuClose.classList.add('hidden');
        } else {
            mobileMenu.classList.remove('hidden');
            menuOpen.classList.add('hidden');
            menuClose.classList.remove('hidden');
        }
    });

    const menuLinks = mobileMenu?.querySelectorAll('a');
    menuLinks?.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuOpen.classList.remove('hidden');
            menuClose.classList.add('hidden');
        });
    });
}

function initializeThemeToggle() {
    const html = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');
    
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    if (initialTheme === 'dark') {
        html.classList.add('dark');
    } else {
        html.classList.remove('dark');
    }
    
    const toggleTheme = () => {
        const isDark = html.classList.contains('dark');
        
        if (isDark) {
            html.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            html.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        }
    };
    
    themeToggle?.addEventListener('click', toggleTheme);
    themeToggleMobile?.addEventListener('click', toggleTheme);
}

function initializeScrollEffects() {
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header?.classList.add('shadow-md');
        } else {
            header?.classList.remove('shadow-md');
        }
        
        lastScroll = currentScroll;
    });
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const cards = document.querySelectorAll('.gallery-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

function initializeTagFilters() {
    const tagPills = document.querySelectorAll('.tag-pill');
    
    tagPills.forEach(pill => {
        pill.addEventListener('click', () => {
            tagPills.forEach(p => p.classList.remove('tag-pill-active'));
            pill.classList.add('tag-pill-active');
            
            const filterText = pill.textContent.trim();
            
            if (filterText.toLowerCase() !== 'all') {
                console.log(`Filtering gallery by: ${filterText}`);
            }
        });
    });
}

function initializeGalleryInteractions() {
    const likeButtons = document.querySelectorAll('[aria-label="Like"]');
    
    likeButtons.forEach(button => {
        let isLiked = false;
        
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            isLiked = !isLiked;
            
            const svg = button.querySelector('svg');
            
            if (isLiked) {
                svg.style.fill = 'currentColor';
                button.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 200);
            } else {
                svg.style.fill = 'none';
            }
        });
    });
    
    const galleryCards = document.querySelectorAll('.gallery-card');
    
    galleryCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3')?.textContent;
            console.log(`Gallery item clicked: ${title}`);
        });
    });
    
    const badges = document.querySelectorAll('.badge:not(.badge-primary)');
    
    badges.forEach(badge => {
        badge.addEventListener('click', (e) => {
            e.stopPropagation();
            
            badges.forEach(b => b.classList.remove('badge-primary'));
            badge.classList.add('badge-primary');
        });
    });
}

const heroCtaButtons = document.querySelectorAll('.btn');
heroCtaButtons.forEach((btn, index) => {
    if (index < 2) {
        btn.addEventListener('click', (e) => {
            const gallery = document.getElementById('gallery');
            if (gallery) {
                e.preventDefault();
                gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
});

window.addEventListener('resize', () => {
    const mobileMenu = document.getElementById('mobile-menu');
    if (window.innerWidth >= 768) {
        mobileMenu?.classList.add('hidden');
        document.getElementById('menu-open')?.classList.remove('hidden');
        document.getElementById('menu-close')?.classList.add('hidden');
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
