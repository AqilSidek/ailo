# Vitamin Recommender - Web Version

A web-based application that provides personalized vitamin supplement recommendations based on user symptoms.

## Features

- **Symptom-Based Recommendations**: Enter your symptoms to get personalized vitamin recommendations
- **Comprehensive Vitamin Database**: Includes 10+ vitamins and minerals with detailed information
- **Common Symptoms Browser**: Browse and select from a list of common symptoms
- **Local History**: Recommendations are saved locally in your browser
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Medical Disclaimers**: Important safety warnings and medical advice notices

## Quick Start

### Option 1: Python Server (Recommended)
```bash
cd web-version
python3 -m http.server 8000
```
Then open your browser to: http://localhost:8000

### Option 2: Node.js Server
```bash
cd web-version
npm install
npm run serve
```

### Option 3: Direct File Access
Simply open `index.html` in your web browser (some features may be limited due to CORS restrictions).

## Usage

1. **Add Symptoms**: Type symptoms in the input field or click the list icon to browse common symptoms
2. **Get Recommendations**: Click "Get Recommendations" to see personalized vitamin suggestions
3. **Review Results**: Each recommendation includes:
   - Recommended dosages
   - Key benefits
   - Matching symptoms
   - Natural food sources
   - Important warnings and interactions

## Vitamin Database

The app includes comprehensive information for:

- **Vitamin D**: Bone health, immune support, mood regulation
- **Vitamin B12**: Nerve function, red blood cell formation
- **Vitamin C**: Immune support, collagen synthesis
- **Iron**: Oxygen transport, energy production
- **Magnesium**: Muscle and nerve function
- **Omega-3**: Heart health, brain function
- **Zinc**: Immune function, wound healing
- **Vitamin E**: Antioxidant, skin health
- **Folate**: DNA synthesis, red blood cell formation
- **Calcium**: Bone health, muscle function

## Important Medical Disclaimer

⚠️ **This app is for informational purposes only and is NOT a substitute for professional medical advice, diagnosis, or treatment.**

- Always consult with a qualified healthcare provider before starting any supplement regimen
- The recommendations are based on general symptom patterns and may not be appropriate for everyone
- Consider your individual health conditions, medications, and allergies
- Some supplements can interact with medications or medical conditions

## Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **UI Framework**: Bootstrap 5
- **Icons**: Font Awesome 6
- **Storage**: LocalStorage for recommendation history
- **No Backend Required**: All processing is done client-side

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Files Structure

```
web-version/
├── index.html          # Main HTML file
├── app.js             # Application logic
├── vitaminDatabase.js # Vitamin and symptom data
├── package.json       # Node.js dependencies (optional)
└── README.md          # This file
```

## Development

To modify the app:

1. **Add New Vitamins**: Edit `vitaminDatabase.js` and add entries to the `vitamins` object
2. **Modify UI**: Update `index.html` and the CSS styles
3. **Change Logic**: Modify functions in `app.js`

## License

This project is for educational and informational purposes. Please ensure compliance with medical app regulations in your jurisdiction.
