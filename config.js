/**
 * Configuration file for Barber Appointment Booking System
 * 
 * Instructions:
 * 1. Create a Google Sheet and copy its ID from the URL
 * 2. Set up Google Apps Script (see README.md for details)
 * 3. Update the values below with your actual IDs and URLs
 * 4. Save this file and test your booking system
 */

const CONFIG = {
    // Google Sheets Configuration
    GOOGLE_SHEET_ID: '1duNddkc-mzQR9aJl_jIc6lmQSatTtWQzGU1cT38YqbQ', // Your Google Sheet ID
    GOOGLE_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzXyiutP9ZEl5J3nXfe1UzSK791da-kqWi_5V5AOKE3byuHTDW0KhUArXst2heT2-5R_w/exec', // Your deployed Apps Script URL
    
    // Business Configuration
    BUSINESS_NAME: 'Barber Shop',
    BUSINESS_PHONE: '(555) 123-4567',
    BUSINESS_EMAIL: 'info@barbershop.com',
    BUSINESS_ADDRESS: '123 Main Street, City, State 12345',
    
    // Operating Hours
    BUSINESS_HOURS: {
        weekdays: '9:00 AM - 6:00 PM',
        saturday: '9:00 AM - 6:00 PM',
        sunday: 'Closed'
    },
    
    // Available Time Slots (24-hour format)
    TIME_SLOTS: [
        '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
        '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
        '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00'
    ],
    
    // Available Services
    SERVICES: [
        { value: 'Haircut', label: 'Haircut - $25' },
        { value: 'Haircut + Beard', label: 'Haircut + Beard Trim - $35' },
        { value: 'Beard Trim', label: 'Beard Trim Only - $15' },
        { value: 'Haircut + Shave', label: 'Haircut + Shave - $40' },
        { value: 'Full Service', label: 'Full Service (Hair + Beard + Shave) - $50' }
    ],
    
    // Form Validation Settings
    VALIDATION: {
        MIN_NAME_LENGTH: 2,
        PHONE_PATTERN: /^\d{10}$/,
        MIN_ADVANCE_BOOKING_DAYS: 1
    },
    
    // UI Settings
    UI: {
        PRIMARY_COLOR: '#D4AF37',
        DARK_COLOR: '#1a1a1a',
        GRAY_COLOR: '#2d2d2d'
    }
};

// Make config available globally
window.CONFIG = CONFIG;
