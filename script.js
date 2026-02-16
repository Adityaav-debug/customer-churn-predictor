// History storage
let predictionHistory = JSON.parse(localStorage.getItem('churnHistory')) || [];

// Update history display
function updateHistoryDisplay() {
  const historyLog = document.getElementById('history-log');
  if (!historyLog) return;

  if (predictionHistory.length === 0) {
    historyLog.innerHTML = '<p style="opacity: 0.5;">No predictions yet</p>';
    return;
  }

  historyLog.innerHTML = predictionHistory
    .slice(-5)
    .reverse()
    .map(item => `
      <div style="background: rgba(15, 23, 42, 0.6); padding: 1rem; border-radius: 8px; margin-bottom: 0.5rem; border-left: 3px solid ${item.churn === 1 ? '#f87171' : '#4ade80'};">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span style="color: #cbd5e1;">Tenure: ${item.tenure}m | Monthly: $${item.monthly} | Total: $${item.total}</span>
          <span style="color: ${item.churn === 1 ? '#f87171' : '#4ade80'}; font-weight: 600;">
            ${item.churn === 1 ? '⚠ CHURN' : '✓ SAFE'}
          </span>
        </div>
        <div style="font-size: 0.75rem; color: #64748b; margin-top: 0.5rem;">${item.timestamp}</div>
      </div>
    `).join('');
}

// Form submission handler
document.getElementById('churn-form').addEventListener('submit', async function (e) {
  e.preventDefault();

  const loader = document.getElementById('loader');
  const resultDiv = document.getElementById('result');
  const predictBtn = document.getElementById('predict-btn');

  // Get form values
  const tenure = Number(document.getElementById('tenure').value);
  const monthly = Number(document.getElementById('monthly').value);
  const total = Number(document.getElementById('total').value);

  const data = {
    tenure: tenure,
    MonthlyCharges: monthly,
    TotalCharges: total
  };

  // Show loading state
  loader.style.display = 'block';
  predictBtn.disabled = true;
  predictBtn.style.opacity = '0.6';
  resultDiv.style.display = 'none';

  try {
    const res = await fetch("/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      throw new Error('API request failed');
    }

    const result = await res.json();
    const churnPrediction = result.churn_prediction;

    // Save to history
    const historyItem = {
      tenure: tenure,
      monthly: monthly,
      total: total,
      churn: churnPrediction,
      timestamp: new Date().toLocaleString()
    };

    predictionHistory.push(historyItem);
    localStorage.setItem('churnHistory', JSON.stringify(predictionHistory));
    updateHistoryDisplay();

    // Display result with animation
    resultDiv.style.display = 'block';

    if (churnPrediction === 1) {
      resultDiv.className = 'result-danger';
      resultDiv.innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">⚠️</div>
        <div style="font-size: 1.4rem; font-weight: 700;">High Churn Risk</div>
        <div style="font-size: 0.9rem; margin-top: 0.5rem; opacity: 0.8;">This customer is likely to churn. Consider retention strategies.</div>
      `;
    } else {
      resultDiv.className = 'result-safe';
      resultDiv.innerHTML = `
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">✓</div>
        <div style="font-size: 1.4rem; font-weight: 700;">Low Churn Risk</div>
        <div style="font-size: 0.9rem; margin-top: 0.5rem; opacity: 0.8;">This customer is likely to stay. Maintain current engagement.</div>
      `;
    }

  } catch (err) {
    resultDiv.style.display = 'block';
    resultDiv.className = '';
    resultDiv.style.background = 'rgba(239, 68, 68, 0.2)';
    resultDiv.style.border = '1px solid rgba(239, 68, 68, 0.4)';
    resultDiv.style.color = '#f87171';
    resultDiv.innerHTML = `
      <div style="font-size: 1.2rem; font-weight: 600;">Connection Error</div>
      <div style="font-size: 0.9rem; margin-top: 0.5rem; opacity: 0.8;">
        Unable to connect to the prediction API. Please ensure the Flask backend is running on port 5000.
      </div>
    `;
    console.error('Error:', err);
  } finally {
    // Hide loading state
    loader.style.display = 'none';
    predictBtn.disabled = false;
    predictBtn.style.opacity = '1';
  }
});

// Initialize history display on page load
updateHistoryDisplay();
