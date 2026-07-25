export function checkStrength(password) {
  let score = 0;
  const feedback = [];

  if (password.length >= 8) score++;
  else feedback.push("Use at least 8 characters");

  if (password.length >= 12) score++;

  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  else feedback.push("Mix uppercase and lowercase letters");

  if (/\d/.test(password)) score++;
  else feedback.push("Add at least one number");

  if (/[^A-Za-z0-9]/.test(password)) score++;
  else feedback.push("Add a special character (!@#$ etc.)");

  const commonPasswords = ["password", "123456", "qwerty", "letmein", "admin"];
  if (commonPasswords.includes(password.toLowerCase())) {
    score = 0;
    feedback.push("This is a commonly used password");
  }

  const levels = ["Very Weak", "Weak", "Fair", "Good", "Strong", "Very Strong"];
  return { score, level: levels[score], feedback };
}