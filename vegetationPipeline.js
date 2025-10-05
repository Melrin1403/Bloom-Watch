// Vegetation Monitoring Pipeline using NASA-like data (mocked for client-side)

// Initialize map
const vegetationMap = L.map('vegetationMap').setView([15.3173, 75.7139], 7); // Karnataka center
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap'
}).addTo(vegetationMap);

// NDVI layer (mocked)
let ndviLayer;

// Chart
let ndviChart = new Chart(document.getElementById('ndviChart'), {
  type: 'line',
  data: {
    labels: [],
    datasets: [{
      label: 'NDVI',
      data: [],
      borderColor: 'green',
      fill: false
    }]
  },
  options: {
    responsive: true,
    scales: {
      x: {
        title: {
          display: true,
          text: 'Time'
        }
      },
      y: {
        title: {
          display: true,
          text: 'NDVI Value'
        },
        min: 0,
        max: 1
      }
    }
  }
});

// Mock NASA data fetch (simulates real-time)
function fetchVegetationData() {
  // Mock NDVI data for Karnataka
  const karnatakaBounds = [[11.5, 74.0], [18.5, 78.5]]; // Approximate Karnataka bounds
  const ndviValue = 0.3 + Math.random() * 0.4; // Random NDVI between 0.3 and 0.7

  // Update map with NDVI overlay (simplified as a colored rectangle)
  if (ndviLayer) {
    vegetationMap.removeLayer(ndviLayer);
  }
  ndviLayer = L.rectangle(karnatakaBounds, {
    color: ndviValue > 0.5 ? 'green' : 'yellow',
    fillColor: ndviValue > 0.5 ? 'green' : 'yellow',
    fillOpacity: 0.5
  }).addTo(vegetationMap).bindPopup(`NDVI: ${ndviValue.toFixed(2)}`);

  // Update chart
  const now = new Date().toLocaleTimeString();
  ndviChart.data.labels.push(now);
  ndviChart.data.datasets[0].data.push(ndviValue);
  if (ndviChart.data.labels.length > 20) {
    ndviChart.data.labels.shift();
    ndviChart.data.datasets[0].data.shift();
  }
  ndviChart.update();

  // Detect phenological events
  detectPhenologicalEvents(ndviValue);
}

// Detect blooming or other events
function detectPhenologicalEvents(ndvi) {
  const alertsContainer = document.getElementById('alertsContainer');
  let alertMessage = '';

  if (ndvi > 0.6) {
    alertMessage = 'High vegetation activity detected - Possible blooming season!';
  } else if (ndvi < 0.4) {
    alertMessage = 'Low vegetation activity - Monitor for drought or crop stress.';
  } else {
    alertMessage = 'Moderate vegetation levels - Normal phenological phase.';
  }

  alertsContainer.innerHTML = `<p>${alertMessage}</p>`;
}

// Real-time updates every 5 seconds
setInterval(fetchVegetationData, 5000);

// Initial load
fetchVegetationData();
