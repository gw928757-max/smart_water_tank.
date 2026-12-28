const TANK_HEIGHT = 100;

function updateTank(distance) {

    const waterHeight = TANK_HEIGHT - distance;

    let percentage = (waterHeight / TANK_HEIGHT) * 100;

    percentage = Math.max(0, Math.min(100, percentage));

    document.getElementById("water").style.height =
        percentage + "%";

    document.getElementById("percentage").textContent =
        Math.round(percentage) + "%";

    document.getElementById("level").textContent =
        Math.round(percentage) + " %";

    document.getElementById("distance").textContent =
        distance + " cm";

    document.getElementById("height").textContent =
        waterHeight + " cm";
  const status = document.getElementById("status");

    if (percentage <= 20) {
        status.textContent = "Tank Status: LOW WATER";
        status.style.color = "#E53935";
    }

    else if (percentage >= 90) {
        status.textContent = "Tank Status: FULL";
        status.style.color = "#159BC0";
    }

    else {
        status.textContent = "Tank Status: NORMAL";
        status.style.color = "#159BC0";
    }

    document.getElementById("connection").textContent =
        "Connected to ESP32";

    document.getElementById("lastUpdate").textContent =
        new Date().toLocaleTimeString();

}
// Demo data for testing

function startDemo() {

    let distance = 50;

    updateTank(distance);

    setInterval(() => {

        distance = Math.floor(Math.random() * 90) + 5;

        updateTank(distance);

    }, 3000);

}

// Start the dashboard

startDemo();
let waterLevel = 0;
let targetLevel = 80;
let pumpIsOn = false;
let notificationSent = false;

// Update Water Tank Dashboard
function updateDashboard(level, distance) {

    waterLevel = level;

    document.getElementById("waterLevel").textContent =
        level + "%";

    document.getElementById("distance").textContent =
        distance + " cm";

    document.getElementById("waterHeight").textContent =
        (100 - distance) + " cm";

    // Update Tank Status
    let status = "NORMAL";

    if (level >= 100) {
        status = "FULL";
    } else if (level >= 80) {
        status = "HIGH";
    } else if (level <= 20) {
        status = "LOW";
    }

    document.getElementById("tankStatus").textContent =
        status;

    // Check Alert Level
    checkWaterAlert(level);
}
function saveTargetLevel() {

    let input = document.getElementById("targetLevel");

    let value = Number(input.value);

    if (value < 1 || value > 100 || !Number.isFinite(value)) {
        alert("Please enter a level between 1 and 100.");
        return;
    }

    targetLevel = value;

    document.getElementById("targetDisplay").textContent =
        targetLevel + "%";

    document.getElementById("alertMessage").textContent =
        "Alert level saved: " + targetLevel + "%";

    notificationSent = false;
}


// Water Level Alert
function checkWaterAlert(level) {

    if (level >= targetLevel && !notificationSent) {

        document.getElementById("alertMessage").textContent =
            "WARNING! Water level reached " + level + "%";

        sendPhoneNotification(
            "Smart Water Tank",
            "Water level reached " + level + "%!"
        );

        notificationSent = true;
    }

    if (level < targetLevel) {
        notificationSent = false;
    }
}
function enableNotifications() {

    if (!("Notification" in window)) {

        document.getElementById("notificationStatus").textContent =
            "Your browser does not support notifications.";

        return;
    }

    Notification.requestPermission().then(function(permission) {

        if (permission === "granted") {

            document.getElementById("notificationStatus").textContent =
                "Notifications enabled successfully!";

            sendPhoneNotification(
                "Smart Water Tank",
                "Notifications are now enabled."
            );

        } else {

            document.getElementById("notificationStatus").textContent =
                "Notification permission was denied.";

        }

    });
}


