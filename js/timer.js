let startTime, interval;
let elapsed = 0;
let isRunning = false;

function formatTime(ms) {
  let totalSeconds = Math.floor(ms / 1000);
  let hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  let seconds = totalSeconds % 60;

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  startTime = Date.now() - elapsed;
  
  interval = setInterval(() => {
    elapsed = Date.now() - startTime;
    document.getElementById("time-display").innerText = formatTime(elapsed);
  }, 1000);
  
  document.getElementById('start-btn').innerText = 'Resume';
}

function pauseTimer() {
  if (!isRunning) return;
  isRunning = false;
  clearInterval(interval);
}

function stopSession() {
  if (elapsed === 0) return; // Don't save empty sessions
  
  pauseTimer();
  
  const subject = document.getElementById('subject-select').value;
  // Save session using storage.js function
  saveSession(subject, elapsed);
  
  // Reset
  elapsed = 0;
  document.getElementById("time-display").innerText = "00:00:00";
  document.getElementById('start-btn').innerText = 'Start';
  
  // Refresh dashboard stats (defined in dashboard.js)
  updateDashboardStats();
}
