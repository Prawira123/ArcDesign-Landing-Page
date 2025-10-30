 // Carousel logic
        const track = document.getElementById('carousel-track');
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.getElementById('previous');
        const nextBtn = document.getElementById('next');
        let currentSlide = 0;
        const totalSlides = slides.length;
        let autoInterval;
        let startX = 0; // For touch/swipe

        function updateCarousel(index) {
            const translateX = -index * 100; // Move track by 100% width per slide
            track.style.transform = `translateX(${translateX}%)`;

            // Update dots
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });

            currentSlide = index;
        }

        function nextSlide() {
            const nextIndex = (currentSlide + 1) % totalSlides;
            updateCarousel(nextIndex);
        }

        function prevSlide() {
            const prevIndex = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel(prevIndex);
        }

        // Event listeners for buttons
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);

        // Dots clickable
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => updateCarousel(index));
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') prevSlide();
        });

        // Touch/Swipe support for mobile
        const carousel = document.querySelector('.max-w-full'); // Outer container
        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        carousel.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;
            if (Math.abs(diffX) > 50) { // Threshold for swipe
                if (diffX > 0) nextSlide(); // Swipe left -> next
                else prevSlide(); // Swipe right -> prev
            }
        });

        // Auto-advance every 4 seconds (pause on hover)
        function startAuto() {
            autoInterval = setInterval(nextSlide, 3000);
        }
        function stopAuto() {
            clearInterval(autoInterval);
        }
        startAuto();
        carousel.addEventListener('mouseenter', stopAuto);
        carousel.addEventListener('mouseleave', startAuto);

        // Initialize
        updateCarousel(0);