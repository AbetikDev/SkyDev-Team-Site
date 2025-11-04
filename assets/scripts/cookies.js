// Cookie Management
document.addEventListener('DOMContentLoaded', function() {
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptBtn = document.getElementById('acceptCookies');
    const declineBtn = document.getElementById('declineCookies');
    
    // Cookie helper functions
    function setCookie(name, value, days) {
        const expires = new Date();
        expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
        document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
    }
    
    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }
    
    // Check if user has already accepted/declined cookies
    const cookieConsent = getCookie('cookieConsent');
    
    if (!cookieConsent) {
        // Show banner after 1 second
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 1000);
    } else {
        // Hide banner completely if user has already given consent
        cookieBanner.style.display = 'none';
    }
    
    // Accept cookies
    acceptBtn.addEventListener('click', function() {
        setCookie('cookieConsent', 'accepted', 365);
        cookieBanner.classList.remove('show');
        setTimeout(() => {
            cookieBanner.style.display = 'none';
        }, 500);
    });
    
    // Decline cookies
    declineBtn.addEventListener('click', function() {
        setCookie('cookieConsent', 'declined', 365);
        cookieBanner.classList.remove('show');
        setTimeout(() => {
            cookieBanner.style.display = 'none';
        }, 500);
        // If declined, don't save theme preference
        localStorage.removeItem('theme');
    });
});
