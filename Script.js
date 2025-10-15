// Load counts from localStorage or set defaults
let safe = parseInt(localStorage.getItem("safe")) || 500;
let suspicious = parseInt(localStorage.getItem("suspicious")) || 75;
let phishing = parseInt(localStorage.getItem("phishing")) || 25;

// Initialize chart
const ctx = document.getElementById("threatChart").getContext("2d");
let threatChart = new Chart(ctx, {
  type: "doughnut",
  data: {
    labels: ["Safe", "Suspicious", "Phishing"],
    datasets: [{
      data: [safe, suspicious, phishing],
      backgroundColor: ["#22c55e", "#facc15", "#ef4444"],
      borderWidth: 1
    }]
  },
  options: {
    plugins: {
      legend: { position: "bottom" }
    }
  }
});

// Update displayed values
function updateDisplay() {
  document.getElementById("safeCount").textContent = safe;
  document.getElementById("suspiciousCount").textContent = suspicious;
  document.getElementById("phishingCount").textContent = phishing;
  document.getElementById("totalCount").textContent = safe + suspicious + phishing;
}

// Save data to localStorage
function saveData() {
  localStorage.setItem("safe", safe);
  localStorage.setItem("suspicious", suspicious);
  localStorage.setItem("phishing", phishing);
}

// Redraw chart dynamically
function updateChart() {
  threatChart.data.datasets[0].data = [safe, suspicious, phishing];
  threatChart.update();
}

// Refresh everything
function refreshDashboard() {
  updateDisplay();
  updateChart();
  saveData();
}

// Button actions
document.getElementById("btnQuarantine").addEventListener("click", () => {
  phishing++;
  if (safe > 0) safe--;
  alert("Email quarantined successfully!");
  refreshDashboard();
});

document.getElementById("btnDelete").addEventListener("click", () => {
  const email = document.getElementById("emailDetails");
  if (email) email.remove();
  if (safe + suspicious + phishing > 0) safe--;
  alert("Email deleted!");
  refreshDashboard();
});

document.getElementById("btnSafe").addEventListener("click", () => {
  safe++;
  if (phishing > 0) phishing--;
  alert("Email marked as safe!");
  refreshDashboard();
});

// Load initial state
refreshDashboard();
