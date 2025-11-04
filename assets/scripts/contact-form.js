// Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            
            // Create mailto link with form data
            const subject = encodeURIComponent(`Contact from ${formData.name}`);
            const body = encodeURIComponent(
                `Name: ${formData.name}\n` +
                `Email: ${formData.email}\n\n` +
                `Message:\n${formData.message}`
            );
            
            const mailtoLink = `mailto:abetik.dev@gmail.com?subject=${subject}&body=${body}`;
            
            // Open default email client
            window.location.href = mailtoLink;
            
            // Show success message (optional)
            showSuccessMessage();
            
            // Reset form
            contactForm.reset();
        });
    }
});

function showSuccessMessage() {
    const submitBtn = document.querySelector('.form-submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = '✓ Message Prepared!';
    submitBtn.style.background = 'linear-gradient(135deg, #10b981, #34d399)';
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
    }, 3000);
}
