# Quick Setup Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Create Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Copy the Sheet ID from the URL (between `/d/` and `/edit`)

### Step 2: Set up Google Apps Script
1. Go to [Google Apps Script](https://script.google.com)
2. Create a new project
3. Copy the code from `google-apps-script.js` and paste it
4. Update `SHEET_ID` with your actual Google Sheet ID
5. Save the project

### Step 3: Deploy the Script
1. Click "Deploy" → "New deployment"
2. Choose "Web app"
3. Set "Execute as" to "Me"
4. Set "Who has access" to "Anyone"
5. Click "Deploy"
6. Copy the web app URL

### Step 4: Update Configuration
1. Open `config.js`
2. Replace `YOUR_GOOGLE_SHEET_ID` with your Sheet ID
3. Replace `YOUR_GOOGLE_SCRIPT_URL` with your web app URL

### Step 5: Test
1. Open `index.html` in your browser
2. Fill out the form and submit
3. Check your Google Sheet for the appointment data

## 📁 Files Created

- `index.html` - Main booking page
- `script.js` - Form handling and validation
- `config.js` - Configuration settings
- `google-apps-script.js` - Backend script for Google Sheets
- `test.html` - Test page for debugging
- `README.md` - Complete documentation
- `SETUP_GUIDE.md` - This quick setup guide

## 🎯 Features Included

✅ Modern, responsive design  
✅ Form validation  
✅ Phone number formatting  
✅ Google Sheets integration  
✅ Success/error messages  
✅ Mobile-friendly  
✅ Professional styling  

## 🔧 Customization

Edit `config.js` to customize:
- Business information
- Available time slots
- Services and prices
- Colors and styling

## 📞 Support

If you need help, check the `README.md` file for detailed instructions and troubleshooting tips.
