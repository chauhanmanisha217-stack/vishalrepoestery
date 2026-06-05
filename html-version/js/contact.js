// Contact Form Handler
document.getElementById('contactForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    try {
        const response = await fetch('https://pick-my-trips.preview.emergentagent.com/api/inquiry', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert('Thank you! Your inquiry has been submitted. We\'ll contact you within 24 hours.');
            e.target.reset();
        } else {
            alert('Something went wrong. Please try again or contact us via WhatsApp.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Unable to submit. Please contact us via phone or WhatsApp.');
    }
});