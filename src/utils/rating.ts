export function getLevelByRating(rating = 1000) {
  if (rating >= 6000) return "A+";
  if (rating >= 5000) return "A";
  if (rating >= 4500) return "B+";
  if (rating >= 4000) return "B";
  if (rating >= 3500) return "C+";
  if (rating >= 3000) return "C";
  if (rating >= 2000) return "D+";
  return "D";
}

export function publicLogin(login?: string, city?: string) {
  if (!login) return city || "";
  const digits = login.replace(/\D/g, "");
  if (digits.length >= 10) return city || "";
  return city ? `@${login} · ${city}` : `@${login}`;
}
