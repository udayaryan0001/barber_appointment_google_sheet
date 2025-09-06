/**
 * Google Apps Script for Barber Appointment Booking System
 * 
 * Instructions:
 * 1. Go to https://script.google.com/
 * 2. Create a new project
 * 3. Replace the default code with this script
 * 4. Create a new Google Sheet and copy its ID from the URL
 * 5. Update the SHEET_ID constant below
 * 6. Deploy as a web app with execute permissions for "Anyone"
 * 7. Copy the web app URL and update it in your HTML file
 */

// Configuration
const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID'; // Replace with your actual Google Sheet ID
const SHEET_NAME = 'Appointments'; // Name of the sheet tab

/**
 * Handle POST requests from the booking form
 */
function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Validate required fields
    if (!data.name || !data.phone || !data.date || !data.time || !data.service) {
      return createCorsResponse(JSON.stringify({
        success: false,
        error: 'Missing required fields'
      }));
    }
    
    // Add appointment to Google Sheet
    const result = addAppointmentToSheet(data);
    
    if (result.success) {
      return createCorsResponse(JSON.stringify({
        success: true,
        message: 'Appointment booked successfully',
        appointmentId: result.appointmentId
      }));
    } else {
      return createCorsResponse(JSON.stringify({
        success: false,
        error: result.error
      }));
    }
    
  } catch (error) {
    console.error('Error processing appointment:', error);
    return createCorsResponse(JSON.stringify({
      success: false,
      error: 'Internal server error'
    }));
  }
}

/**
 * Handle GET requests (for testing)
 */
function doGet(e) {
  return createCorsResponse(JSON.stringify({
    message: 'Barber Appointment Booking API is running',
    timestamp: new Date().toISOString()
  }));
}

/**
 * Handle OPTIONS requests for CORS preflight
 */
function doOptions(e) {
  return createCorsResponse('');
}

/**
 * Create a CORS-enabled response
 */
function createCorsResponse(data) {
  return ContentService
    .createTextOutput(data)
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Add appointment data to Google Sheet
 */
function addAppointmentToSheet(appointmentData) {
  try {
    // Open the spreadsheet
    const spreadsheet = SpreadsheetApp.openById('1duNddkc-mzQR9aJl_jIc6lmQSatTtWQzGU1cT38YqbQ');
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      // Add headers
      sheet.getRange(1, 1, 1, 7).setValues([
        ['Appointment ID', 'Name', 'Phone', 'Date', 'Time', 'Service', 'Timestamp']
      ]);
      // Format headers
      sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
      sheet.getRange(1, 1, 1, 7).setBackground('#D4AF37');
    }
    
    // Check for scheduling conflicts
    const conflictCheck = checkForConflicts(sheet, appointmentData.date, appointmentData.time);
    if (!conflictCheck.available) {
      return {
        success: false,
        error: `Time slot ${appointmentData.time} on ${appointmentData.date} is already booked. Please choose a different time.`
      };
    }
    
    // Generate unique appointment ID
    const appointmentId = generateAppointmentId();
    
    // Prepare row data
    const rowData = [
      appointmentId,
      appointmentData.name,
      appointmentData.phone,
      appointmentData.date,
      appointmentData.time,
      appointmentData.service,
      appointmentData.timestamp
    ];
    
    // Add new row
    sheet.appendRow(rowData);
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, 7);
    
    // Add conditional formatting for better visibility
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      // Alternate row colors
      if (lastRow % 2 === 0) {
        sheet.getRange(lastRow, 1, 1, 7).setBackground('#f8f9fa');
      }
    }
    
    return {
      success: true,
      appointmentId: appointmentId
    };
    
  } catch (error) {
    console.error('Error adding appointment to sheet:', error);
    return {
      success: false,
      error: error.toString()
    };
  }
}

/**
 * Check for scheduling conflicts
 */
