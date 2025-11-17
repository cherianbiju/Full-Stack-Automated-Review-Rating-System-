export function validateReview(text: string) {
  const cleaned = text.trim();

  // Must contain alphabet letters
  if (!/[a-zA-Z]/.test(cleaned)) return false;

  // Reject if symbols > letters
  const letters = cleaned.match(/[a-zA-Z]/g)?.length || 0;
  const symbols = cleaned.match(/[^a-zA-Z0-9 ]/g)?.length || 0;

  if (symbols > letters) return false;


  return true;
}
