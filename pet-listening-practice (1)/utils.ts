export const normalizeText = (text: string): string => {
  if (!text) return '';
  return text.trim().toLowerCase();
};

export const checkGapFillAnswer = (userAnswer: string, correctAnswers: string[]): boolean => {
  const normalizedUser = normalizeText(userAnswer);
  
  return correctAnswers.some(ans => {
    const normalizedCorrect = normalizeText(ans);
    return normalizedUser === normalizedCorrect;
  });
};
