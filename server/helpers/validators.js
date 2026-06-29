const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const validateRegisterInput = ({ name, email, password }) => {
  if (!name || !email || !password) return "All fields are required"
  if (name.trim().length < 2) return "Name must be at least 2 characters long"
  if (!emailRegex.test(email)) return "Please enter a valid email address"
  if (password.length < 6) return "Password must be at least 6 characters long"
  return null
}

export const validateLoginInput = ({ email, password }) => {
  if (!email || !password) return "All fields are required"
  if (!emailRegex.test(email)) return "Please enter a valid email address"
  return null
}
