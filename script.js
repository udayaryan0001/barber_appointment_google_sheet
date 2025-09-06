// Barber Appointment Booking System
class BarberBooking {
    constructor() {
        this.form = document.getElementById('bookingForm');
        this.submitBtn = document.getElementById('submitBtn');
        this.successMessage = document.getElementById('successMessage');
        this.errorMessage = document.getElementById('errorMessage');
        
        // Google Sheets configuration
        this.GOOGLE_SHEET_ID = '1duNddkc-mzQR9aJl_jIc6lmQSatTtWQzGU1cT38YqbQ'; // Your Google Sheet ID
        this.GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzXyiutP9ZEl5J3nXfe1UzSK791da-kqWi_5V5AOKE3byuHTDW0KhUArXst2heT2-5R_w/exec'; // Your deployed Apps Script URL
        
        this.init();
    }

    init() {
        this.setMinDate();
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.setupRealTimeValidation();
    }

    setMinDate() {
        const dateInput = document.getElementById('date');
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        dateInput.min = tomorrow.toISOString().split('T')[0];
    }

    setupRealTimeValidation() {
        const inputs = this.form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';

        // Check if field is empty
        if (!value) {
            isValid = false;
            errorMessage = `${this.getFieldDisplayName(fieldName)} is required`;
        } else {
            // Specific validations
            switch (fieldName) {
                case 'name':
                    if (value.length < 2) {
                        isValid = false;
                        errorMessage = 'Name must be at least 2 characters long';
                    }
                    break;
                case 'phone':
                    if (!this.isValidPhoneNumber(value)) {
                        isValid = false;
                        errorMessage = 'Please enter a valid phone number';
                    }
                    break;
                case 'date':
                    if (!this.isValidDate(value)) {
                        isValid = false;
                        errorMessage = 'Please select a valid future date';
                    }
                    break;
            }
        }

        this.showFieldError(field, isValid, errorMessage);
        return isValid;
    }

    isValidPhoneNumber(phone) {
        // Remove all non-digit characters
        const cleaned = phone.replace(/\D/g, '');
        // Check if it's a valid US phone number (10 digits)
        return /^\d{10}$/.test(cleaned);
    }

    isValidDate(dateString) {
        const selectedDate = new Date(dateString);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        return selectedDate > today;
    }

    getFieldDisplayName(fieldName) {
        const displayNames = {
            'name': 'Full Name',
            'phone': 'Phone Number',
            'date': 'Date',
            'time': 'Time',
            'service': 'Service Type'
        };
        return displayNames[fieldName] || fieldName;
    }

    showFieldError(field, isValid, message) {
        const errorElement = document.getElementById(`${field.name}Error`);
        
        if (!isValid) {
            field.classList.add('border-red-500');
            field.classList.remove('border-gray-300');
            errorElement.textContent = message;
            errorElement.classList.remove('hidden');
        } else {
            field.classList.remove('border-red-500');
            field.classList.add('border-gray-300');
            errorElement.classList.add('hidden');
        }
    }

    clearFieldError(field) {
        const errorElement = document.getElementById(`${field.name}Error`);
        field.classList.remove('border-red-500');
        field.classList.add('border-gray-300');
        errorElement.classList.add('hidden');
    }

    validateForm() {
        const fields = this.form.querySelectorAll('input[required], select[required]');
        let isFormValid = true;

        fields.forEach(field => {
            if (!this.validateField(field)) {
                isFormValid = false;
            }
        });

        return isFormValid;
    }

    formatPhoneNumber(phone) {
        const cleaned = phone.replace(/\D/g, '');
        const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            return `(${match[1]}) ${match[2]}-${match[3]}`;
        }
        return phone;
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        // Hide previous messages
        this.hideMessages();
        
        // Validate form
        if (!this.validateForm()) {
            this.showError('Please fix the errors above and try again.');
            return;
        }

        // Show loading state
        this.setLoadingState(true);

        try {
            // Prepare form data
            const formData = new FormData(this.form);
            const appointmentData = {
                name: formData.get('name').trim(),
                phone: this.formatPhoneNumber(formData.get('phone')),
                date: formData.get('date'),
                time: formData.get('time'),
                service: formData.get('service'),
                timestamp: new Date().toISOString()
            };

            // Send to Google Sheets
            await this.sendToGoogleSheets(appointmentData);
            
            // Show success message
            this.showSuccess();
            this.form.reset();
            
        } catch (error) {
            console.error('Booking error:', error);
            this.showError('Failed to book appointment. Please try again or contact us directly.');
        } finally {
            this.setLoadingState(false);
        }
    }

    async sendToGoogleSheets(data) {
        // Method 1: Using Google Apps Script (Recommended)
        if (this.GOOGLE_SCRIPT_URL && this.GOOGLE_SCRIPT_URL !== 'YOUR_GOOGLE_SCRIPT_URL') {
            return await this.sendViaAppsScript(data);
        }
        
        // Method 2: Using Google Sheets API (Alternative)
        if (this.GOOGLE_SHEET_ID && this.GOOGLE_SHEET_ID !== 'YOUR_GOOGLE_SHEET_ID') {
            return await this.sendViaSheetsAPI(data);
        }
        
        // Fallback: Simulate success for demo purposes
        console.log('Demo mode: Appointment data would be sent to Google Sheets:', data);
        return new Promise(resolve => setTimeout(resolve, 1000));
    }

    async sendViaAppsScript(data) {
        try {
            const response = await fetch(this.GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            // With no-cors mode, we can't read the response, but we can assume success
            // if no error was thrown
            return { success: true, message: 'Appointment submitted successfully' };
        } catch (error) {
            console.error('Fetch error:', error);
            throw new Error('Failed to submit appointment');
        }
    }

    async sendViaSheetsAPI(data) {
        // This would require proper authentication setup
        // For demo purposes, we'll simulate the API call
        console.log('Sheets API: Would send data:', data);
        return new Promise(resolve => setTimeout(resolve, 1000));
    }

    setLoadingState(loading) {
        if (loading) {
            this.submitBtn.disabled = true;
            this.submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Booking...';
            this.submitBtn.classList.add('opacity-75', 'cursor-not-allowed');
        } else {
            this.submitBtn.disabled = false;
            this.submitBtn.innerHTML = '<i class="fas fa-calendar-check mr-2"></i>Book Appointment';
            this.submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
        }
    }

    showSuccess() {
        this.successMessage.classList.remove('hidden');
        this.errorMessage.classList.add('hidden');
        
        // Scroll to success message
        this.successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    showError(message) {
        this.errorMessage.classList.remove('hidden');
        this.successMessage.classList.add('hidden');
        
        // Update error message if custom message provided
        if (message) {
            const errorText = this.errorMessage.querySelector('p');
            errorText.textContent = message;
        }
        
        // Scroll to error message
        this.errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    hideMessages() {
        this.successMessage.classList.add('hidden');
        this.errorMessage.classList.add('hidden');
    }
}

// Initialize the booking system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BarberBooking();
});

// Additional utility functions
function formatPhoneInput(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 6) {
        value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
    } else if (value.length >= 3) {
        value = value.replace(/(\d{3})(\d{0,3})/, '($1) $2');
    }
    input.value = value;
}

// Add phone formatting to phone input
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => formatPhoneInput(e.target));
    }
});
