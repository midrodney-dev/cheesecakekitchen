document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Explore / See Flavors button
    const exploreBtn = document.getElementById('explore-btn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            document.querySelector('#flavors').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Order Now nav button
    const orderBtn = document.getElementById('order-nav-btn');
    if (orderBtn) {
        orderBtn.addEventListener('click', () => {
            document.querySelector('#order').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // --- Cart Toast Notification ---
    const addButtons = document.querySelectorAll('.add-to-cart');
    const toast = document.getElementById('cart-toast');
    let toastTimeout;

    addButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();

            // Get the product name
            const card = this.closest('.product-card');
            const name = card ? card.querySelector('h3').textContent : 'Item';
            toast.textContent = `${name} added to order! 🍰`;

            // Show Toast
            clearTimeout(toastTimeout);
            toast.classList.add('show');

            toastTimeout = setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        });
    });

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.product-card, .about-content, .about-image, .feature');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Staggered reveal
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.7s ease-out';
        observer.observe(el);
    });
});
