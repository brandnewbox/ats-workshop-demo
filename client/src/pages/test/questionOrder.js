// The question that Next goes to after question `n` (numbers start at 1).
// Flagged questions still come back on the review screen; a flag does not skip the next question.
export function nextQuestionNumber(n, total) {
  const next = n + 1;
  return next > total ? null : next;
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
