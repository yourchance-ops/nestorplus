/**
 * Strips diacritics and characters the backend rejects (Identity allows
 * only letters, digits and `.` `-` `_` `+` `@`), so keyboard autocorrect
 * can't turn "jiri" into an unusable name. Applied at both register and login.
 */
export function normalizeUsername(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9._+@-]/g, '')
}
