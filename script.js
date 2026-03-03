// SwiftMove Logistics JavaScript

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Navbar
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    if(menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = '#0A192F';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
            
            // Adjust actions
            navActions.style.display = navActions.style.display === 'flex' ? 'none' : 'flex';
            navActions.style.flexDirection = 'column';
            navActions.style.position = 'absolute';
            navActions.style.top = 'calc(100% + 200px)'; // Below links
            navActions.style.left = '0';
            navActions.style.width = '100%';
            navActions.style.background = '#0A192F';
            navActions.style.padding = '20px';
            navActions.style.paddingTop = '0';
        });
    }

    // 3. Scroll Reveal Animation (Intersection Observer)
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 4. Number Counters Animation
    const counters = document.querySelectorAll('.counter-number');
    let hasCounted = false;

    const counterSection = document.querySelector('.counters-grid');
    
    if(counterSection) {
        const counterObserver = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting && !hasCounted) {
                hasCounted = true;
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // ms
                    const increment = target / (duration / 16); // 60fps
                    
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += increment;
                        if(current < target) {
                            counter.innerText = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    
                    updateCounter();
                });
            }
        });
        
        counterObserver.observe(counterSection);
    }

    // 5. Instant Moving Cost Calculator
    const quoteForm = document.getElementById('quoteForm');
    const quoteResult = document.getElementById('quoteResult');
    const estimatedPrice = document.getElementById('estimatedPrice');
    const calcBtnIcon = document.querySelector('.btn-animate i');

    if(quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Add loading state
            calcBtnIcon.className = "fa-solid fa-spinner fa-spin";
            
            setTimeout(() => {
                // Determine base rates (mock logic)
                const moveType = document.getElementById('moveType').value;
                const size = document.getElementById('size').value;
                const fromCity = document.getElementById('fromCity').value;
                const toCity = document.getElementById('toCity').value;
                const floor = document.getElementById('floor').value;
                const elevator = document.querySelector('input[name="elevator"]:checked').value;
                
                let basePrice = 0;
                
                // Very basic mock calculation
                if(size === '1') basePrice += 8000;
                if(size === '2') basePrice += 15000;
                if(size === '3') basePrice += 25000;
                if(size === '4') basePrice += 35000;
                
                if(fromCity !== toCity) {
                    basePrice += 20000; // Intercity extra
                }

                if(floor > 0 && elevator === 'no') {
                    basePrice += (floor * 1000); // Floor extra if no elevator
                }

                if(moveType === 'office') {
                    basePrice *= 1.2; // Office is 20% more expensive
                }
                
                // Format price with commas
                const formattedPrice = basePrice.toLocaleString('en-PK');
                
                // Display result
                estimatedPrice.innerText = formattedPrice;
                quoteResult.classList.remove('hidden');
                
                // Scroll to result slightly
                quoteResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                
                // Restore button
                calcBtnIcon.className = "fa-solid fa-arrow-right";
                
            }, 800); // Fake processing delay for UX
        });
    }

    // 6. FAQ Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            
            // Check if active
            const isActive = item.classList.contains('active');
            
            // Close all
            document.querySelectorAll('.accordion-item').forEach(accItem => {
                accItem.classList.remove('active');
            });
            
            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 7. Testimonial Slider (Basic Implementation for Demo)
    const dots = document.querySelectorAll('.slider-dot');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    // Setup initial state for mobile slider if needed, 
    // but right now it's a CSS grid. We can just animate them slightly on click for effect
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            // Remove active class from all dots
            dots.forEach(d => d.classList.remove('active'));
            // Add active class to clicked dot
            dot.classList.add('active');
            
            // Simple visual feedback
            testimonialCards.forEach(card => {
                card.style.opacity = '0.5';
                card.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 200);
            });
        });
    });

});
