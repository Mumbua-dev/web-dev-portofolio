// Form Validation for Contact Page
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Simulate form submission
                const submitButton = contactForm.querySelector('button[type="submit"]');
                submitButton.textContent = 'Sending...';
                submitButton.disabled = true;
                
                // In a real application, you would send the form data to a server here
                setTimeout(() => {
                    contactForm.style.display = 'none';
                    document.getElementById('form-success').classList.remove('hidden');
                }, 1500);
            }
        });
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearError(this);
            });
        });
    }
    
    function validateForm() {
        let isValid = true;
        const inputs = document.querySelectorAll('#contact-form input, #contact-form textarea');
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name');
        const errorElement = document.getElementById(`${fieldName}-error`);
        
        // Clear previous error
        clearError(field);
        
        // Check if field is empty
        if (value === '') {
            showError(field, errorElement, 'This field is required');
            return false;
        }
        
        // Email validation
        if (fieldName === 'email' && !isValidEmail(value)) {
            showError(field, errorElement, 'Please enter a valid email address');
            return false;
        }
        
        // Message length validation
        if (fieldName === 'message' && value.length < 10) {
            showError(field, errorElement, 'Message must be at least 10 characters long');
            return false;
        }
        
        return true;
    }
    
    function showError(field, errorElement, message) {
        field.style.borderColor = '#e74c3c';
        errorElement.textContent = message;
    }
    
    function clearError(field) {
        field.style.borderColor = '#ddd';
        const fieldName = field.getAttribute('name');
        const errorElement = document.getElementById(`${fieldName}-error`);
        errorElement.textContent = '';
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
});