import pickle
import pandas as pd

# Load trained model
with open("churn_model.pkl", "rb") as f:
    model = pickle.load(f)

# Load feature names
with open("model_features.pkl", "rb") as f:
    model_features = pickle.load(f)

# Create dummy input
data = {
    "tenure": 12,
    "MonthlyCharges": 56,
    "TotalCharges": 768
}
input_df = pd.DataFrame([data])
input_encoded = pd.get_dummies(input_df)
input_encoded = input_encoded.reindex(columns=model_features, fill_value=0)

# Make prediction
prediction = model.predict(input_encoded)[0]
print(f"Prediction: {prediction}")
print(f"Type: {type(prediction)}")
