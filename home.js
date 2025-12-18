document.addEventListener("DOMContentLoaded", () => {
    // Page protection
    const user = localStorage.getItem("ucenpulseUser");
    if (!user) {
        window.location.href = "index.html";
    }

    // Welcome message
    document.getElementById("welcomeMessage").textContent = `Welcome, ${user}`;

    // Logout
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("ucenpulseUser");
        window.location.href = "index.html";
    });

    // Fake weekly data
    const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const stepsData = [5000, 7000, 6500, 8000, 9000, 4000, 7500];
    const caloriesData = [200, 280, 260, 320, 360, 180, 300];

    // Chart
    const ctx = document.getElementById("weeklyChart").getContext("2d");
    new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [
                {
                    label: "Steps",
                    data: stepsData,
                    backgroundColor: "rgba(54, 162, 235, 0.7)",
                    yAxisID: "ySteps"
                },
                {
                    label: "Calories",
                    data: caloriesData,
                    backgroundColor: "rgba(255, 99, 132, 0.7)",
                    yAxisID: "yCalories"
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: "Weekly Steps & Calories"
                }
            },
            scales: {
                ySteps: {
                    type: "linear",
                    position: "left",
                    title: { display: true, text: "Steps" },
                    beginAtZero: true
                },
                yCalories: {
                    type: "linear",
                    position: "right",
                    title: { display: true, text: "Calories" },
                    beginAtZero: true,
                    grid: { drawOnChartArea: false }
                }
            }
        }
    });
});