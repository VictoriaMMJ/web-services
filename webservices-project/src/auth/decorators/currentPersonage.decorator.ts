import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const CurrentPersonage = createParamDecorator(
  (_: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user ?? {};
    const activePersonageId = user.personageId;
    return activePersonageId ? { id: Number(activePersonageId) } : null;
  },
);
