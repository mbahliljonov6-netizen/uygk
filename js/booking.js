document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('appointment-form');
    const treatmentSelect = document.getElementById('treatment-type');
    const priceVal = document.getElementById('price-val');
    const formSuccess = document.getElementById('form-success');
    const closeSuccessBtn = document.getElementById('close-success');
    const modal = document.getElementById('booking-modal');

    if (!form) return;

    const savedLang = localStorage.getItem('site_lang') || 'uz';
    const currency = savedLang === 'uz' || savedLang === 'ru' ? ' UZS' : ' USD';

    // Update Price dynamically based on selection
    treatmentSelect.addEventListener('change', (e) => {
        const option = e.target.options[e.target.selectedIndex];
        let price = option.getAttribute('data-price');
        
        // Very basic mock price conversion logic for display
        if(currency === ' UZS' && price.startsWith('$')) {
            const num = parseInt(price.replace('$', ''));
            // Assuming 1 USD = 12500 UZS roughly
            price = (num * 12500).toLocaleString() + " sum";
        }
        
        priceVal.textContent = price || '-';
    });

    // Handle Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('patient-name').value;
        const phone = document.getElementById('patient-phone').value;
        const treatment = treatmentSelect.options[treatmentSelect.selectedIndex].text;
        const appointmentDate = document.getElementById('appointment-date').value;
        const appointmentTime = document.getElementById('appointment-time').value;

        // Create booking object
        const booking = {
            id: Date.now().toString(),
            name,
            phone,
            treatment,
            date: appointmentDate,
            time: appointmentTime,
            created_at: new Date().toISOString()
        };

        // Get existing bookings
        let bookings = [];
        const existingData = localStorage.getItem('dr_xumoyun_bookings');
        if (existingData) {
            bookings = JSON.parse(existingData);
        }

        // Add new booking
        bookings.push(booking);

        // Save back to localStorage
        localStorage.setItem('dr_xumoyun_bookings', JSON.stringify(bookings));

        // Show success UI
        form.classList.add('hidden');
        formSuccess.classList.remove('hidden');

        // Reset form
        form.reset();
        priceVal.textContent = '-';
    });

    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto'; // Re-enable scroll
            
            // Reset modal state for next open
            setTimeout(() => {
                form.classList.remove('hidden');
                formSuccess.classList.add('hidden');
            }, 500);
        });
    }

    // Set minimum date for date picker to today
    const dateInput = document.getElementById('appointment-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});