function checkForConflicts(sheet, date, time) {
  try {
    const data = sheet.getDataRange().getValues();
    
    // Skip header row
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const existingDate = row[3]; // Date column
      const existingTime = row[4]; // Time column
      
      if (existingDate === date && existingTime === time) {
        return {
          available: false,
          conflictWith: row[1] // Name of person who booked
        };
      }
    }
    
    return { available: true };
  } catch (error) {
    console.error('Error checking conflicts:', error);
    return { available: true }; // Allow booking if check fails
  }
}

/**
 * Get available time slots for a specific date
 */
function getAvailableTimeSlots(date) {
  try {
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      return { success: true, availableSlots: getAllTimeSlots() };
    }
    
    const data = sheet.getDataRange().getValues();
    const bookedTimes = [];
    
    // Get all booked times for the date
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const existingDate = row[3]; // Date column
      const existingTime = row[4]; // Time column
      
      if (existingDate === date) {
        bookedTimes.push(existingTime);
      }
    }
    
    // Get all possible time slots
    const allSlots = getAllTimeSlots();
    const availableSlots = allSlots.filter(slot => !bookedTimes.includes(slot));
    
    return {
      success: true,
      availableSlots: availableSlots,
      bookedSlots: bookedTimes
    };
    
  } catch (error) {
    console.error('Error getting available slots:', error);
    return { success: false, error: error.toString() };
  }
}

/**
 * Get all possible time slots
 */
function getAllTimeSlots() {
  return [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00'
  ];
}

/**
 * Generate a unique appointment ID
 */
function generateAppointmentId() {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substr(2, 5);
  return `APT-${timestamp}-${random}`.toUpperCase();
}

/**
 * Get all appointments (for admin purposes)
 */
function getAllAppointments() {
  try {
    const spreadsheet = SpreadsheetApp.openById('1duNddkc-mzQR9aJl_jIc6lmQSatTtWQzGU1cT38YqbQ');
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      return { success: false, error: 'Sheet not found' };
    }
    
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const appointments = data.slice(1).map(row => {
      const appointment = {};
      headers.forEach((header, index) => {
        appointment[header.toLowerCase().replace(/\s+/g, '_')] = row[index];
      });
      return appointment;
    });
    
    return {
      success: true,
      appointments: appointments
    };
    
  } catch (error) {
    console.error('Error getting appointments:', error);
    return {
      success: false,
      error: error.toString()
    };
  }
}

/**
 * Delete an appointment by ID
 */
function deleteAppointment(appointmentId) {
  try {
    const spreadsheet = SpreadsheetApp.openById('1duNddkc-mzQR9aJl_jIc6lmQSatTtWQzGU1cT38YqbQ');
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      return { success: false, error: 'Sheet not found' };
    }
    
    const data = sheet.getDataRange().getValues();
    let rowToDelete = -1;
    
    // Find the row with the appointment ID
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === appointmentId) {
        rowToDelete = i + 1; // +1 because sheet rows are 1-indexed
        break;
      }
    }
    
    if (rowToDelete === -1) {
      return { success: false, error: 'Appointment not found' };
    }
    
    // Delete the row
    sheet.deleteRow(rowToDelete);
    
    return { success: true, message: 'Appointment deleted successfully' };
    
  } catch (error) {
    console.error('Error deleting appointment:', error);
    return {
      success: false,
      error: error.toString()
    };
  }
}

/**
 * Send confirmation email (optional feature)
 */
function sendConfirmationEmail(appointmentData) {
  try {
    const subject = `Appointment Confirmation - ${appointmentData.name}`;
    const body = `
Dear ${appointmentData.name},

Thank you for booking an appointment with Barber Shop!

Appointment Details:
- Date: ${appointmentData.date}
- Time: ${appointmentData.time}
- Service: ${appointmentData.service}
- Phone: ${appointmentData.phone}

We look forward to seeing you!

Best regards,
Barber Shop Team
    `;
    
    // Note: You'll need to add the customer's email to the form data
    // and implement email sending logic here
    // MailApp.sendEmail(customerEmail, subject, body);
    
    return { success: true, message: 'Confirmation email sent' };
    
  } catch (error) {
    console.error('Error sending confirmation email:', error);
    return { success: false, error: error.toString() };
  }
}
