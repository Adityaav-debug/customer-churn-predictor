# 📊 ChurnGuard AI - Advanced Analytics Dashboard

## 🎯 Overview

A comprehensive customer churn prediction and analytics platform featuring:
- **7,043 real customer records** with 21 parameters
- **Advanced ML predictions** with probability scores
- **Interactive analytics dashboard** with multiple visualizations
- **Dark, sophisticated UI** inspired by modern data platforms

---

## ✨ New Dashboard Features

### 📈 **Analytics Dashboard** (`dashboard.html`)

#### **Key Metrics (KPI Cards)**
1. **Total Customers**: Complete customer base overview
2. **Churned Customers**: Count and percentage of churned customers
3. **Active Customers**: Current active customer base
4. **Total Revenue**: Cumulative revenue with average monthly charges

#### **Interactive Visualizations**
1. **Churn Rate Gauge**: Real-time churn percentage with doughnut chart
2. **Churn by Tenure**: Stacked bar chart showing churn patterns across customer tenure groups
3. **Revenue Analysis**: Dual-axis chart comparing revenue by contract type with customer counts
4. **Internet Service Distribution**: Service type breakdown with doughnut chart

#### **Customer Data Table**
- **100 customers per page** with pagination
- **10 key parameters** displayed per customer:
  - Customer ID, Gender, Tenure
  - Monthly Charges, Total Charges
  - Contract Type, Internet Service
  - Actual Churn Status
  - **ML Predicted Churn**
  - **Churn Risk Probability** (color-coded)

---

## 🎨 Design Features

### **Dark Sophisticated Theme**
- **Background**: Deep navy (#0a0e1a, #111827)
- **Accent Colors**: Gold (#f59e0b) and Orange (#fb923c)
- **Cards**: Glassmorphism with subtle borders
- **Typography**: Inter font family for modern readability

### **Visual Hierarchy**
- Sidebar navigation with active states
- Color-coded risk badges (High/Medium/Low)
- Gradient icons for KPI cards
- Smooth hover animations throughout

---

## 🚀 How to Run

### **1. Start the Analytics Backend**
```bash
python analytics.py
```
The API will run on `http://127.0.0.1:5000`

### **2. Open the Dashboard**
Navigate to:
```
file:///c:/Users/aditya.v/Desktop/customer-churn/frontend/dashboard.html
```
Or simply double-click `dashboard.html` in the `frontend` folder.

---

## 📊 Available Parameters (21 Total)

The model now analyzes **21 customer parameters** including:

### **Demographics**
- Customer ID
- Gender
- Senior Citizen status
- Partner status
- Dependents

### **Account Information**
- Tenure (months with company)
- Contract Type (Month-to-month, One year, Two year)
- Payment Method
- Paperless Billing

### **Services**
- Phone Service
- Multiple Lines
- Internet Service (DSL, Fiber optic, No)
- Online Security
- Online Backup
- Device Protection
- Tech Support
- Streaming TV
- Streaming Movies

### **Financial**
- Monthly Charges
- Total Charges
- **Churn Status** (Target variable)

---

## 🔌 API Endpoints

### **Dashboard Statistics**
```
GET /api/dashboard-stats
```
Returns: Total customers, churn rate, revenue metrics, contract distribution

### **Churn by Tenure**
```
GET /api/churn-by-tenure
```
Returns: Churn rates grouped by tenure periods

### **Revenue Analysis**
```
GET /api/revenue-analysis
```
Returns: Revenue breakdown by contract type and churn status

### **Customer List**
```
GET /api/customer-list?page=1&per_page=100
```
Returns: Paginated customer data with ML predictions

### **Service Analysis**
```
GET /api/service-analysis
```
Returns: Churn rates by service usage patterns

### **Single Prediction**
```
POST /predict
```
Body: Customer parameters (JSON)
Returns: Churn prediction and probability

---

## 📁 Project Structure

```
customer-churn/
├── frontend/
│   ├── index.html           # Landing page with navigation
│   ├── dashboard.html       # Analytics dashboard (NEW!)
│   ├── dashboard.css        # Dashboard styling (NEW!)
│   ├── dashboard.js         # Dashboard logic + Chart.js (NEW!)
│   ├── predictor.html       # Quick prediction tool
│   ├── style.css            # Shared styles
│   └── script.js            # Predictor logic
├── data/
│   └── telco.csv            # 7,043 customer records
├── analytics.py             # Analytics API backend (NEW!)
├── main.py                  # Original prediction API
├── churn_model.pkl          # Trained ML model
└── model_features.pkl       # Feature names
```

---

## 🎯 Key Improvements

### **From Basic to Enterprise**
✅ **3 parameters** → **21 parameters** for predictions  
✅ **Simple form** → **Comprehensive analytics dashboard**  
✅ **Single prediction** → **7,043 customer analysis**  
✅ **Basic UI** → **Dark sophisticated design**  
✅ **No visualizations** → **5 interactive charts**  
✅ **No history** → **Paginated customer table with ML predictions**  

### **Technical Enhancements**
✅ Chart.js integration for beautiful visualizations  
✅ RESTful API with multiple analytics endpoints  
✅ Real-time data fetching with async/await  
✅ Responsive design for all screen sizes  
✅ Color-coded risk assessment (High/Medium/Low)  
✅ Auto-refresh capability (every 5 minutes)  

---

## 🎨 UI Inspiration

The dashboard design is inspired by modern data analytics platforms with:
- **Dark theme** for reduced eye strain
- **Gold/orange accents** for premium feel
- **Glassmorphism cards** for depth
- **Gradient visualizations** for visual appeal
- **Sidebar navigation** for easy access
- **KPI cards** for quick insights

---

## 💡 Usage Tips

1. **Dashboard Overview**: Start with the dashboard to see overall metrics
2. **Analyze Trends**: Use the tenure and revenue charts to identify patterns
3. **Review Customers**: Scroll through the customer table to see individual predictions
4. **Quick Predictions**: Use the predictor tool for single customer analysis
5. **Export Data**: Use the export button to save customer lists

---

## 🔧 Technologies Used

- **Backend**: Flask, Python, Pandas, NumPy, scikit-learn
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Visualization**: Chart.js 4.4.0
- **Data**: Telco Customer Churn Dataset (7,043 records)
- **Styling**: Custom CSS with CSS Variables, Glassmorphism
- **Fonts**: Inter (Google Fonts)

---

## 📈 Model Performance

The ML model analyzes all 21 parameters to provide:
- **Binary prediction**: Will the customer churn? (Yes/No)
- **Probability score**: Confidence level (0-100%)
- **Risk classification**: High (>70%), Medium (40-70%), Low (<40%)

---

## 🎉 What's New

### **Version 2.0 - Analytics Dashboard**
- ✨ Complete analytics dashboard with 5 visualizations
- 📊 Real-time KPI cards with live metrics
- 👥 Customer table with 100+ records per page
- 🎨 Dark sophisticated UI with gold accents
- 📈 Interactive Chart.js visualizations
- 🔌 RESTful API with 6 endpoints
- 💾 Analysis of 7,043 customers with 21 parameters

### **Version 1.0 - Basic Predictor**
- Simple prediction form with 3 parameters
- Basic glassmorphism UI
- Prediction history tracking
- Single customer predictions

---

Enjoy your enterprise-grade customer churn analytics platform! 🚀✨
