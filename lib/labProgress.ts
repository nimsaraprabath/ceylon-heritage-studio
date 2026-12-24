export function activityStorageKey(id: string) {
  return 'heritage-activities-' + id;
}

export function readCompletedActivities(id: string, count: number): number[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(activityStorageKey(id)) ?? '[]');
    return Array.isArray(stored)
      ? [...new Set(stored.filter((value): value is number => Number.isInteger(value) && value >= 0 && value < count))]
      : [];
  } catch {
    return [];
  }
}
