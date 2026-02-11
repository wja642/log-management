let logs = JSON.parse(localStorage.getItem("logs")) || [];

function getTime() {
  return new Date().toLocaleString();
}

function generateLog(level) {
  const log = `${getTime()} - ${level} - Sample ${level} log generated`;
  logs.push(log);
  localStorage.setItem("logs", JSON.stringify(logs));
  displayLogs();
}

function displayLogs() {
  const output = document.getElementById("logOutput");
  output.textContent = logs.join("\n") || "No logs yet...";
}

function clearLogs() {
  logs = [];
  localStorage.removeItem("logs");
  displayLogs();
}

displayLogs();
