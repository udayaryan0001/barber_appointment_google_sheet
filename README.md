# Barber Appointment Booking System

A modern, responsive barber appointment booking system built with HTML, Tailwind CSS, and JavaScript, integrated with Google Sheets as the backend database.

## Features

- 🎨 **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS
- 📱 **Mobile-First**: Fully responsive design that works on all devices
- ✅ **Form Validation**: Real-time validation for all form fields
- 📞 **Phone Number Formatting**: Automatic phone number formatting
- 📅 **Date/Time Selection**: Intuitive date and time picker
- 🗂️ **Google Sheets Integration**: No traditional database required
- ✨ **Real-time Feedback**: Success/error messages with smooth animations
- 🔒 **Data Validation**: Client-side and server-side validation

## Live Demo

Open `index.html` in your web browser to see the booking system in action.

## Setup Instructions

### 1. Google Sheets Setup

1. **Create a Google Sheet**:
   - Go to [Google Sheets](https://sheets.google.com)
   - Create a new spreadsheet
   - Copy the Sheet ID from the URL (the long string between `/d/` and `/edit`)

2. **Set up Google Apps Script**:
   - Go to [Google Apps Script](https://script.google.com)
   - Create a new project
   - Replace the default code with the content from `google-apps-script.js`
   - Update the `SHEET_ID` constant with your actual Google Sheet ID
   - Save the project

3. **Deploy as Web App**:
   - Click "Deploy" → "New deployment"
   - Choose "Web app" as the type
   - Set "Execute as" to "Me"
   - Set "Who has access" to "Anyone"
   - Click "Deploy"
   - Copy the web app URL

### 2. Update Configuration

1. **Update the JavaScript file**:
   - Open `script.js`
   - Replace `YOUR_GOOGLE_SCRIPT_URL` with your Apps Script web app URL
   - Replace `YOUR_GOOGLE_SHEET_ID` with your Google Sheet ID

### 3. Test the System

1. Open `index.html` in your web browser
2. Fill out the booking form
3. Submit the form
4. Check your Google Sheet to see the appointment data

## File Structure

```
barber_amir02/
├── index.html              # Main HTML file with form
├── script.js              # JavaScript for form handling and validation
├── google-apps-script.js  # Google Apps Script backend code
└── README.md              # This file
```

## Form Fields

- **Full Name**: Required, minimum 2 characters
- **Phone Number**: Required, valid US phone number format
- **Preferred Date**: Required, must be a future date
- **Preferred Time**: Required, select from available time slots
- **Service Type**: Required, select from available services

## Available Services

- Haircut - $25
- Haircut + Beard - $35
- Beard Trim Only - $15
- Haircut + Shave - $40
- Full Service (Hair + Beard + Shave) - $50

## Business Hours

- Monday - Saturday: 9:00 AM - 6:00 PM
- Closed on Sundays

## Customization

### Styling
The system uses Tailwind CSS with custom colors defined in the HTML head:
- `barber-gold`: #D4AF37
- `barber-dark`: #1a1a1a
- `barber-gray`: #2d2d2d

### Time Slots
Modify the time options in the HTML select element to match your business hours.

### Services
Update the service options in the HTML select element with your actual services and prices.

### Contact Information
Update the contact information in the HTML file to match your business details.

## Google Sheets Data Structure

The system creates a sheet with the following columns:
- Appointment ID (auto-generated)
- Name
- Phone
- Date
- Time
- Service
- Timestamp

## Security Considerations

- The Google Apps Script is deployed with "Anyone" access for the web app
- Consider implementing authentication for production use
- Validate all input data on both client and server side
- Consider rate limiting for production deployment

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Common Issues

1. **"Failed to book appointment" error**:
   - Check that your Google Apps Script URL is correct
   - Ensure the script is deployed as a web app
   - Verify the Google Sheet ID is correct

2. **Form validation not working**:
   - Check browser console for JavaScript errors
   - Ensure all required fields are filled

3. **Google Sheets not updating**:
   - Check Apps Script execution logs
   - Verify sheet permissions
   - Ensure the sheet name matches the script configuration

### Debug Mode

To enable debug logging, open browser developer tools and check the console for detailed error messages.

## Future Enhancements

- Email confirmations
- SMS notifications
- Calendar integration
- Customer management system
- Payment integration
- Multi-location support
- Admin dashboard
- Appointment reminders

## Support

For technical support or customization requests, please refer to the code comments or create an issue in the project repository.

## License

This project is open source and available under the MIT License.
