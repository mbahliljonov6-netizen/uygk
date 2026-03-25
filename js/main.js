document.addEventListener('DOMContentLoaded', () => {
    // -------------------------
    // Mobile Menu Toggle
    // -------------------------
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navWrapper = document.querySelector('.nav-wrapper');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (mobileBtn && navWrapper) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            navWrapper.classList.toggle('mobile-active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileBtn.classList.remove('active');
                navWrapper.classList.remove('mobile-active');
            });
        });
    }

    // -------------------------
    // Scroll Animations
    // -------------------------
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // -------------------------
    // Modal Logic
    // -------------------------
    const modal = document.getElementById('booking-modal');
    const openBtns = document.querySelectorAll('#open-booking-nav, #open-booking-hero');
    const closeBtn = document.querySelector('.close-modal');

    if (modal) {
        openBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
                const successMsg = document.getElementById('form-success');
                const formEl = document.getElementById('appointment-form');
                if(successMsg) successMsg.classList.add('hidden');
                if(formEl) formEl.classList.remove('hidden');
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
});
