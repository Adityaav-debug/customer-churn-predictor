const API_BASE = '/api';

let currentPage = 1;
let charts = {};

// Particle Animation System
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Initialize particles on load
createParticles();

// Chart.js default configuration
Chart.defaults.color = '#94a3b8';
Chart.defaults.borderColor = 'rgba(148, 163, 184, 0.1)';
Chart.defaults.font.family = 'Inter';

// Initialize dashboard
async function loadAllData() {
    await Promise.all([
        loadDashboardStats(),
        loadTenureChart(),
        loadRevenueChart(),
        loadCustomerList(currentPage)
    ]);
}

// Load dashboard statistics
async function loadDashboardStats() {
    try {
        const response = await fetch(`${API_BASE}/dashboard-stats`);
        const data = await response.json();

        // Update KPI cards
        document.getElementById('total-customers').textContent = data.total_customers.toLocaleString();
        document.getElementById('churned-customers').textContent = data.churned_customers.toLocaleString();
        document.getElementById('active-customers').textContent = data.active_customers.toLocaleString();
        document.getElementById('total-revenue').textContent = `$${(data.total_revenue / 1000000).toFixed(2)}M`;
        document.getElementById('churn-rate').textContent = `${data.churn_rate}% churn rate`;
        document.getElementById('avg-monthly').textContent = `Avg: $${data.avg_monthly_charges.toFixed(2)}/mo`;

        // Create churn gauge chart
        createChurnGauge(data.churn_rate);

        // Create internet service chart
        createInternetServiceChart(data.internet_service_distribution);

    } catch (error) {
        console.error('Error loading dashboard stats:', error);
    }
}

// Create churn rate gauge
function createChurnGauge(churnRate) {
    const ctx = document.getElementById('churnGaugeChart');

    if (charts.churnGauge) {
        charts.churnGauge.destroy();
    }

    charts.churnGauge = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Churned', 'Active'],
            datasets: [{
                data: [churnRate, 100 - churnRate],
                backgroundColor: [
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(16, 185, 129, 0.8)'
                ],
                borderColor: [
                    '#ef4444',
                    '#10b981'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return context.label + ': ' + context.parsed.toFixed(2) + '%';
                        }
                    }
                }
            }
        },
        plugins: [{
            id: 'centerText',
            beforeDraw: function (chart) {
                const width = chart.width;
                const height = chart.height;
                const ctx = chart.ctx;
                ctx.restore();

                const fontSize = (height / 114).toFixed(2);
                ctx.font = fontSize + "em Inter";
                ctx.textBaseline = "middle";
                ctx.fillStyle = "#f1f5f9";

                const text = churnRate.toFixed(1) + "%";
                const textX = Math.round((width - ctx.measureText(text).width) / 2);
                const textY = height / 2;

                ctx.fillText(text, textX, textY);
                ctx.save();
            }
        }]
    });
}

// Load tenure analysis chart
async function loadTenureChart() {
    try {
        const response = await fetch(`${API_BASE}/churn-by-tenure`);
        const data = await response.json();

        const ctx = document.getElementById('tenureChart');

        if (charts.tenure) {
            charts.tenure.destroy();
        }

        charts.tenure = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: 'Churned',
                        data: data.churn_counts,
                        backgroundColor: 'rgba(239, 68, 68, 0.7)',
                        borderColor: '#ef4444',
                        borderWidth: 1,
                        borderRadius: 8
                    },
                    {
                        label: 'Active',
                        data: data.total_counts.map((total, i) => total - data.churn_counts[i]),
                        backgroundColor: 'rgba(16, 185, 129, 0.7)',
                        borderColor: '#10b981',
                        borderWidth: 1,
                        borderRadius: 8
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        stacked: true,
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        stacked: true,
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            padding: 15,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(17, 24, 39, 0.95)',
                        padding: 12,
                        titleFont: {
                            size: 14
                        },
                        bodyFont: {
                            size: 13
                        }
                    }
                }
            }
        });

    } catch (error) {
        console.error('Error loading tenure chart:', error);
    }
}

