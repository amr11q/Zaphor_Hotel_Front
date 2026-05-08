// Booking Page Specific JavaScript
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('booking-form');
    const success = document.getElementById('booking-success');
    const steps = document.querySelectorAll('.step');
    const totalPriceEl = document.querySelector('.total-price');
    const roomSelect = document.querySelector('select');

    // Simple price calculation
    roomSelect.addEventListener('change', () => {
        const prices = {
            'presidential': 850,
            'penthouse': 1200,
            'executive': 450,
            'deluxe': 250
        };
        const selected = roomSelect.value;
        const price = prices[selected] || 0;
        totalPriceEl.textContent = `$${price.toFixed(2)}`;
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Update steps
        steps[0].classList.remove('active');
        steps[1].classList.add('active');
        
        // Show success
        form.style.display = 'none';
        success.style.display = 'block';
        
        window.scrollTo({
            top: success.parentElement.offsetTop - 100,
            behavior: 'smooth'
        });
    });
});
