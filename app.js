// 🌍 Leaflet Map
if (document.getElementById('mapid')) {
  var map = L.map('mapid').setView([15.3173, 75.7139], 7); // Karnataka view
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);

  // Example bloom intensity markers for Karnataka
  let dataPoints = [
    { location: "Bangalore", coords: [12.9716, 77.5946], intensity: 60, details: "High bloom season in spring." },
    { location: "Mysore", coords: [12.2958, 76.6394], intensity: 40, details: "Moderate blooms across regions." },
    { location: "Mangalore", coords: [12.9141, 74.8560], intensity: 30, details: "Tropical blooms year-round." },
    { location: "Hubli", coords: [15.3647, 75.1240], intensity: 50, details: "Lavender fields in Provence." },
    { location: "Belgaum", coords: [15.8497, 74.4977], intensity: 20, details: "Wildflowers in outback." }
  ];

  let markers = [];

  function addMarkers(points) {
    markers.forEach(m => map.removeLayer(m));
    markers = [];
    points.forEach(p => {
      const marker = L.circleMarker(p.coords, {
        radius: p.intensity / 5,
        color: "green",
        fillOpacity: 0.5
      }).addTo(map).bindPopup(`<b>${p.location}</b><br>Intensity: ${p.intensity}<br>${p.details}`);
      markers.push(marker);
    });
  }

  addMarkers(dataPoints);

  // Karnataka districts data with approximate center coordinates
  const karnatakaDistricts = [
    { name: "Bagalkot", coords: [16.1850, 75.7000] },
    { name: "Ballari", coords: [15.1394, 76.9214] },
    { name: "Belagavi", coords: [15.8497, 74.4977] },
    { name: "Bengaluru Rural", coords: [13.0827, 77.5871] },
    { name: "Bengaluru Urban", coords: [12.9716, 77.5946] },
    { name: "Bidar", coords: [17.9149, 77.5047] },
    { name: "Chamarajanagar", coords: [11.9261, 76.9437] },
    { name: "Chikballapur", coords: [13.4355, 77.7315] },
    { name: "Chikkamagaluru", coords: [13.3153, 75.7754] },
    { name: "Chitradurga", coords: [14.2266, 76.4004] },
    { name: "Dakshina Kannada", coords: [12.9141, 74.8560] },
    { name: "Davanagere", coords: [14.4644, 75.9218] },
    { name: "Dharwad", coords: [15.4589, 75.0078] },
    { name: "Gadag", coords: [15.4325, 75.6381] },
    { name: "Hassan", coords: [13.0033, 76.1004] },
    { name: "Haveri", coords: [14.7951, 75.4004] },
    { name: "Kalaburagi", coords: [17.3297, 76.8343] },
    { name: "Kodagu", coords: [12.3375, 75.8069] },
    { name: "Kolar", coords: [13.1367, 78.1294] },
    { name: "Koppal", coords: [15.3452, 76.1548] },
    { name: "Mandya", coords: [12.5223, 76.8976] },
    { name: "Mysuru", coords: [12.2958, 76.6394] },
    { name: "Raichur", coords: [16.2076, 77.3463] },
    { name: "Ramanagara", coords: [12.7156, 77.2809] },
    { name: "Shivamogga", coords: [13.9299, 75.5681] },
    { name: "Tumakuru", coords: [13.3392, 77.1137] },
    { name: "Udupi", coords: [13.3409, 74.7421] },
    { name: "Uttara Kannada", coords: [14.6667, 74.0833] },
    { name: "Vijayanagara", coords: [15.1394, 76.9214] }, // Added Vijayanagara district
    { name: "Vijayapura", coords: [16.8302, 75.7100] },
    { name: "Yadgir", coords: [16.7695, 77.1376] }
  ];

  // Add markers for all districts
  karnatakaDistricts.forEach(district => {
    L.marker(district.coords).addTo(map).bindPopup(`<b>${district.name}</b><br>District Center`);
  });

  // Search functionality for districts
  if (document.getElementById('searchBtn')) {
    document.getElementById('searchBtn').addEventListener('click', () => {
      const query = document.getElementById('searchInput').value.toLowerCase().trim();
      const district = karnatakaDistricts.find(d => d.name.toLowerCase() === query);
      if (district) {
        map.setView(district.coords, 10); // Zoom to district level
        showNotification(`Zoomed to ${district.name} district`);
      } else {
        showNotification("District not found. Please enter a valid Karnataka district name.");
      }
    });
  }

  // Add autocomplete suggestions for search input
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    let suggestions = [];
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase();
      suggestions = karnatakaDistricts.filter(d => d.name.toLowerCase().includes(query));
      // For simplicity, we'll just log suggestions; in a full implementation, you'd show a dropdown
      console.log('Suggestions:', suggestions.map(d => d.name));
    });
  }
}

// 📈 Line Chart for Bloom Trends
let trendChart;
if (document.getElementById('trendChart')) {
  const ctx1 = document.getElementById('trendChart').getContext('2d');
  trendChart = new Chart(ctx1, {
    type: 'line',
    data: {
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      datasets: [{
        label: "Bloom Intensity Index",
        data: [10,20,35,50,75,90,100,70,50,30,20,15],
        borderColor: "green",
        backgroundColor: "rgba(76, 175, 80, 0.2)",
        fill: true
      }]
    }
  });
}

