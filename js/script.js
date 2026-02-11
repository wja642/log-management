const logBox = document.getElementById("logOutput");

function addLog(level) {
  const time = new Date().toLocaleString();

  const messages = {
    INFO: "Build completed successfully",
    WARNING: "High memory usage detected",
    ERROR: "Pipeline failed due to test error"
  };

  const log = `[${time}] ${level}: ${messages[level]}`;

  // Show on UI
  logBox.value += log + "\n";

  // Save to browser storage (acts like logs)
  saveLog(log);
}

function saveLog(log) {
  let logs = JSON.parse(localStorage.getItem("ciLogs")) || [];
  logs.push(log);
  localStorage.setItem("ciLogs", JSON.stringify(logs));
}

function loadLogs() {
  const logs = JSON.parse(localStorage.getItem("ciLogs")) || [];
  logs.forEach(l => logBox.value += l + "\n");
}

function clearLogs() {
  localStorage.removeItem("ciLogs");
  logBox.value = "";
}

// Load logs when page opens
window.onload = loadLogs;
