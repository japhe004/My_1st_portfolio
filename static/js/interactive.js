// Enhanced Interactive JavaScript for Portfolio
document.addEventListener('DOMContentLoaded', function() {
    
    // Add smooth scrolling and animations
    setupMenuInteractions();
    setupScrollAnimations();
    setupFormEnhancements();
    setupMouseFollower();
    
});

// Menu interactions with smooth transitions
function setupMenuInteractions() {
    const menuItems = document.querySelectorAll('#menu li a');
    const sections = document.querySelectorAll('.section');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            document.querySelectorAll('#menu li').forEach(li => {
                li.classList.remove('active');
            });
            
            // Add active class to clicked item
            this.parentElement.classList.add('active');
            
            // Hide all sections with fade out
            sections.forEach(section => {
                section.style.opacity = '0';
                section.style.pointerEvents = 'none';
            });
            
            // Show target section with fade in and staggered content animation
            setTimeout(() => {
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.style.opacity = '1';
                    targetSection.style.pointerEvents = 'auto';
                    targetSection.style.transition = 'opacity 0.4s ease';
                    
                    // Animate all child elements with stagger
                    setTimeout(() => {
                        const elements = targetSection.querySelectorAll('h3, p, table, .own_img, .social, form');
                        elements.forEach((el, index) => {
                            el.style.animation = `slideInContent 0.6s ease-out ${index * 0.1}s backwards`;
                        });
                    }, 50);
                }
            }, 100);
        });
    });
    
    // Initial setup
    sections.forEach((section, index) => {
        if (index !== 0) {
            section.style.opacity = '0';
            section.style.pointerEvents = 'none';
        } else {
            section.style.opacity = '1';
        }
        section.style.transition = 'opacity 0.3s ease';
    });
}

// Scroll-based animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('p, h3, table').forEach(el => {
        observer.observe(el);
    });
}

// Form enhancements
function setupFormEnhancements() {
    const form = document.querySelector('#contactform');
    const inputs = document.querySelectorAll('#contactform input, #contactform textarea');
    
    if (form) {
        inputs.forEach(input => {
            // Add focus effects
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'scale(1.01)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = 'scale(1)';
            });
            
            // Add input animation
            input.addEventListener('input', function() {
                if (this.value.length > 0) {
                    this.style.background = 'rgba(0,0,0,0.4)';
                }
            });
        });
        
        // Form submit enhancement
        form.addEventListener('submit', function() {
            const button = this.querySelector('input.button');
            button.style.animation = 'pulse 0.5s ease-out';
        });
    }
}

// Mouse follower effect for enhanced interactivity
function setupMouseFollower() {
    const sections = document.querySelectorAll('.section');
    
    document.addEventListener('mousemove', function(e) {
        const rect = document.querySelector('#content').getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        sections.forEach(section => {
            const sectionRect = section.getBoundingClientRect();
            if (sectionRect.top < e.clientY && sectionRect.bottom > e.clientY &&
                sectionRect.left < e.clientX && sectionRect.right > e.clientX) {
                
                // Subtle light effect on hover
                const xPercent = (x - sectionRect.left) / sectionRect.width;
                const yPercent = (y - sectionRect.top) / sectionRect.height;
                
                section.style.backgroundPosition = 
                    `${xPercent * 10}px ${yPercent * 10}px`;
            }
        });
    });
}

// Add page load animation
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease-out';
});

// Enhance social media links
function enhanceSocialLinks() {
    const socialLinks = document.querySelectorAll('.social li a');
    
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.4s ease-out';
        });
    });
}

// Initialize social link enhancements when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceSocialLinks);
} else {
    enhanceSocialLinks();
}