// 📊 Bar Chart for Current Alerts
let alertChart;
if (document.getElementById('alertChart')) {
  const ctx2 = document.getElementById('alertChart').getContext('2d');
  alertChart = new Chart(ctx2, {
    type: 'bar',
    data: {
      labels: ["Jasmine", "Sunflower", "Coffee Blossom", "Magnolia Champaca", "Chrysanthemum", "Crossandra Infundibuliformis"],
      datasets: [{
        label: "Alerts",
        data: [30, 40, 25, 20, 15, 18],
        backgroundColor: ["white", "yellow", "brown", "orange", "purple", "red"]
      }]
    }
  });
}

// 📈 NDVI Trend Chart
let ndviChart;
if (document.getElementById('ndviChart')) {
  const ctx3 = document.getElementById('ndviChart').getContext('2d');
  ndviChart = new Chart(ctx3, {
    type: 'line',
    data: {
      labels: [],
      datasets: [{
        label: "NDVI Value",
        data: [],
        borderColor: "blue",
        backgroundColor: "rgba(0, 123, 255, 0.2)",
        fill: true
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

// Simulate real-time updates
function updateCharts() {
  // Update trend chart data slightly
  const trendData = trendChart.data.datasets[0].data;
  trendData.forEach((val, i) => {
    trendData[i] = Math.max(0, val + (Math.random() - 0.5) * 10);
  });
  trendChart.update();

  // Update alert chart
  const alertData = alertChart.data.datasets[0].data;
  alertData.forEach((val, i) => {
    alertData[i] = Math.max(0, val + (Math.random() - 0.5) * 5);
  });
  alertChart.update();

  // Show notification if high alert
  if (alertData.some(v => v > 40)) {
    showNotification("High bloom alert detected!");
  }
}

setInterval(updateCharts, 5000); // Update every 5 seconds

// Notification system
function showNotification(message) {
  const notif = document.createElement('div');
  notif.className = 'notification';
  notif.textContent = message;
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 3000);
}

// NDVI Data Storage
let ndviData = [];

// Update Mini Dashboard with NDVI metrics
function updateMiniDashboard() {
  if (ndviData.length === 0) {
    document.getElementById('avgNdvi').textContent = 'N/A';
    document.getElementById('bloomStatus').textContent = 'N/A';
    document.getElementById('lastPass').textContent = 'N/A';
    return;
  }

  // Calculate average NDVI
  const avg = ndviData.reduce((sum, d) => sum + d.ndvi, 0) / ndviData.length;
  document.getElementById('avgNdvi').textContent = avg.toFixed(2);

  // Determine bloom status based on average NDVI thresholds
  let status = 'Low';
  if (avg > 0.6) {
    status = 'High';
  } else if (avg > 0.3) {
    status = 'Moderate';
  }
  document.getElementById('bloomStatus').textContent = status;

  // Simulate last satellite pass date as the latest date in ndviData
  const lastDate = ndviData[ndviData.length - 1].date;
  document.getElementById('lastPass').textContent = lastDate;
}

// Modify simulateFetchNdvi to update mini dashboard after updating chart
function simulateFetchNdvi(lat, lon) {
  if (isNaN(lat) || isNaN(lon)) {
    showNotification("Please enter valid latitude and longitude.");
    return;
  }

  // Simulate NDVI data for 2023 (monthly)
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const ndviValues = [];
  ndviData = [];
  for (let i = 0; i < 12; i++) {
    // Simulate NDVI values, higher in spring/summer
    const base = 0.3 + 0.4 * Math.sin((i / 12) * 2 * Math.PI);
    const value = Math.max(0, Math.min(1, base + (Math.random() - 0.5) * 0.2));
    ndviValues.push(value);
    ndviData.push({ date: `2023-${String(i+1).padStart(2,'0')}-01`, ndvi: value });
  }

  // Update chart
  ndviChart.data.labels = months;
  ndviChart.data.datasets[0].data = ndviValues;
  ndviChart.update();

  // Update mini dashboard
  updateMiniDashboard();

  showNotification(`NDVI trend fetched for location: (${lat.toFixed(4)}, ${lon.toFixed(4)})`);
}

// Export NDVI to CSV
if (document.getElementById('exportNdviBtn')) {
  document.getElementById('exportNdviBtn').addEventListener('click', () => {
    if (ndviData.length === 0) {
      showNotification("No NDVI data to export. Fetch data first.");
      return;
    }

    const csvContent = "data:text/csv;charset=utf-8," + "Date,NDVI\n" + ndviData.map(row => `${row.date},${row.ndvi}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "NDVI_Trend.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification("NDVI data exported to CSV.");
  });
}

// Map click handler to fetch NDVI data
if (typeof map !== 'undefined') {
  map.on('click', function(e) {
    const lat = e.latlng.lat;
    const lon = e.latlng.lng;

    // Update input fields with clicked coordinates
    if (document.getElementById('latInput')) {
      document.getElementById('latInput').value = lat.toFixed(4);
    }
    if (document.getElementById('lonInput')) {
      document.getElementById('lonInput').value = lon.toFixed(4);
    }

    // Simulate backend call by reusing fetch button logic
    simulateFetchNdvi(lat, lon);
  });
}

// Update fetch button to use the reusable function
if (document.getElementById('fetchNdviBtn')) {
  document.getElementById('fetchNdviBtn').addEventListener('click', () => {
    const lat = parseFloat(document.getElementById('latInput').value);
    const lon = parseFloat(document.getElementById('lonInput').value);
    simulateFetchNdvi(lat, lon);
  });
}
