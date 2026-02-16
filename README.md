# ChurnGuard AI - Customer Churn Prediction System

A beautiful, modern web application for predicting customer churn using machine learning.

## ✨ New Features

### 🎨 Premium UI/UX Design
- **Glassmorphism Design**: Modern glass-effect cards with backdrop blur
- **Gradient Accents**: Vibrant color gradients throughout the interface
- **Smooth Animations**: Fade-in, slide-up, and hover effects for enhanced user experience
- **Dark Theme**: Eye-friendly dark mode with carefully selected color palette

### 📊 Enhanced Functionality
1. **Prediction History**: Automatically tracks your last 5 predictions with timestamps
2. **Visual Feedback**: Clear color-coded results (green for safe, red for churn risk)
3. **Loading States**: Professional loading spinner during API calls
4. **Error Handling**: User-friendly error messages if backend is unavailable
5. **Local Storage**: Prediction history persists across browser sessions

### 🎯 User Experience Improvements
- **Responsive Design**: Works beautifully on all screen sizes
- **Input Validation**: Required fields with appropriate min/max values
- **Clear Labels**: Descriptive placeholders and labels for all inputs
- **Back Navigation**: Easy navigation between pages
- **Professional Typography**: Google Fonts (Outfit) for modern aesthetics

## 🚀 How to Run

### 1. Start the Backend (Flask API)
```bash
python main.py
```
The API will run on `http://127.0.0.1:5000`

### 2. Open the Frontend
Simply open `frontend/index.html` in your browser, or use a local server:
```bash
cd frontend
python -m http.server 8000
```
Then visit `http://localhost:8000`

## 📝 How to Use

1. **Home Page**: Click "Start Prediction System" to begin
2. **Enter Customer Data**:
   - **Tenure**: Number of months the customer has been with the company
   - **Monthly Charges**: Current monthly billing amount in dollars
   - **Total Charges**: Cumulative charges over the customer's lifetime
3. **Click "Analyze Customer"**: The system will predict churn risk
4. **View Results**: 
   - ✓ **Low Churn Risk**: Customer is likely to stay
   - ⚠ **High Churn Risk**: Customer may leave soon
5. **Check History**: View your recent predictions below the form

## 🎨 Design Features

- **Color Palette**: Indigo (#6366f1) and Purple (#a855f7) gradients
- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Micro-animations**: Subtle hover and transition effects
- **Responsive Layout**: Adapts to different screen sizes
- **Modern Typography**: Clean, readable Outfit font family

## 🛠 Technical Stack

- **Backend**: Flask + Python
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Custom CSS with CSS Variables
- **Storage**: LocalStorage for prediction history
- **ML Model**: Pre-trained scikit-learn model (pickle)

## 📦 File Structure

```
customer-churn/
├── frontend/
│   ├── index.html          # Landing page
│   ├── predictor.html      # Prediction interface
│   ├── style.css           # All styling
│   └── script.js           # Frontend logic
├── main.py                 # Flask API
├── churn_model.pkl         # Trained ML model
└── model_features.pkl      # Feature names
```

## 🎯 Key Improvements Made

1. ✅ Modern glassmorphism design system
2. ✅ Gradient text and button effects
3. ✅ Prediction history tracking
4. ✅ Loading states and animations
5. ✅ Enhanced error handling
6. ✅ Responsive layout
7. ✅ Professional typography
8. ✅ Color-coded results
9. ✅ Local storage persistence
10. ✅ CORS enabled for API communication

Enjoy your beautiful new ChurnGuard AI interface! 🎉
