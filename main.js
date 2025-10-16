// Main JavaScript functionality for Zynavix website

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initMobileMenu();
    initScrollReveal();
    initTypedText();
    initCounters();
    initTestimonialSlider();
    initContactForm();
    initFAQ();
    initCharts();
    initSmoothScroll();
    
    // Mobile Menu Toggle
    function initMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
            });
        }
    }
    
    // Scroll Reveal Animation
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }
    
    // Typed Text Animation for Hero
    function initTypedText() {
        const typedElement = document.getElementById('typed-headline');
        if (typedElement && typeof Typed !== 'undefined') {
            new Typed('#typed-headline', {
                strings: [
                    'Driving Results Through Data-Driven CPA Strategies',
                    'Scaling Performance with Proven Optimization',
                    'Maximizing ROI Through Strategic Campaign Management'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        }
    }
    
    // Animated Counters
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    let current = 0;
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    
                    updateCounter();
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }
    
    // Testimonial Slider
    function initTestimonialSlider() {
        const slider = document.getElementById('testimonial-slider');
        if (slider && typeof Splide !== 'undefined') {
            new Splide('#testimonial-slider', {
                type: 'loop',
                perPage: 1,
                autoplay: true,
                interval: 5000,
                pauseOnHover: true,
                arrows: true,
                pagination: true,
                gap: '2rem'
            }).mount();
        }
    }
    
    // Contact Form Handling
    function initContactForm() {
        const form = document.getElementById('contact-form-element');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                handleFormSubmission(form);
            });
        }
    }
    
    function handleFormSubmission(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const submitText = document.getElementById('submit-text');
        const formStatus = document.getElementById('form-status');
        
        // Show loading state
        submitBtn.disabled = true;
        submitText.textContent = 'Sending...';
        
        // Collect form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Handle services array
        const services = formData.getAll('services');
        data.services = services;
        
        // Simulate form submission (replace with actual endpoint)
        setTimeout(() => {
            // Reset form
            submitBtn.disabled = false;
            submitText.textContent = 'Send Message';
            
            // Show success message
            formStatus.innerHTML = `
                <div class="text-green-600 font-semibold">
                    ✓ Message sent successfully! I'll respond within 24 hours.
                </div>
            `;
            
            // Reset form
            form.reset();
            
            // Hide status after 5 seconds
            setTimeout(() => {
                formStatus.innerHTML = '';
            }, 5000);
            
        }, 2000);
        
        // In a real implementation, you would send the data to your server:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // })
        // .then(response => response.json())
        // .then(result => { ... })
        // .catch(error => { ... });
    }
    
    // FAQ Accordion
    function initFAQ() {
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                const faqItem = this.parentElement;
                const answer = faqItem.querySelector('.faq-answer');
                const icon = this.querySelector('svg');
                
                // Close all other FAQ items
                faqQuestions.forEach(otherQuestion => {
                    if (otherQuestion !== this) {
                        const otherAnswer = otherQuestion.parentElement.querySelector('.faq-answer');
                        const otherIcon = otherQuestion.querySelector('svg');
                        otherAnswer.classList.remove('open');
                        otherIcon.style.transform = 'rotate(0deg)';
                    }
                });
                
                // Toggle current FAQ item
                answer.classList.toggle('open');
                
                if (answer.classList.contains('open')) {
                    icon.style.transform = 'rotate(180deg)';
                } else {
                    icon.style.transform = 'rotate(0deg)';
                }
            });
        });
    }
    
    // Charts Initialization
    function initCharts() {
        // Performance Chart
        const performanceChart = document.getElementById('performance-chart');
        if (performanceChart && typeof echarts !== 'undefined') {
            const chart = echarts.init(performanceChart);
            
            const option = {
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'cross'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    axisLine: {
                        lineStyle: {
                            color: '#e2e8f0'
                        }
                    },
                    axisLabel: {
                        color: '#64748b'
                    }
                },
                yAxis: {
                    type: 'value',
                    axisLine: {
                        lineStyle: {
                            color: '#e2e8f0'
                        }
                    },
                    axisLabel: {
                        color: '#64748b'
                    },
                    splitLine: {
                        lineStyle: {
                            color: '#f1f5f9'
                        }
                    }
                },
                series: [
                    {
                        name: 'Revenue ($K)',
                        type: 'line',
                        data: [45, 52, 61, 78, 95, 112, 135, 158, 172, 195, 218, 240],
                        smooth: true,
                        lineStyle: {
                            color: '#0066FF',
                            width: 3
                        },
                        itemStyle: {
                            color: '#0066FF'
                        },
                        areaStyle: {
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                colorStops: [{
                                    offset: 0, color: 'rgba(0, 102, 255, 0.3)'
                                }, {
                                    offset: 1, color: 'rgba(0, 102, 255, 0.05)'
                                }]
                            }
                        }
                    }
                ]
            };
            
            chart.setOption(option);
            
            // Resize chart on window resize
            window.addEventListener('resize', function() {
                chart.resize();
            });
        }
    }
    
    // Smooth Scroll for Anchor Links
    function initSmoothScroll() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        
        anchorLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Add scroll effect to navigation
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('nav');
        if (window.scrollY > 100) {
            nav.classList.add('bg-white/98');
            nav.classList.remove('bg-white/95');
        } else {
            nav.classList.add('bg-white/95');
            nav.classList.remove('bg-white/98');
        }
    });
    
    // Add loading animation for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
    
    // Add hover effects to cards
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (typeof anime !== 'undefined') {
                anime({
                    targets: this,
                    scale: 1.02,
                    duration: 300,
                    easing: 'easeOutCubic'
                });
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (typeof anime !== 'undefined') {
                anime({
                    targets: this,
                    scale: 1,
                    duration: 300,
                    easing: 'easeOutCubic'
                });
            }
        });
    });
    
    // Performance optimization: Lazy load images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Add error handling for missing images
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.style.display = 'none';
            console.warn('Failed to load image:', this.src);
        });
    });
    
    // Console welcome message
    console.log('%c👋 Hey there! Thanks for checking out the code.', 'color: #0066FF; font-size: 16px; font-weight: bold;');
    console.log('%cNeed help with your CPA marketing? Let\'s chat!', 'color: #64748b; font-size: 14px;');
    console.log('%c📧 zynavixpro@gmail.com', 'color: #0066FF; font-size: 14px; font-weight: bold;');
    
});

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Export for potential external use
window.ZynavixApp = {
    initMobileMenu,
    initScrollReveal,
    initTypedText,
    initCounters,
    initTestimonialSlider,
    initContactForm,
    initFAQ,
    initCharts,
    initSmoothScroll
};