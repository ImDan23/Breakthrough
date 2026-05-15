document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openForm');
    const closeBtn = document.getElementById('closeModal');
    const modal = document.getElementById('registrationModal');
    const form = document.getElementById('registrationForm');

    // Open Modal
    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });

    // Close Modal
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    closeBtn.addEventListener('click', closeModal);

    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Handle Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value
        };

        console.log('Form Submitted:', formData);

        // Success State
        const originalContent = form.innerHTML;
        form.innerHTML = `
            <div style="text-align: center; padding: 2rem 0;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">✅</div>
                <h3 style="color: #ffcc00; font-size: 1.5rem; margin-bottom: 1rem;">Access Granted!</h3>
                <p style="color: #b0b0b0;">Welcome to the 3-Day Breakthrough Training. Check your email for next steps.</p>
            </div>
        `;

        setTimeout(() => {
            closeModal();
            // Reset form for next time if needed
            // form.innerHTML = originalContent; 
        }, 3000);
    });
});
