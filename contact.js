// Contact Page Specific JavaScript
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Message sent successfully! We will contact you soon.');
        form.reset();
    });
});
