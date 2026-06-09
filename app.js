// Smooth Scroll Function

function scrollToSection(sectionId) {

    document.getElementById(sectionId)
    .scrollIntoView({
        behavior: "smooth"
    });
}

// ==========================
// GAS RISK CALCULATOR
// ==========================

function calculateRisk() {

    let smell =
        Number(document.getElementById("smell").value);

    let flame =
        Number(document.getElementById("flame").value);

    let sound =
        Number(document.getElementById("sound").value);

    let ventilation =
        Number(document.getElementById("ventilation").value);

    // Total Risk Score

    let riskScore =
        smell + flame + sound + ventilation;

    // Math Method
    riskScore = Math.round(riskScore);

    let status = "";
    let color = "";

    let actions = [];

    // Risk Conditions

    if (smell > 0) {
        actions.push("Gas smell detected");
    }

    if (flame > 0) {
        actions.push("Abnormal flame color");
    }

    if (sound > 0) {
        actions.push("Hissing sound detected");
    }

    if (ventilation > 0) {
        actions.push("Poor ventilation");
    }

    if (riskScore <= 30) {

        status = "SAFE ✅";
        color = "#22c55e";

    } else if (riskScore <= 70) {

        status = "WARNING ⚠️";
        color = "#f59e0b";

    } else {

        status = "CRITICAL 🚨";
        color = "#ef4444";
    }

    // ==========================
    // STRING METHOD
    // ==========================

    status = status.toUpperCase();

    // Create Action List

    let actionList = "";

    // Loop

    for (let i = 0; i < actions.length; i++) {

        actionList += `<li>${actions[i]}</li>`;
    }

    if (actionList === "") {
        actionList = "<li>No major issue detected</li>";
    }

    // Output Result

    document.getElementById("result").innerHTML = `

        <h3 style="color:${color}">
            ${status}
        </h3>

        <p>
            <strong>Risk Score:</strong>
            ${riskScore}%
        </p>

        <h4>Detected Issues</h4>

        <ul>
            ${actionList}
        </ul>

        <h4>Recommended Safety Actions</h4>

        <ul>
            <li>Open all windows and doors immediately</li>

            <li>Turn off main gas valve or regulator</li>

            <li>Avoid electrical switches</li>

            <li>Do not use matches or lighters</li>

            <li>Leave the area immediately if smell is strong</li>

            <li>Call emergency services if needed</li>
        </ul>
    `;
}

// ==========================
// SAFETY TIPS ARRAY
// ==========================

const safetyTips = [

    "Open all windows and doors immediately.",

    "Turn off the main gas valve or cylinder regulator.",

    "Avoid using electrical switches during gas leak.",

    "Do not light matches, candles or lighters.",

    "Leave the house immediately if smell is strong.",

    "Call emergency services without delay.",

    "Install a gas leak detector in kitchen.",

    "Regularly inspect gas pipelines for damage.",

    "Ensure proper ventilation in kitchen areas.",

    "Schedule maintenance of gas appliances.",

    "If flame turns yellow or orange, check gas system.",

    "Never ignore hissing sound near gas pipes."
];

// ==========================
// RANDOM TIP GENERATOR
// ==========================

function generateTip() {

    // Math Methods

    let randomIndex =
        Math.floor(
            Math.random() * safetyTips.length
        );

    document.getElementById("tipBox")
    .innerHTML =
    `💡 ${safetyTips[randomIndex]}`;
}

// ==========================
// DISPLAY ALL TIPS (LOOP)
// ==========================

function displayAllTips() {

    let allTips = "";

    for (let i = 0; i < safetyTips.length; i++) {

        allTips += `<li>${safetyTips[i]}</li>`;
    }

    document.getElementById("tipBox")
    .innerHTML =
    `<ul>${allTips}</ul>`;
}

// ==========================
// FOOTER YEAR AUTO UPDATE
// ==========================

let year = new Date().getFullYear();

document.querySelector("footer p")
.innerHTML =
`© ${year} GasSafe Portal | All Rights Reserved`;