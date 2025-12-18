document.addEventListener("DOMContentLoaded", () => {
    // PAGE PROTECTION
    const user = localStorage.getItem("ucenpulseUser");
    if (!user) {
        window.location.href = "index.html";
    }

    // LOGOUT
    const logoutBtn = document.getElementById("logoutBtn");
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("ucenpulseUser");
        window.location.href = "index.html";
    });

    // ACTIVITY LOGIC
    const activityForm = document.getElementById("activityForm");
    const activityList = document.getElementById("activityList");

    // Load activities from localStorage
    let activities = JSON.parse(localStorage.getItem("activities")) || [];

    // Render the activity list
    function renderActivities() {
        activityList.innerHTML = "";

        // Display most recent first
        activities.slice().reverse().forEach((activity, index) => {
            const li = document.createElement("li");

            li.innerHTML = `
                <strong>${activity.type}</strong> - ${activity.duration} mins
                ${activity.notes ? `<br><em>${activity.notes}</em>` : ""}
                <button class="deleteBtn" data-index="${activities.length - 1 - index}">Delete</button>
            `;
            activityList.appendChild(li);
        });

        // Add delete listeners
        document.querySelectorAll(".deleteBtn").forEach(btn => {
            btn.addEventListener("click", deleteActivity);
        });
    }

    // Add new activity
    activityForm.addEventListener("submit", e => {
        e.preventDefault();

        const type = document.getElementById("activityType").value.trim();
        const duration = Number(document.getElementById("activityDuration").value);
        const notes = document.getElementById("activityNotes").value.trim();

        if (!type || !duration) return;

        activities.push({ type, duration, notes });
        localStorage.setItem("activities", JSON.stringify(activities));

        activityForm.reset();
        renderActivities();
    });

    // Delete an activity
    function deleteActivity(e) {
        const index = e.target.dataset.index;
        activities.splice(index, 1);
        localStorage.setItem("activities", JSON.stringify(activities));
        renderActivities();
    }

    // Initial render
    renderActivities();
});