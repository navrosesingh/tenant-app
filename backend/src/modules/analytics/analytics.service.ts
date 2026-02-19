export class AnalyticsService {
  calculateOccupancyRate(occupiedUnits: number, totalUnits: number): number {
    if (totalUnits === 0) return 0;
    return Number(((occupiedUnits / totalUnits) * 100).toFixed(2));
  }

  calculateCollectionRate(collected: number, expected: number): number {
    if (expected === 0) return 0;
    return Number(((collected / expected) * 100).toFixed(2));
  }
}
