document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            // Only remove if we're not on a subpage that starts scrolled
            if (!document.body.classList.contains('subpage')) {
                // Check if the current page header is small or if we want it to stay scrolled
                if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('mani-mama/')) {
                    navbar.classList.remove('scrolled');
                }
            }
        }
    });

    // Smooth scrolling for internal anchor links (like #contact)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Intersection Observer for scroll reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    document.querySelectorAll('section, .glass, .v-card').forEach(el => {
        el.style.opacity = '0'; // Initial state for observer
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
    });

    // Slider Logic
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(n) {
        slides[currentSlide].classList.remove('active');
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startSlideTimer() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetSlideTimer() {
        clearInterval(slideInterval);
        startSlideTimer();
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetSlideTimer();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetSlideTimer();
        });

        startSlideTimer();
    }

    // Tab Navigation for Photo Gallery
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                tabBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                // Hide all tab contents
                tabContents.forEach(content => content.classList.remove('active'));
                // Show the selected tab content
                const tabId = btn.getAttribute('data-tab');
                const activeTab = document.getElementById(tabId + '-tab');
                if (activeTab) {
                    activeTab.classList.add('active');
                }

                // If Expo tab is clicked, no in-place gallery is initialized (cards open a new viewer)
                // (expo cards are links that open event.html in a new tab)
            });
        });
    }
    // Lightbox modal for Expo cards (opens on desktop). On small screens, fallback to event.html.
    const expoEventsData = {
        'defence-expo-2018': {
            title: 'Defence Expo 2018 - Chennai',
            description: 'Showcasing defense-grade structural engineering, aerospace infrastructure, and specialized tactical shelters to the global defense community. Attended by prime ministers and international delegates.',
            images: [
                'media/images/heritage/20180414_141211.jpg',
                'media/images/heritage/20180414_144418.jpg',
                'media/images/heritage/20180414_145304.jpg',
                'media/images/heritage/IMG_20180414_134221.jpg'
            ]
        },
        'middle-east-dubai-2018': {
            title: 'Middle East Exhibition Dubai 2018',
            description: 'Demonstrating EPC capabilities and solar BoP solutions for the expanding GCC energy market at the Middle East Electricity event.',
            images: [
                'media/images/heritage/Picture21.png',
                'media/images/heritage/Picture22.png',
                'media/images/heritage/Picture23.png',
                'media/images/heritage/Middle-East-Electricity-event-informa-dubai-2018.jpg'
            ]
        },
        'india-warehousing-delhi-2018': {
            title: 'India Warehousing Show - Delhi 2018',
            description: 'Launching the next generation of high-density racking and intelligent storage solutions for the Northern Indian logistics corridor.',
            images: [
                'media/images/heritage/Picture35.png',
                'media/images/heritage/Picture36.png',
                'media/images/heritage/Picture37.png',
                'media/images/heritage/Picture38.png',
                'media/images/heritage/iws-logo-2018.png'
            ]
        },
        'global-engineering-mumbai-2018': {
            title: 'Global Engineering Services Exhibition - Mumbai 2018',
            description: 'Presenting advanced engineering services and project management solutions to international manufacturing partners.',
            images: ['media/images/heritage/ges-0_0.jpg']
        },
        'india-warehousing-delhi-2017': {
            title: 'India Warehousing Show - Delhi 2017',
            description: 'Pioneering modern warehouse structure concepts and industrial shelving systems for rapidly growing e-commerce backends.',
            images: [
                'media/images/heritage/Picture31.png',
                'media/images/heritage/Picture32.png',
                'media/images/heritage/Picture33.png',
                'media/images/heritage/Picture34.png',
                'media/images/heritage/India-Warehousing-Show.png'
            ]
        },
        'global-engineering-mumbai-2017': {
            title: 'Global Engineering Services Exhibition - Mumbai 2017',
            description: 'Consolidating the group\'s position as a leader in industrial packaging and specialized material handling systems.',
            images: [
                'media/images/heritage/Picture24.jpg',
                'media/images/heritage/Picture25.png',
                'media/images/heritage/Picture26.png',
                'media/images/heritage/ges-0_0.jpg'
            ]
        }
    };

    // Modal elements
    const modalEl = document.getElementById('lightbox-modal');
    const modalImg = modalEl && modalEl.querySelector('.lightbox-image');
    const captionEl = modalEl && modalEl.querySelector('.lightbox-caption');
    const modalPrev = modalEl && modalEl.querySelector('.lightbox-prev');
    const modalNext = modalEl && modalEl.querySelector('.lightbox-next');
    const modalClose = modalEl && modalEl.querySelector('.lightbox-close');
    const modalBackdrop = modalEl && modalEl.querySelector('.lightbox-backdrop');

    let currentEvent = null;
    let currentIndex = 0;

    function showImage(i) {
        if (!currentEvent) return;
        const len = currentEvent.images.length;
        currentIndex = (i + len) % len;
        modalImg.src = currentEvent.images[currentIndex];
        modalImg.alt = `${currentEvent.title} - ${currentIndex + 1}`;
        captionEl.textContent = `${currentEvent.title} — Image ${currentIndex + 1} of ${len}`;
    }

    function openLightbox(eventId, startIndex = 0) {
        const data = expoEventsData[eventId];
        if (!data) {
            // fallback to new page
            window.open(`event.html?id=${eventId}`, '_blank');
            return;
        }
        currentEvent = data;
        showImage(startIndex);
        modalEl.classList.add('open');
        modalEl.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        modalEl.classList.remove('open');
        modalEl.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        currentEvent = null;
    }

    if (modalPrev) modalPrev.addEventListener('click', () => showImage(currentIndex - 1));
    if (modalNext) modalNext.addEventListener('click', () => showImage(currentIndex + 1));
    if (modalClose) modalClose.addEventListener('click', closeLightbox);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeLightbox);
    if (modalImg) modalImg.addEventListener('click', () => { window.open(modalImg.src, '_blank'); });

    document.addEventListener('keydown', (e) => {
        if (!modalEl.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
        if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    });

    // In-page gallery updater for Expo tab (desktop). On small screens fallback to event.html.
    function updateInPageGallery(eventId) {
        const data = expoEventsData[eventId];
        if (!data) return;
        const titleEl = document.getElementById('gallery-event-title-2');
        const descEl = document.getElementById('gallery-event-description-2');
        const gridEl = document.getElementById('dynamic-gallery-2');
        if (titleEl) titleEl.textContent = data.title;
        if (descEl) descEl.textContent = data.description;
        if (gridEl) {
            gridEl.innerHTML = '';
            data.images.forEach((src, i) => {
                const img = document.createElement('img');
                img.src = src;
                img.alt = `${data.title} - Image ${i+1}`;
                img.className = 'gallery-img';
                img.addEventListener('click', () => window.open(src, '_blank'));
                gridEl.appendChild(img);
            });
        }
        // Scroll to the gallery
        const gallerySection = document.getElementById('expo-gallery-inpage');
        if (gallerySection) gallerySection.scrollIntoView({behavior: 'smooth', block: 'start'});
    }

    document.querySelectorAll('#expo-tab2-tab .expo-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            const id = card.getAttribute('data-event-id');
            if (window.innerWidth <= 640) {
                window.open(`event.html?id=${id}`, '_blank');
                return;
            }
            // Update in-page gallery instead of opening modal
            updateInPageGallery(id);
        });
    });

    // Load default expo gallery on page load
    updateInPageGallery('defence-expo-2018');
});

// Add these to CSS via script for simplicity in this turn
const style = document.createElement('style');
style.textContent = `
    .reveal-on-scroll.fade-in {
        animation: fadeIn 0.8s ease-out forwards;
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);
