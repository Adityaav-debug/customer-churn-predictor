import urllib.request
import json

data = {
    "tenure": 12,
    "MonthlyCharges": 56,
    "TotalCharges": 768
}

req = urllib.request.Request("http://127.0.0.1:5000/predict")
req.add_header('Content-Type', 'application/json; charset=utf-8')
jsondata = json.dumps(data)
jsondataasbytes = jsondata.encode('utf-8')
req.add_header('Content-Length', len(jsondataasbytes))

try:
    response = urllib.request.urlopen(req, jsondataasbytes)
    print(response.read().decode('utf-8'))
except Exception as e:
    print(f"Error: {e}")
