import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Role } from '../../auth/roles';

@Injectable()
export class CheckUserAccessGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    // 👇 1
    if (!request.user) {
      throw new UnauthorizedException('You need to be signed in');
    }

    const { id: userId, roles } = request.user;
    const id = request.params.id;

    // 👇 2
    if (id !== 'me' && id !== String(userId) && !roles.includes(Role.ADMIN)) {
      throw new ForbiddenException('No gebruiker with this id exists');
    }

    return true;
  }
}
