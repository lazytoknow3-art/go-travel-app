export const calculateSafetyScore = (
  timeOfDay: number,
  isMoving: boolean,
  hasRecentIncidents: boolean
): number => {
  let score = 100;

  if (timeOfDay >= 22 || timeOfDay <= 5) {
    score -= 20;
  }

  if (!isMoving) {
    score -= 10;
  }

  if (hasRecentIncidents) {
    score -= 30;
  }

  const randomVariation = Math.floor(Math.random() * 10) - 5;
  score += randomVariation;

  return Math.max(0, Math.min(100, score));
};

export const getSafetyStatus = (score: number): 'safe' | 'warning' | 'danger' => {
  if (score >= 70) return 'safe';
  if (score >= 40) return 'warning';
  return 'danger';
};

export const getSafetyColor = (status: string): string => {
  switch (status) {
    case 'safe':
      return '#22c55e';
    case 'warning':
      return '#eab308';
    case 'danger':
      return '#ef4444';
    default:
      return '#6b7280';
  }
};
