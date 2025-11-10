export function jsonStringConverter(data: any[]): string {
  return JSON.stringify(data, (key, value) => {
    if (typeof value === 'object' && value !== null) {
      return value;
    }
    return value;
  });
}