// Send Phone Notification
function sendPhoneNotification(title, message) {

    if ("Notification" in window &&
        Notification.permission === "granted") {

        new Notification(title, {
            body: message,
            function startPump() {

    pumpIsOn = true;

    document.getElementById("pumpStatus").textContent =
        "PUMP ON";

    document.getElementById("pumpStatus").style.color =
        "#16a34a";

    document.getElementById("alertMessage").textContent =
        "Water pump started successfully.";

    sendPhoneNotification(
        "Smart Water Tank",
        "Water pump has been started."
    );
}


function stopPump() {

    pumpIsOn = false;

    document.getElementById("pumpStatus").textContent =
        "PUMP OFF";

    document.getElementById("pumpStatus").style.color =
        "#dc2626";

    document.getElementById("alertMessage").textContent =
        "Water pump stopped.";

    sendPhoneNotification(
        "Smart Water Tank",
        "Water pump has been stopped."
    );
}
        function simulateSensor() {

    // Temporary Sensor Simulation
    let simulatedLevel = Math.floor(Math.random() * 101);

    let simulatedDistance = 100 - simulatedLevel;

    updateDashboard(
        simulatedLevel,
        simulatedDistance
    );
}


// Automatic Tank Protection
function checkPumpProtection() {

    if (waterLevel >= 100 && pumpIsOn) {

        stopPump();

        document.getElementById("alertMessage").textContent =
            "Tank is FULL! Pump stopped automatically.";

        sendPhoneNotification(
            "Tank Overflow Protection",
            "Tank is full. Pump stopped."
        );
    }
}


// Start Demo Monitoring
setInterval(function() {

    simulateSensor();

    checkPumpProtection();

}, 5000);
/* New Desired Water Level Control */

let desiredLevelNew = 70;
let targetAlertSentNew = false;

function setDesiredWaterLevelNew() {

    let input = document.getElementById("desiredWaterLevel");

    let value = Number(input.value);

    if (!Number.isFinite(value) || value < 1 || value > 100) {

        alert("Please enter a level between 1 and 100.");

        return;
    }

    desiredLevelNew = value;

    targetAlertSentNew = false;

    document.getElementById("newTargetDisplay").textContent =
        desiredLevelNew + "%";

    document.getElementById("newTargetMessage").textContent =
        "Target saved. Waiting for water to reach " +
        desiredLevelNew + "%.";

    checkDesiredWaterLevelNew();
}
     function checkDesiredWaterLevelNew() {

    if (waterLevel >= desiredLevelNew && !targetAlertSentNew) {

        targetAlertSentNew = true;

        document.getElementById("newTargetMessage").textContent =
            "TARGET REACHED! Water level is " +
            waterLevel + "%. Please stop the pump.";

        sendPhoneNotification(
            "Smart Water Tank",
            "Your desired water level has been reached! " +
            "Water is at " + waterLevel +
            "%. Please stop the pump."
        );

    }

    if (waterLevel < desiredLevelNew) {

        targetAlertSentNew = false;

    }
}


// Check level regularly
setInterval(function() {

    checkDesiredWaterLevelNew();

}, 2000);
        
// ===== SMART WATER TANK ALERTS =====

let previousWaterLevel = null;

function checkTankAlerts(level) {
    level = Number(level);

    if (!Number.isFinite(level)) return;


    // Tank Empty Alert
    if (level <= 0 && previousWaterLevel !== 0) {
        sendPhoneNotification(
            "Tank Empty!",
            "Your water tank is empty. Please refill it."
        );
    }

    // Low Water Alert
    else if (level > 0 && level <= 20 &&
             (previousWaterLevel === null || previousWaterLevel > 20)) {
        sendPhoneNotification(
            "Low Water Level!",
            "Water level is below 20%."
        );
    }
    // Water Increased Alert
    if (previousWaterLevel !== null &&
        level > previousWaterLevel + 5) {
        sendPhoneNotification(
            "Water Level Increased!",
            "Water level has increased to " + level + "%."
        );
    }

    // Tank Full Alert
    if (level >= 100 &&
        previousWaterLevel !== null &&
        previousWaterLevel < 100) {
        sendPhoneNotification(
            "Tank Full!",
            "Your water tank is now full."
        );
    }
    // Save Previous Water Level
    previousWaterLevel = level;
}
