# Smart Crop & Loan Advisory Web Application

A complete full-stack AI-based agricultural advisory platform that helps farmers make informed decisions about crop selection and loan eligibility using machine learning predictions.

## Features

### 1. User Experience Levels
- **Beginner**: Simplified UI with essential features
- **Intermediate**: Moderate complexity with helpful suggestions and statistics
- **Experienced**: Advanced analytics, detailed charts, and comprehensive data

### 2. Multilingual Support
- English
- Tamil (தமிழ்)
- Hindi (हिंदी)
- Dynamic language switching throughout the app

### 3. Crop Prediction
- Input fields: Land size, soil type, temperature, humidity, rainfall, location
- AI-powered recommendations for multiple suitable crops
- Detailed information for each crop:
  - Confidence/suitability score
  - Expected yield
  - Best season
  - Water requirements
  - Profitability indicators

### 4. Loan Prediction
- Input fields: Monthly income, credit score, loan amount, land size, tenure
- Comprehensive loan assessment:
  - Approval status (Approved/Rejected/Conditional)
  - Monthly EMI calculation
  - Risk level analysis
  - Interest rate estimation
  - Total amount and interest breakdown
  - Personalized recommendations

### 5. Land Analysis
- Upload land images for analysis
- Soil health assessment
- Moisture level monitoring
- Nutrient status evaluation
- Actionable recommendations

### 6. About & Resources
- Farming tips and best practices
- Seasonal crop guide (Kharif, Rabi, Zaid)
- Government schemes information
- Educational resources

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- Context API for state management

### Backend
- **Supabase** for database and authentication
- **PostgreSQL** database with Row Level Security (RLS)
- **Supabase Edge Functions** (Deno) for ML predictions

### Database Schema
- `user_profiles`: User information and preferences
- `crop_predictions`: Historical crop prediction data
- `loan_predictions`: Loan assessment records

## Project Structure

```
project/
├── src/
│   ├── components/
│   │   └── Navigation.tsx          # Main navigation bar
│   ├── contexts/
│   │   ├── AuthContext.tsx         # Authentication state management
│   │   └── LanguageContext.tsx     # Language/translation management
│   ├── lib/
│   │   └── supabase.ts             # Supabase client configuration
│   ├── locales/
│   │   ├── en.json                 # English translations
│   │   ├── ta.json                 # Tamil translations
│   │   └── hi.json                 # Hindi translations
│   ├── pages/
│   │   ├── LandingPage.tsx         # User level selection
│   │   ├── LoginPage.tsx           # Login form
│   │   ├── SignupPage.tsx          # Registration form
│   │   ├── Dashboard.tsx           # Main dashboard
│   │   ├── CropPredictionPage.tsx  # Crop prediction interface
│   │   ├── LoanPredictionPage.tsx  # Loan prediction interface
│   │   ├── LandAnalysisPage.tsx    # Land analysis tool
│   │   └── AboutPage.tsx           # Information and resources
│   ├── App.tsx                     # Main application component
│   ├── main.tsx                    # Application entry point
│   └── index.css                   # Global styles
├── supabase/
│   └── functions/
│       ├── crop-prediction/        # ML crop prediction API
│       └── loan-prediction/        # ML loan prediction API
└── .env                            # Environment variables
```

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Supabase account

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables (already set up):
- `VITE_SUPABASE_URL`: Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key

3. Database is already configured with:
- User profiles table
- Crop predictions table
- Loan predictions table
- Row Level Security policies

4. Edge Functions are deployed:
- `crop-prediction`: AI-based crop recommendation
- `loan-prediction`: Loan eligibility assessment

### Running the Application

Development mode:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## ML Prediction Models

### Crop Prediction Algorithm
The crop prediction system uses a rule-based ML approach that considers:
- Soil type compatibility
- Temperature range suitability
- Humidity requirements
- Rainfall patterns
- Geographic location

Returns multiple crop recommendations with confidence scores.

### Loan Prediction Algorithm
The loan prediction system evaluates:
- Credit score (300-850 range)
- Loan-to-income ratio
- Loan-to-value ratio (based on land collateral)
- EMI affordability
- Risk assessment

Returns approval status, EMI calculations, and personalized recommendations.

## User Experience by Level

### Beginner
- Simple, clean interface
- Basic statistics
- Essential features only
- Guided workflows

### Intermediate
- Quick statistics dashboard
- Recent predictions history
- Enhanced data visualization
- More input options

### Experienced
- Comprehensive analytics
- Detailed prediction history
- Advanced data tables
- Full feature access
- Historical trend analysis

## Security Features

- Email/password authentication via Supabase Auth
- Row Level Security (RLS) on all database tables
- Secure API endpoints with JWT verification
- User data isolation
- Session management

## API Endpoints

### Crop Prediction
```
POST /functions/v1/crop-prediction
```
Request body:
```json
{
  "landSize": 5,
  "soilType": "loamy",
  "temperature": 25,
  "humidity": 70,
  "rainfall": 800,
  "location": "Tamil Nadu"
}
```

### Loan Prediction
```
POST /functions/v1/loan-prediction
```
Request body:
```json
{
  "income": 50000,
  "creditScore": 700,
  "loanAmount": 500000,
  "landSize": 5,
  "loanTenure": 60
}
```

## Future Enhancements

- Real-time weather integration
- Market price predictions
- Crop disease detection using image recognition
- Mobile application
- Community forum
- Expert consultation booking
- Yield tracking and analytics
- IoT sensor integration

## Support

For questions or issues, please refer to the About page in the application or contact support.

## License

Private project - All rights reserved
