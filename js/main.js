// iTechnology Website - Main JavaScript

// ===================================
// Navigation & Header
// ===================================
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky header on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector(`.nav-link[href*="${sectionId}"]`)?.classList.add('active');
        } else {
            document.querySelector(`.nav-link[href*="${sectionId}"]`)?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', highlightNavOnScroll);

// ===================================
// Portfolio Gallery & Filtering
// ===================================
const portfolioData = [
    {
        id: 1,
        title: "Modern Brand Identity",
        category: "branding",
        image: "assets/portfolio/project-1.jpg",
        description: "Complete brand identity design for a tech startup"
    },
    {
        id: 2,
        title: "Social Media Campaign",
        category: "digital",
        image: "assets/portfolio/project-2.jpg",
        description: "Engaging social media graphics for product launch"
    },
    {
        id: 3,
        title: "Corporate Brochure",
        category: "print",
        image: "assets/portfolio/project-3.jpg",
        description: "Professional tri-fold brochure design"
    },
    {
        id: 4,
        title: "Event Branding Package",
        category: "event",
        image: "assets/portfolio/project-4.jpg",
        description: "Complete branding for annual conference"
    },
    {
        id: 5,
        title: "Logo Design Collection",
        category: "branding",
        image: "assets/portfolio/project-5.jpg",
        description: "Diverse logo designs for various industries"
    },
    {
        id: 6,
        title: "Website UI Design",
        category: "digital",
        image: "assets/portfolio/project-6.jpg",
        description: "Modern and responsive website interface"
    },
    {
        id: 7,
        title: "Product Packaging",
        category: "print",
        image: "assets/portfolio/project-7.jpg",
        description: "Eye-catching product packaging designs"
    },
    {
        id: 8,
        title: "Wedding Invitations",
        category: "event",
        image: "assets/portfolio/project-8.jpg",
        description: "Elegant custom wedding invitation suite"
    },
    {
        id: 9,
        title: "Business Card Set",
        category: "branding",
        image: "assets/portfolio/project-9.jpg",
        description: "Professional business card designs"
    }
];

function renderPortfolio(filter = 'all') {
    const portfolioGrid = document.getElementById('portfolioGrid');
    if (!portfolioGrid) return;

    const filteredData = filter === 'all'
        ? portfolioData
        : portfolioData.filter(item => item.category === filter);

    portfolioGrid.innerHTML = filteredData.map(item => `
        <div class="portfolio-item" data-category="${item.category}">
            <div class="portfolio-image-placeholder" style="width: 100%; height: 300px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.2rem; font-weight: 600;">
                ${item.title}
            </div>
            <div class="portfolio-overlay">
                <h3 class="portfolio-title">${item.title}</h3>
                <p class="portfolio-category">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</p>
            </div>
        </div>
    `).join('');
}

// Portfolio filter buttons
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        // Get filter value
        const filter = button.getAttribute('data-filter');
        // Render filtered portfolio
        renderPortfolio(filter);
    });
});

// Initial render
renderPortfolio();

// ===================================
// Contact Form
// ===================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString()
    };

    try {
        // For now, we'll simulate a successful submission
        // In production, this would send to your backend API
        console.log('Form submitted:', formData);

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Show success message
        formMessage.className = 'form-message success';
        formMessage.textContent = 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.';

        // Reset form
        contactForm.reset();

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.className = 'form-message';
        }, 5000);

        // Store in localStorage for admin panel
        const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        submissions.push(formData);
        localStorage.setItem('contactSubmissions', JSON.stringify(submissions));

    } catch (error) {
        formMessage.className = 'form-message error';
        formMessage.textContent = 'Oops! Something went wrong. Please try again later.';

        setTimeout(() => {
            formMessage.className = 'form-message';
        }, 5000);
    }
});

// ===================================
// Smooth Scroll Enhancement
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// Scroll Animations
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards and portfolio items
document.querySelectorAll('.service-card, .portfolio-item').forEach(el => {
    observer.observe(el);
});

// ===================================
// Performance: Lazy Loading
// ===================================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ===================================
// Initialize on page load
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('iTechnology website loaded successfully!');

    // Add fade-in animation class
    const style = document.createElement('style');
    style.textContent = `
        .animate-fade-in {
            animation: fadeInUp 0.6s ease-out forwards;
        }
    `;
    document.head.appendChild(style);
});
