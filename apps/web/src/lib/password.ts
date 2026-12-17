/** Reglas de contraseña de la app (cambio / registro futuro). */
const MIN_LENGTH = 6;
const HAS_LETTER = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/;
const HAS_DIGIT = /\d/;

export type PasswordValidation =
  | { ok: true }
  | { ok: false; reason: 'tooShort' | 'needLetter' | 'needDigit' | 'mismatch' };

export function validatePassword(password: string): PasswordValidation {
  if (password.length < MIN_LENGTH) {
    return { ok: false, reason: 'tooShort' };
  }
  if (!HAS_LETTER.test(password)) {
    return { ok: false, reason: 'needLetter' };
  }
  if (!HAS_DIGIT.test(password)) {
    return { ok: false, reason: 'needDigit' };
  }
  return { ok: true };
}

export function validatePasswordChange(
  password: string,
  confirm: string,
): PasswordValidation {
  if (password !== confirm) {
    return { ok: false, reason: 'mismatch' };
  }
  return validatePassword(password);
}

export const PASSWORD_MIN_LENGTH = MIN_LENGTH;
