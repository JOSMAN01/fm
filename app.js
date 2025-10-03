function getElectionYears(startYear = 2023, interval = 4, count = 50) {
    const years = [];
    for (let i = 0; i < count; i++) {
        years.push(startYear + i * interval);
    }
    return years;
}

// Make election years available globally
window.electionYears = getElectionYears();