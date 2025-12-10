export function passwordsMatch(password, confirmPassword) {
  return password === confirmPassword;
}

// ✅ check if password is strong
export function isStrongPassword(password) {
  // At least 1 lowercase, 1 uppercase, 1 number, 1 special char, min length 8
  const strongRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return strongRegex.test(password);
}