// Load revenue analysis chart
async function loadRevenueChart() {
    try {
        const response = await fetch(`${API_BASE}/revenue-analysis`);
        const data = await response.json();

        const ctx = document.getElementById('revenueChart');

        if (charts.revenue) {
            charts.revenue.destroy();
        }

        charts.revenue = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.revenue_by_contract.labels,
                datasets: [
                    {
                        label: 'Total Revenue',
                        data: data.revenue_by_contract.total_revenue,
                        backgroundColor: [
                            'rgba(245, 158, 11, 0.7)',
                            'rgba(251, 146, 60, 0.7)',
                            'rgba(249, 115, 22, 0.7)'
                        ],
                        borderColor: [
                            '#f59e0b',
                            '#fb923c',
                            '#f97316'
                        ],
                        borderWidth: 2,
                        borderRadius: 8,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Customer Count',
                        data: data.revenue_by_contract.customer_count,
                        type: 'line',
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        borderWidth: 3,
                        pointRadius: 5,
                        pointBackgroundColor: '#10b981',
                        yAxisID: 'y1',
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        },
                        ticks: {
                            callback: function (value) {
                                return '$' + (value / 1000).toFixed(0) + 'K';
                            }
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        grid: {
                            drawOnChartArea: false
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            padding: 15,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(17, 24, 39, 0.95)',
                        padding: 12
                    }
                }
            }
        });

    } catch (error) {
        console.error('Error loading revenue chart:', error);
    }
}

// Create internet service distribution chart
function createInternetServiceChart(distribution) {
    const ctx = document.getElementById('internetChart');

    if (charts.internet) {
        charts.internet.destroy();
    }

    const labels = Object.keys(distribution);
    const values = Object.values(distribution);

    charts.internet = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: [
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(251, 146, 60, 0.8)',
                    'rgba(148, 163, 184, 0.8)'
                ],
                borderColor: [
                    '#f59e0b',
                    '#fb923c',
                    '#94a3b8'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 11
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    padding: 12
                }
            }
        }
    });
}

// Load customer list
async function loadCustomerList(page = 1) {
    try {
        const response = await fetch(`${API_BASE}/customer-list?page=${page}&per_page=100`);
        const data = await response.json();

        const tbody = document.getElementById('customer-table-body');
        tbody.innerHTML = '';

        data.customers.forEach(customer => {
            const row = document.createElement('tr');

            // Determine risk level
            let riskClass = 'risk-low';
            if (customer.churn_probability > 70) riskClass = 'risk-high';
            else if (customer.churn_probability > 40) riskClass = 'risk-medium';

            row.innerHTML = `
        <td><code style="color: #f59e0b;">${customer.customer_id}</code></td>
        <td>${customer.gender}</td>
        <td>${customer.tenure}m</td>
        <td>$${customer.monthly_charges}</td>
        <td>$${customer.total_charges}</td>
        <td>${customer.contract}</td>
        <td>${customer.internet_service}</td>
        <td>${customer.actual_churn === 'Yes' ? '<span style="color: #ef4444;">Yes</span>' : '<span style="color: #10b981;">No</span>'}</td>
        <td>${customer.predicted_churn === 1 ? '<span style="color: #ef4444;">Churn</span>' : '<span style="color: #10b981;">Safe</span>'}</td>
        <td><span class="risk-badge ${riskClass}">${customer.churn_probability}%</span></td>
      `;

            tbody.appendChild(row);
        });

        // Update page selector
        updatePageSelector(data.total_pages);

    } catch (error) {
        console.error('Error loading customer list:', error);
        const tbody = document.getElementById('customer-table-body');
        tbody.innerHTML = `
      <tr>
        <td colspan="10" style="text-align: center; padding: 2rem; color: #ef4444;">
          Error loading customer data. Please ensure the backend is running.
        </td>
      </tr>
    `;
    }
}

// Update page selector
function updatePageSelector(totalPages) {
    const select = document.getElementById('page-select');
    select.innerHTML = '';

    for (let i = 1; i <= Math.min(totalPages, 10); i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = `Page ${i}`;
        if (i === currentPage) option.selected = true;
        select.appendChild(option);
    }
}

// Change page
function changePage() {
    const select = document.getElementById('page-select');
    currentPage = parseInt(select.value);
    loadCustomerList(currentPage);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
    loadAllData();

    // Auto-refresh every 5 minutes
    setInterval(loadAllData, 300000);
});
