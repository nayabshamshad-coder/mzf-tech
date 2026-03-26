// ==================== MZF TECH - CUSTOM JAVASCRIPT ====================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== MOBILE MENU TOGGLE ====================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('mobile-menu-open');
            
            // Change icon
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        });
    }
    
    // Close mobile menu when clicking a link
    const mobileLinks = document.querySelectorAll('#mobile-menu a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
    
    // ==================== HERO SECTION TOGGLE ====================
    const techToggleBtn = document.getElementById('techToggleBtn');
    const mediaToggleBtn = document.getElementById('mediaToggleBtn');
    const techContent = document.getElementById('techContent');
    const mediaContent = document.getElementById('mediaContent');
    
    function setActiveToggle(activeBtn, inactiveBtn, showContent, hideContent) {
        // Update button styles
        activeBtn.classList.add('bg-gradient-to-r', 'from-blue-600', 'to-purple-600', 'shadow-lg');
        activeBtn.classList.remove('text-slate-300');
        activeBtn.classList.add('text-white');
        
        inactiveBtn.classList.remove('bg-gradient-to-r', 'from-blue-600', 'to-purple-600', 'shadow-lg');
        inactiveBtn.classList.add('text-slate-300');
        inactiveBtn.classList.remove('text-white');
        
        // Show/hide content
        showContent.classList.remove('hidden');
        hideContent.classList.add('hidden');
    }
    
    if (techToggleBtn && mediaToggleBtn && techContent && mediaContent) {
        techToggleBtn.addEventListener('click', () => {
            setActiveToggle(techToggleBtn, mediaToggleBtn, techContent, mediaContent);
        });
        
        mediaToggleBtn.addEventListener('click', () => {
            setActiveToggle(mediaToggleBtn, techToggleBtn, mediaContent, techContent);
        });
    }
    
    // ==================== MONETIZATION CALCULATOR ====================
    const followerSlider = document.getElementById('followerSlider');
    const followerCount = document.getElementById('followerCount');
    const platformSelect = document.getElementById('platformSelect');
    const estimatedRevenue = document.getElementById('estimatedRevenue');
    
    function calculateRevenue() {
        let followers = parseInt(followerSlider.value);
        let platform = platformSelect.value;
        
        // Format follower count with commas
        followerCount.textContent = followers.toLocaleString();
        
        // Revenue calculation based on platform and followers
        let revenue = 0;
        let cpm = 0; // Cost per 1000 followers
        
        switch(platform) {
            case 'facebook':
                cpm = 45;
                break;
            case 'youtube':
                cpm = 55;
                break;
            case 'tiktok':
                cpm = 35;
                break;
            case 'instagram':
                cpm = 40;
                break;
            default:
                cpm = 45;
        }
        
        // Calculate revenue (CPM * (followers/1000) * engagement factor)
        let engagementFactor = 0.8; // Base engagement rate
        if (followers > 100000) engagementFactor = 0.9;
        if (followers > 500000) engagementFactor = 1.0;
        if (followers > 1000000) engagementFactor = 1.2;
        
        revenue = Math.round((cpm * (followers / 1000)) * engagementFactor);
        
        // Minimum revenue
        if (revenue < 100) revenue = 100;
        
        // Format with commas
        estimatedRevenue.textContent = revenue.toLocaleString();
    }
    
    if (followerSlider && followerCount && platformSelect && estimatedRevenue) {
        followerSlider.addEventListener('input', calculateRevenue);
        platformSelect.addEventListener('change', calculateRevenue);
        
        // Initial calculation
        calculateRevenue();
    }
    
    // ==================== CONTACT FORM HANDLING ====================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name')?.value || '';
            const email = document.getElementById('email')?.value || '';
            const phone = document.getElementById('phone')?.value || '';
            const service = document.getElementById('service')?.value || '';
            const message = document.getElementById('message')?.value || '';
            
            // Basic validation
            if (!name || !email || !service || !message) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Success message
                showNotification(`Thank you ${name}! We'll get back to you within 24 hours.`, 'success');
                
                // Reset form
                contactForm.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Optional: Send to Google Sheets or backend here
                // You can add your actual form submission logic here
                
            }, 1500);
        });
    }
    
    // ==================== NOTIFICATION SYSTEM ====================
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-24 right-4 z-50 p-4 rounded-xl shadow-lg transform transition-all duration-500 translate-x-0 ${
            type === 'success' ? 'bg-green-500' : 
            type === 'error' ? 'bg-red-500' : 
            'bg-blue-500'
        } text-white max-w-sm`;
        
        notification.innerHTML = `
            <div class="flex items-center gap-3">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'} text-xl"></i>
                <p class="text-sm">${message}</p>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        notification.style.transform = 'translateX(0)';
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 5000);
    }
    
    // ==================== SMOOTH SCROLLING ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ==================== SCROLL REVEAL ANIMATION ====================
    const revealElements = document.querySelectorAll('.pillar-card, .bg-white\\/5, .gradient-border');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
    
    // Add reveal class to make visible
    const style = document.createElement('style');
    style.textContent = `
        .reveal {
            animation: reveal 0.6s ease-out forwards !important;
            opacity: 1 !important;
        }
    `;
    document.head.appendChild(style);
    
    // ==================== NAVBAR SCROLL EFFECT ====================
    const nav = document.querySelector('nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.classList.add('bg-[#0a0a0f]/95', 'backdrop-blur-xl');
            nav.style.borderBottomColor = 'rgba(255,255,255,0.1)';
        } else {
            nav.classList.remove('bg-[#0a0a0f]/95');
            nav.style.borderBottomColor = 'rgba(255,255,255,0.05)';
        }
        
        lastScroll = currentScroll;
    });
    
    // ==================== STATIC NUMBER COUNTERS ====================
    // Add stats counters to your website if needed
    const stats = document.querySelectorAll('.stat-number');
    
    function animateNumber(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, 20);
    }
    
    // Observe stats when they come into view
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.getAttribute('data-target')) || 0;
                animateNumber(element, target);
                statsObserver.unobserve(element);
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => {
        statsObserver.observe(stat);
    });
    
    // ==================== ADD PARALLAX EFFECT TO HERO ====================
    const heroSection = document.querySelector('#home');
    
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            heroSection.style.backgroundPositionY = scrolled * 0.5 + 'px';
        });
    }
    
    // ==================== PREVENT FORM RESUBMISSION ====================
    if (window.history.replaceState) {
        window.history.replaceState(null, null, window.location.href);
    }
    
    // ==================== ADD TOOLTIPS ====================
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(el => {
        el.addEventListener('mouseenter', (e) => {
            const tooltipText = el.getAttribute('data-tooltip');
            const tooltip = document.createElement('div');
            tooltip.className = 'absolute z-50 px-2 py-1 text-xs bg-slate-800 text-white rounded shadow-lg whitespace-nowrap';
            tooltip.textContent = tooltipText;
            tooltip.style.top = (e.target.getBoundingClientRect().top - 30) + 'px';
            tooltip.style.left = (e.target.getBoundingClientRect().left + e.target.offsetWidth / 2 - tooltip.offsetWidth / 2) + 'px';
            document.body.appendChild(tooltip);
            
            el.addEventListener('mouseleave', () => {
                tooltip.remove();
            });
        });
    });
    
    // ==================== LOGO CLICK RESET ====================
    const logo = document.querySelector('.flex-shrink-0');
    if (logo) {
        logo.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    console.log('MZF Tech website loaded successfully! 🚀');
});