import os
import pickle
import pandas as pd
import numpy as np
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load trained model and features
try:
    with open("churn_model.pkl", "rb") as f:
        model = pickle.load(f)
    with open("model_features.pkl", "rb") as f:
        model_features = pickle.load(f)
except Exception as e:
    print(f"Error loading model: {e}")
    model = None
    model_features = []

# Load and clean dataset
try:
    df = pd.read_csv("data/telco.csv")
    df['TotalCharges'] = pd.to_numeric(df['TotalCharges'], errors='coerce').fillna(0)
    df['MonthlyCharges'] = pd.to_numeric(df['MonthlyCharges'], errors='coerce').fillna(0)
    df['tenure'] = pd.to_numeric(df['tenure'], errors='coerce').fillna(0).astype(int)
    df['SeniorCitizen'] = pd.to_numeric(df['SeniorCitizen'], errors='coerce').fillna(0).astype(int)
    df['ChurnBinary'] = df['Churn'].apply(lambda x: 1 if x == 'Yes' else 0)
except Exception as e:
    print(f"Error loading data: {e}")
    df = pd.DataFrame()

@app.route("/")
def home():
    return send_from_directory('frontend', 'dashboard.html')

@app.route("/<path:path>")
def serve_static(path):
    if os.path.exists(os.path.join('frontend', path)):
        return send_from_directory('frontend', path)
    return "Not Found", 404

@app.route("/api/dashboard-stats", methods=["GET"])
def dashboard_stats():
    if df.empty: return jsonify({"error": "Data not loaded"}), 500
    
    total_customers = len(df)
    churned_customers = int(df['ChurnBinary'].sum())
    churn_rate = round((churned_customers / total_customers) * 100, 2)
    
    return jsonify({
        "total_customers": total_customers,
        "churned_customers": churned_customers,
        "active_customers": total_customers - churned_customers,
        "churn_rate": churn_rate,
        "total_revenue": round(float(df['TotalCharges'].sum()), 2),
        "avg_monthly_charges": round(float(df['MonthlyCharges'].mean()), 2),
        "avg_tenure": round(float(df['tenure'].mean()), 2),
        "contract_distribution": df['Contract'].value_counts().to_dict(),
        "internet_service_distribution": df['InternetService'].value_counts().to_dict()
    })

@app.route("/api/churn-by-tenure", methods=["GET"])
def churn_by_tenure():
    if df.empty: return jsonify({"error": "Data not loaded"}), 500
    
    # Use temporary column for tenure grouping
    temp_df = df.copy()
    temp_df['TenureGroup'] = pd.cut(temp_df['tenure'], 
                                   bins=[-1, 12, 24, 36, 48, 100],
                                   labels=['0-12', '13-24', '25-36', '37-48', '49+'])
    
    stats = temp_df.groupby('TenureGroup')['ChurnBinary'].agg(['sum', 'count'])
    stats['rate'] = (stats['sum'] / stats['count']) * 100
    
    return jsonify({
        "labels": [str(x) for x in stats.index],
        "churn_counts": [int(x) for x in stats['sum']],
        "total_counts": [int(x) for x in stats['count']],
        "churn_rates": [round(float(x), 2) for x in stats['rate']]
    })

@app.route("/api/revenue-analysis", methods=["GET"])
def revenue_analysis():
    if df.empty: return jsonify({"error": "Data not loaded"}), 500
    
    rev_by_contract = df.groupby('Contract')['MonthlyCharges'].agg(['sum', 'mean', 'count'])
    
    return jsonify({
        "revenue_by_contract": {
            "labels": [str(x) for x in rev_by_contract.index],
            "total_revenue": [round(float(x), 2) for x in rev_by_contract['sum']],
            "avg_revenue": [round(float(x), 2) for x in rev_by_contract['mean']],
            "customer_count": [int(x) for x in rev_by_contract['count']]
        },
        "revenue_by_churn": {
            "churned": round(float(df[df['ChurnBinary'] == 1]['TotalCharges'].sum()), 2),
            "active": round(float(df[df['ChurnBinary'] == 0]['TotalCharges'].sum()), 2)
        }
    })

@app.route("/api/customer-list", methods=["GET"])
def customer_list():
    if df.empty or model is None: return jsonify({"error": "System not ready"}), 500
    
    page = int(request.args.get('page', 1))
    per_page = int(request.args.get('per_page', 100))
    
    start_idx = (page - 1) * per_page
    end_idx = start_idx + per_page
    
    customers_subset = df.iloc[start_idx:end_idx].copy()
    
    # Prepare data for prediction
    features_to_drop = ['customerID', 'Churn', 'ChurnBinary']
    available_features = [f for f in features_to_drop if f in customers_subset.columns]
    customers_encoded = pd.get_dummies(customers_subset.drop(available_features, axis=1))
    customers_encoded = customers_encoded.reindex(columns=model_features, fill_value=0)
    
    # Predict
    try:
        predictions = model.predict(customers_encoded)
        probabilities = model.predict_proba(customers_encoded)
    except Exception as e:
        print(f"Prediction error: {e}")
        predictions = ["Error"] * len(customers_subset)
        probabilities = [[0.0, 0.0]] * len(customers_subset)
    
    customer_data = []
    for idx, (_, row) in enumerate(customers_subset.iterrows()):
        # Handle string or int predictions
        pred = predictions[idx]
        pred_binary = 1 if pred == 'Yes' or pred == 1 else 0
        
        # Handle probability array shape
        try:
            prob = float(probabilities[idx][1]) if len(probabilities[idx]) > 1 else float(probabilities[idx][0])
        except:
            prob = 0.0

        customer_data.append({
            "customer_id": str(row['customerID']),
            "gender": str(row['gender']),
            "tenure": int(row['tenure']),
            "monthly_charges": round(float(row['MonthlyCharges']), 2),
            "total_charges": round(float(row['TotalCharges']), 2),
            "contract": str(row['Contract']),
            "internet_service": str(row['InternetService']),
            "actual_churn": str(row['Churn']),
            "predicted_churn": pred_binary,
            "churn_probability": round(prob * 100, 2)
        })
    
    return jsonify({
        "customers": customer_data,
        "total_customers": len(df),
        "page": page,
        "total_pages": (len(df) + per_page - 1) // per_page
    })

@app.route("/predict", methods=["POST"])
def predict():
    if model is None: return jsonify({"error": "Model not loaded"}), 500
    
    data = request.json
    input_df = pd.DataFrame([data])
    input_encoded = pd.get_dummies(input_df).reindex(columns=model_features, fill_value=0)
    
    prediction = model.predict(input_encoded)[0]
    probability = model.predict_proba(input_encoded)[0][1]
    
    pred_binary = 1 if prediction == 'Yes' or prediction == 1 else 0
    
    return jsonify({
        "churn_prediction": pred_binary,
        "churn_probability": round(float(probability) * 100, 2)
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
