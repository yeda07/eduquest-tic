export function calculateScore(correct, total) {
  const percentage = (correct / total) * 100;

  if (percentage >= 80) return 50;
  if (percentage >= 60) return 30;
  return 10;
}
