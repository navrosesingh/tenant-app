export type PlanLimits = {
  maxUnits: number;
  analytics: boolean;
  community: boolean;
  aiTriage: boolean;
  prioritySupport: boolean;
};

export const PLAN_LIMITS: Record<string, PlanLimits> = {
  STARTER: { maxUnits: 20, analytics: false, community: false, aiTriage: false, prioritySupport: false },
  GROWTH: { maxUnits: 200, analytics: true, community: true, aiTriage: false, prioritySupport: false },
  ENTERPRISE: { maxUnits: Number.MAX_SAFE_INTEGER, analytics: true, community: true, aiTriage: true, prioritySupport: true },
};

export class SubscriptionService {
  hasFeature(plan: keyof typeof PLAN_LIMITS, feature: keyof Omit<PlanLimits, 'maxUnits'>): boolean {
    return PLAN_LIMITS[plan][feature] as boolean;
  }
}
