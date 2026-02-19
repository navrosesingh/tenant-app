import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class TenantContextMiddleware implements NestMiddleware {
  use(req: any, _res: any, next: () => void) {
    req.tenantId = req.headers['x-organization-id'] || req.user?.organizationId;
    next();
  }
}
