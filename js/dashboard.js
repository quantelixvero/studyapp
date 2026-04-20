// Dashboard UI Updates
document.addEventListener('DOMContentLoaded', () => {
    updateDashboardStats();
});

function formatMsToHM(ms) {
    if(ms === 0) return '0h 0m';
    let totalMinutes = Math.floor(ms / 60000);
    let hours = Math.floor(totalMinutes / 60);
    let minutes = totalMinutes % 60;
    return `${hours}h ${minutes}m`;
}

function updateDashboardStats() {
    // Update Today's Total
    const todayTotal = getTodayTotal();
    document.getElementById('today-total').innerText = formatMsToHM(todayTotal);
    
    // Update Streak
    const streak = calculateStreak();
    document.getElementById('streak-display').innerText = streak + ' 🔥';
    
    // Update Recent Sessions List
    updateRecentSessionsList();
    
    // Update Chart (defined in chart.js)
    if (typeof renderChart === 'function') {
        renderChart();
    }
}

function updateRecentSessionsList() {
    const list = document.getElementById('recent-sessions-list');
    if (!list) return;
    
    const sessions = getRecentSessions(5);
    list.innerHTML = '';
    
    if (sessions.length === 0) {
        list.innerHTML = '<p style="color: var(--text-muted);">No recent sessions. Start studying!</p>';
        return;
    }
    
    sessions.forEach(session => {
        const item = document.createElement('div');
        item.style.display = 'flex';
        item.style.justifyContent = 'space-between';
        item.style.padding = '12px';
        item.style.background = 'rgba(0,0,0,0.2)';
        item.style.borderRadius = '8px';
        item.style.border = '1px solid var(--glass-border)';
        
        // Format time nicely
        const timeStr = formatMsToHM(session.duration) || '< 1m';
        
        item.innerHTML = `
            <strong style="color: var(--primary);">${session.subject}</strong>
            <span>${timeStr}</span>
        `;
        list.appendChild(item);
    });
}
