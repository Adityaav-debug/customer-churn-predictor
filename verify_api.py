import requests

def test_api():
    base_url = "http://127.0.0.1:5000/api"
    
    endpoints = [
        "/dashboard-stats",
        "/churn-by-tenure",
        "/revenue-analysis",
        "/customer-list?page=1&per_page=5"
    ]
    
    for ep in endpoints:
        try:
            print(f"Testing {ep}...")
            r = requests.get(base_url + ep)
            print(f"Status: {r.status_code}")
            if r.status_code != 200:
                print(f"Error: {r.text}")
            else:
                print(f"Success! Keys: {list(r.json().keys())}")
        except Exception as e:
            print(f"Failed to connect: {e}")

if __name__ == "__main__":
    test_api()
