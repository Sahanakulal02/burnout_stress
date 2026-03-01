export function calculateBurnout(logs: any[]) {
  const last7Days = logs.slice(-7);

  let totalHours = 0;
  let stressScore = 0;

  last7Days.forEach((log) => {
    if (log.hours) totalHours += log.hours;

    if (log.stress === "low") stressScore += 1;
    if (log.stress === "medium") stressScore += 2;
    if (log.stress === "high") stressScore += 3;
  });

  const avgHours = totalHours / (last7Days.length || 1);
  const score = avgHours * 0.5 + stressScore;

  let risk = "Low";
  if (score > 7) risk = "High";
  else if (score > 4) risk = "Moderate";

  return { score, risk };
}