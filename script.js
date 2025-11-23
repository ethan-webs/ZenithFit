// ZenithFit Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Animated Counters
    const animateCounters = () => {
        const counters = document.querySelectorAll('.metric-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    };

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('metrics')) {
                    animateCounters();
                }
                
                // Add animation classes
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe sections for animations
    const sectionsToAnimate = document.querySelectorAll('.metrics, .features, .gallery, .specs, .faq');
    sectionsToAnimate.forEach(section => {
        observer.observe(section);
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background change on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = 'var(--primary-black)';
            header.style.backdropFilter = 'none';
        }
    });

    // Product mockup animation
    const productMockup = document.querySelector('.product-mockup');
    if (productMockup) {
        const animateProduct = () => {
            productMockup.style.transform = 'translateY(0) rotate(0deg)';
            productMockup.style.opacity = '1';
        };
        
        // Initial state
        productMockup.style.transform = 'translateY(50px) rotate(5deg)';
        productMockup.style.opacity = '0';
        productMockup.style.transition = 'all 1s ease-out';
        
        // Animate on load
        setTimeout(animateProduct, 500);
    }

    // Heart rate animation
    const heartRateIcon = document.querySelector('.heart-rate i');
    if (heartRateIcon) {
        setInterval(() => {
            heartRateIcon.style.color = '#FF073A';
            setTimeout(() => {
                heartRateIcon.style.color = '#FF073A';
            }, 100);
        }, 1500);
    }

    // Gallery item hover effects
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Feature tabs animation
    const featureTabs = document.querySelectorAll('.feature-tabs .nav-link');
    featureTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            featureTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Animate tab content
            const tabContent = document.querySelector(this.getAttribute('data-bs-target'));
            if (tabContent) {
                tabContent.style.opacity = '0';
                tabContent.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    tabContent.style.opacity = '1';
                    tabContent.style.transform = 'translateY(0)';
                }, 100);
            }
        });
    });

    // Buy Now button animations
    const buyButtons = document.querySelectorAll('.btn-buy-now, .hero-btn');
    buyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Show purchase modal or redirect
            showPurchaseModal();
        });
    });

    // Purchase modal function
    const showPurchaseModal = () => {
        // Create modal HTML
        const modalHTML = `
            <div class="modal fade" id="purchaseModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content" style="background: #1a1a1a; border: 1px solid #333; color: white;">
                        <div class="modal-header" style="border-bottom: 1px solid #333;">
                            <h5 class="modal-title" style="color: #FF073A;">Purchase ZenithFit</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" style="filter: invert(1);"></button>
                        </div>
                        <div class="modal-body">
                            <div class="text-center">
                                <h4 style="color: #FF073A; margin-bottom: 20px;">$299.00</h4>
                                <p style="color: #ccc; margin-bottom: 30px;">Get your ZenithFit smart fitness tracker today!</p>
                                <div class="row">
                                    <div class="col-6">
                                        <button class="btn btn-outline-light w-100" data-bs-dismiss="modal">Continue Shopping</button>
                                    </div>
                                    <div class="col-6">
                                        <button class="btn" style="background: #FF073A; color: white; border: none;" onclick="alert('Thank you for your interest! This is a demo.')">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add modal to body if it doesn't exist
        if (!document.getElementById('purchaseModal')) {
            document.body.insertAdjacentHTML('beforeend', modalHTML);
        }
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('purchaseModal'));
        modal.show();
    };

    // Add ripple effect CSS
    const rippleCSS = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .btn-buy-now, .hero-btn {
            position: relative;
            overflow: hidden;
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = rippleCSS;
    document.head.appendChild(style);

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Loading animation
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease-in';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Add CSS animations
    const animationCSS = `
        .animate-in {
            animation: slideInUp 0.8s ease-out;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .metric-item {
            transition: all 0.3s ease;
        }
        
        .gallery-item {
            transition: all 0.3s ease;
        }
        
        .feature-visual {
            transition: all 0.3s ease;
        }
    `;
    
    const animationStyle = document.createElement('style');
    animationStyle.textContent = animationCSS;
    document.head.appendChild(animationStyle);

    // Console welcome message
    console.log('%cZenithFit Landing Page', 'color: #FF073A; font-size: 20px; font-weight: bold;');
    console.log('%cTrack More. Achieve More.', 'color: #ccc; font-size: 14px;');
});

// Additional utility functions
const utils = {
    // Debounce function for performance
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Check if element is in viewport
    isInViewport: function(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
};
