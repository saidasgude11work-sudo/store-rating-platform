export const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/;

export function validateName(name) {
  if (!name?.trim()) return 'Name is required';
  if (name.trim().length < 20) return 'Name must be at least 20 characters';
  if (name.trim().length > 60) return 'Name must be maximum 60 characters';
  return '';
}

export function validateEmail(email) {
  if (!email?.trim()) return 'Email is required';
  if (!/^\S+@\S+\.\S+$/.test(email)) return 'Enter valid email address';
  return '';
}

export function validateAddress(address) {
  if (!address?.trim()) return 'Address is required';
  if (address.trim().length > 400) return 'Address must be maximum 400 characters';
  return '';
}

export function validatePassword(password) {
  if (!passwordRegex.test(password || '')) {
    return 'Password must be 8-16 characters with one uppercase and one special character';
  }
  return '';
}

export function getApiError(error) {
  return error.response?.data?.message || error.message || 'Something went wrong';
}
