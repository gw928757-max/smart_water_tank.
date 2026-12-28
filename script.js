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
