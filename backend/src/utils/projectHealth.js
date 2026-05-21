/**
 * Calculate Project Health Score and generate alerts based on rule-based logic.
 */
exports.calculateHealthAndAlerts = (project, tasks, materials, logs) => {
  const alerts = [];
  let score = 100;

  // 1. Budget Alert: If material + labor cost > 80% budget
  const totalSpent = (project.laborTotal || 0) + (project.materialTotal || 0);
  if (project.budget > 0) {
    const budgetUsage = (totalSpent / project.budget) * 100;
    if (budgetUsage > 80) {
      alerts.push('CRITICAL: Budget usage has exceeded 80%');
      score -= 20;
    } else if (budgetUsage > 50) {
      alerts.push('WARNING: Budget usage has exceeded 50%');
      score -= 10;
    }
  }

  // 2. Update Alert: If no log for 2 days
  if (logs && logs.length > 0) {
    const lastLogDate = new Date(logs[0].date);
    const today = new Date();
    const diffTime = Math.abs(today - lastLogDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays > 2) {
      alerts.push(`WARNING: No daily update posted for ${diffDays} days`);
      score -= 15;
    }
  }

  // 3. Worker Alert: If workers < threshold (e.g., 5) in last update
  if (logs && logs.length > 0) {
    const workersCount = logs[0].workers.reduce((acc, w) => acc + w.count, 0);
    if (workersCount < 5) {
      alerts.push('ALERT: Workforce dropped below threshold (5 workers) in last update');
      score -= 5;
    }
  }

  // Ensure score is within [0, 100]
  score = Math.max(0, Math.min(score, 100));

  return { healthScore: score, alerts };
};
