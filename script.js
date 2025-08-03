// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section, main');
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId) || document.querySelector('main');
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            
            // Update active link
            navLinks.forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Update active link on scroll
    window.addEventListener('scroll', function() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.id || 'home';
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // CTA button functionality
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            // Link is already set in HTML, let it work normally
            // No need to prevent default or show alert
        });
    }
    
    // Social media links
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            const isUpwork = this.classList.contains('upwork-icon');
            const isGitHub = this.querySelector('.fab.fa-github');
            
            if (isUpwork) {
                e.preventDefault();
                alert('Upwork link clicked! Add your actual Upwork profile URL here.');
            } else if (isGitHub) {
                // GitHub link is already set in HTML, let it work normally
                return;
            }
        });
    });
    
    // Add desk items dynamically
    addDeskItems();
    
    // Add parallax effect to desk items
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const deskItems = document.querySelectorAll('.desk-item');
        
        deskItems.forEach(item => {
            const speed = 0.3;
            item.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
});

// Function to add desk items
function addDeskItems() {
    const deskItems = [
        { class: 'laptop', top: '15%', right: '10%' },
        { class: 'glasses', top: '25%', right: '25%' },
        { class: 'mug', top: '35%', right: '30%' },
        { class: 'plant', top: '10%', right: '15%' },
        { class: 'tablet', bottom: '15%', right: '5%' }
    ];
    
    deskItems.forEach(item => {
        const deskItem = document.createElement('div');
        deskItem.className = `desk-item ${item.class}`;
        
        if (item.top) deskItem.style.top = item.top;
        if (item.right) deskItem.style.right = item.right;
        if (item.bottom) deskItem.style.bottom = item.bottom;
        if (item.left) deskItem.style.left = item.left;
        
        document.body.appendChild(deskItem);
    });
}

// Add typing effect to the name
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', function() {
    const nameElement = document.querySelector('.name');
    if (nameElement) {
        const originalText = nameElement.textContent;
        typeWriter(nameElement, originalText, 150);
    }
});

// Add hover effects for better interactivity
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effect to content overlay
    const contentOverlay = document.querySelector('.content-overlay');
    if (contentOverlay) {
        contentOverlay.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        contentOverlay.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Add hover effect to contact overlay
    const contactOverlay = document.querySelector('.contact-overlay');
    if (contactOverlay) {
        contactOverlay.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        contactOverlay.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    }
    
    // Add subtle animation to desk items
    const deskItems = document.querySelectorAll('.desk-item');
    deskItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'all 0.8s ease';
            
            setTimeout(() => {
                item.style.opacity = item.style.opacity === '0' ? '0.8' : '0.8';
                item.style.transform = 'translateY(0)';
            }, 100);
        }, index * 200);
    });
}); 