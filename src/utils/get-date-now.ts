export function getDateNow() {
  return new Date().toISOString().split('T')[0];
}
