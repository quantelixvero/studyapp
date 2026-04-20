// Handle localStorage operations

function saveSession(subject, durationMs) {
  let sessions = JSON.parse(localStorage.getItem("sessions")) || [];
  
  sessions.push({
    id: Date.now(),
    subject: subject,
    duration: durationMs, // Storing in milliseconds for precision
    date: new Date().toLocaleDateString(),
    timestamp: new Date().toISOString()
  });

  localStorage.setItem("sessions", JSON.stringify(sessions));
}

function getTodayTotal() {
  let sessions = JSON.parse(localStorage.getItem("sessions")) || [];
  let today = new Date().toLocaleDateString();

  return sessions
    .filter(s => s.date === today)
    .reduce((sum, s) => sum + s.duration, 0);
}

function calculateStreak() {
  let sessions = JSON.parse(localStorage.getItem("sessions")) || [];
  if (sessions.length === 0) return 0;

  // Get unique dates sorted descending
  let dates = [...new Set(sessions.map(s => s.date))];
  
  // Sort dates by converting to actual Date objects for reliable comparison
  dates.sort((a, b) => {
    // Parse MM/DD/YYYY format reliably
    return new Date(b).getTime() - new Date(a).getTime();
  });

  let streak = 0;
  let today = new Date();
  today.setHours(0,0,0,0);
  
  let yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  let currentDateStr = today.toLocaleDateString();
  let yesterdayStr = yesterday.toLocaleDateString();

  // Check if there's any session today or yesterday, if not streak is 0
  if (!dates.includes(currentDateStr) && !dates.includes(yesterdayStr)) {
    return 0;
  }

  let checkDate = new Date(today);
  // If no session today, start checking from yesterday
  if (!dates.includes(currentDateStr)) {
    checkDate = new Date(yesterday);
  }

  while (true) {
    let checkDateStr = checkDate.toLocaleDateString();
    if (dates.includes(checkDateStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

function getRecentSessions(limit = 5) {
  let sessions = JSON.parse(localStorage.getItem("sessions")) || [];
  // Sort by newest first
  sessions.sort((a, b) => b.id - a.id);
  return sessions.slice(0, limit);
}

function getWeeklyData() {
  let sessions = JSON.parse(localStorage.getItem("sessions")) || [];
  
  // Create an array for the last 7 days
  let days = [];
  let data = [];
  
  for (let i = 6; i >= 0; i--) {
    let d = new Date();
    d.setDate(d.getDate() - i);
    let dateStr = d.toLocaleDateString();
    
    // Get short day name (Mon, Tue, etc)
    let dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    days.push(dayName);
    
    // Sum duration for this date (convert to hours)
    let totalMs = sessions
      .filter(s => s.date === dateStr)
      .reduce((sum, s) => sum + s.duration, 0);
      
    data.push((totalMs / (1000 * 60 * 60)).toFixed(2));
  }
  
  return { labels: days, data: data };
}
