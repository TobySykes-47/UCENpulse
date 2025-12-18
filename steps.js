// PAGE PROTECTION
const user = localStorage.getItem("ucenpulseUser");
if (!user) {
    window.location.href = "index.html";
}

// GLOBAL VARIABLES
let stepsToday = 0;

const stepsValue = document.getElementById("stepsValue");

// DOM READY
window.addEventListener("DOMContentLoaded", start);

async function start() {
    const data = await getData();

    // Submit event on the FORM
    document
        .getElementById("stepForm")
        .addEventListener("submit", checkStepCount);

    displayTargets(data);

    // Load saved steps
    stepsToday = Number(localStorage.getItem("stepsToday")) || 0;

    // Display step count
    if (stepsValue) {
        stepsValue.textContent = stepsToday;
    }

    updateProgress();
}

// STEP LOGIC
function checkStepCount(e) {
    e.preventDefault();

    const targetStepCount = Number(
        document.getElementById("stepTarget").innerText
    );

    const steps = Number(e.target.stepCount.value);
    if (!steps) return;

    stepsToday += steps;
    localStorage.setItem("stepsToday", stepsToday);

    // Update step count display
    if (stepsValue) {
        stepsValue.textContent = stepsToday;
    }

    const percentage = Math.min((stepsToday / targetStepCount) * 100, 100);
    const percentText = percentage + "%";

    const targets = document.getElementById("targets");
    targets.innerText = `Congratulations! You have reached ${percentText} of your target of ${targetStepCount}.
You only need ${Math.max(targetStepCount - stepsToday, 0)} steps!`;

    createBar(percentText);
    e.target.reset();
}

// PROGRESS BAR
function createBar(percentage) {
    const bar = document.getElementById("targetBar").children[0];
    bar.style.width = percentage;
}

function updateProgress() {
    const targetStepCount = Number(
        document.getElementById("stepTarget").innerText
    );

    const percentage = Math.min((stepsToday / targetStepCount) * 100, 100);
    createBar(percentage + "%");
}

// TARGET DATA
function displayTargets(targetData) {
    const stepTarget = targetData.stepCount;
    document.getElementById("stepTarget").innerText = stepTarget;
}

async function getData() {
    const res = await fetch("targets.json");
    const data = await res.json();
    return data;
}

// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("ucenpulseUser");
        window.location.href = "index.html";
    });
}