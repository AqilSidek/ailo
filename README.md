# Vitamin Recommender Mobile App

A React Native mobile application that provides personalized vitamin supplement recommendations based on user symptoms and health conditions.

## Features

- **Symptom-Based Recommendations**: Enter your symptoms to get personalized vitamin recommendations
- **Comprehensive Vitamin Database**: Includes 10+ vitamins and minerals with detailed information
- **User Health Profile**: Track medical conditions, medications, and allergies
- **Recommendation History**: View and manage past recommendations
- **Medical Disclaimers**: Important safety warnings and medical advice notices
- **Modern UI/UX**: Beautiful, intuitive interface with Material Design

## Screenshots

The app includes three main screens:
- **Home**: Symptom input and recommendation results
- **Profile**: Health information management
- **History**: Past recommendation tracking

## Installation

### Prerequisites

- Node.js (v14 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Setup

1. **Clone or download the project**
   ```bash
   cd vitamin-recommender
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup (macOS only)**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Run the app**
   
   For Android:
   ```bash
   npm run android
   ```
   
   For iOS:
   ```bash
   npm run ios
   ```

## Usage

### Getting Recommendations

1. Open the app and go to the Home tab
2. Tap the symptom input field
3. Search and select symptoms from the list or type custom symptoms
4. Tap "Get Recommendations" to see personalized vitamin suggestions
5. Review detailed information including dosages, benefits, and warnings

### Managing Your Profile

1. Go to the Profile tab
2. Enter your basic information (name, age, gender)
3. Add any medical conditions, current medications, or allergies
4. Update special conditions like pregnancy or breastfeeding status
5. Save your profile for better recommendations

### Viewing History

1. Go to the History tab
2. View all past recommendations with dates
3. Tap "View Details" to see full recommendation information
4. Delete individual recommendations or clear all history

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

Each vitamin includes:
- Recommended dosages
- Natural food sources
- Potential interactions and warnings
- Symptom mappings

## Important Medical Disclaimer

⚠️ **This app is for informational purposes only and is NOT a substitute for professional medical advice, diagnosis, or treatment.**

- Always consult with a qualified healthcare provider before starting any supplement regimen
- The recommendations are based on general symptom patterns and may not be appropriate for everyone
- Consider your individual health conditions, medications, and allergies
- Some supplements can interact with medications or medical conditions

## Technical Details

### Architecture
- **Framework**: React Native 0.72.6
- **Navigation**: React Navigation 6
- **UI Components**: React Native Paper (Material Design)
- **Storage**: AsyncStorage for local data persistence
- **State Management**: React Hooks (useState, useEffect)

### Key Components
- `HomeScreen`: Main recommendation interface
- `ProfileScreen`: Health profile management
- `HistoryScreen`: Recommendation history tracking
- `vitaminDatabase.js`: Comprehensive vitamin and symptom data

### Data Storage
- User profiles stored locally using AsyncStorage
- Recommendation history persisted between app sessions
- No external API calls - all data is local

## Development

### Project Structure
```
src/
├── screens/
│   ├── HomeScreen.js
│   ├── ProfileScreen.js
│   └── HistoryScreen.js
├── data/
│   └── vitaminDatabase.js
└── styles/
    └── theme.js
```

### Adding New Vitamins
To add new vitamins to the database, edit `src/data/vitaminDatabase.js` and add entries to the `vitamins` object with the required properties:
- name, type, benefits, symptoms, dosage, sources, warnings, interactions

### Customization
- Modify `src/styles/theme.js` to change the app's color scheme
- Update the vitamin database to include additional supplements
- Customize the UI components in individual screen files

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational and informational purposes. Please ensure compliance with medical app regulations in your jurisdiction.

## Support

For questions or issues, please refer to the React Native documentation or create an issue in the project repository.
