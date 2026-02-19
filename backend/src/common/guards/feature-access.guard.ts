import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class FeatureAccessGuard implements CanActivate {
  constructor(private readonly requiredFeature: string) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const features: string[] = request.subscription?.features ?? [];
    return features.includes(this.requiredFeature);
  }
}
