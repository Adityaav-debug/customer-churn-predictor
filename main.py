from flask_cors import CORS
from flask import Flask, request, jsonify
import pickle
import pandas as pd

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# Load trained model
with open("churn_model.pkl", "rb") as f:
    model = pickle.load(f)

# Load feature names
with open("model_features.pkl", "rb") as f:
    model_features = pickle.load(f)

@app.route("/")
def home():
    return "Churn Prediction API is running 🚀"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    # Convert input to DataFrame
    input_df = pd.DataFrame([data])

    # One-hot encode input
    input_encoded = pd.get_dummies(input_df)

    # Align with training features
    input_encoded = input_encoded.reindex(columns=model_features, fill_value=0)

    # Make prediction
    prediction = model.predict(input_encoded)[0]

    return jsonify({
        "churn_prediction": prediction
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0",port=5000,debug=True)
