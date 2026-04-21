document.addEventListener("DOMContentLoaded", () => {
    // Intersection Observer for fade-up animations on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once it's visible
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Get all elements with fade-up class
    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // Add interactive click effect to cards (like touching a pokemon)
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove animation class if it exists to allow re-triggering
            this.classList.remove('pulse');
            
            // Trigger reflow
            void this.offsetWidth;
            
            // Add custom animation class dynamically
            this.style.animation = 'cardPulse 0.4s ease';
            
            // Cleanup after animation completes
            setTimeout(() => {
                this.style.animation = '';
            }, 400);
        });
    });

    // --- Paw Stamp Gimmick ---
    const createPawStamp = (x, y) => {
        const paw = document.createElement('div');
        paw.className = 'paw-stamp';
        paw.textContent = '🐾';
        
        // Use click coordinates
        // Offset by half of an average stamp size (~20px) to center it
        const rotation = Math.random() * 360;
        const size = 30 + Math.random() * 20;
        
        paw.style.left = `${x - size/2}px`;
        paw.style.top = `${y - size/2}px`;
        paw.style.fontSize = `${size}px`;
        paw.style.setProperty('--rotation', `${rotation}deg`);
        paw.style.transform = `rotate(${rotation}deg)`;
        
        document.body.appendChild(paw);
        
        // Remove after animation completes
        setTimeout(() => {
            paw.remove();
        }, 1500);
    };

    window.addEventListener('mousedown', (e) => {
        // Left click only (button 0)
        if (e.button === 0) {
            createPawStamp(e.clientX, e.clientY);
        }
    });
});
