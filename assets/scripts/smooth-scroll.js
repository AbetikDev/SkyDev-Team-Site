// Smooth scroll with easing function
document.addEventListener('DOMContentLoaded', function() {
    // Get all anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add smooth scroll behavior for better animation
    const style = document.createElement('style');
    style.textContent = `
        * {
            scroll-behavior: smooth !important;
        }
    `;
    document.head.appendChild(style);
});
