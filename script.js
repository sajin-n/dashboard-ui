// Charts
new Chart(document.getElementById("revenueChart"), {
  type: "line",
  data: {
    labels: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
    datasets: [{
      data: [42000, 48000, 51000, 47000, 53000, 58000],
      borderColor: "#EC4899",
      tension: 0.4
    }]
  },
 options: {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  layout: {
    padding: {
      top: 8,
      right: 8,
      bottom: 0,
      left: 0
    }
  }
}
});

new Chart(document.getElementById("salesChart"), {
  type: "bar",
  data: {
    labels: ["Dribbble", "Instagram", "Google"],
    datasets: [{
      data: [45, 30, 25],
      backgroundColor: ["#EC4899", "#F472B6", "#F9A8D4"]
    }]
  },
 options: {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  layout: {
    padding: {
      top: 8,
      right: 8,
      bottom: 0,
      left: 0
    }
  }
}
});

// Sidebar Toggle
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const overlay = document.getElementById("overlay");

menuBtn.addEventListener("click", () => {
  sidebar.classList.add("open");
  overlay.classList.remove("hidden");
});

overlay.addEventListener("click", () => {
  sidebar.classList.remove("open");
  overlay.classList.add("hidden");
});

// Dark Mode Toggle
const toggleBtn = document.getElementById("themeToggle");
const body = document.body;

// Load saved preference
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
