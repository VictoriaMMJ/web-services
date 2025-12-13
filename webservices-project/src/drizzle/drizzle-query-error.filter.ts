// src/drizzle/drizzle-query-error.filter.ts
import type { ExceptionFilter } from '@nestjs/common';
import { Catch, ConflictException, NotFoundException } from '@nestjs/common';
import { DrizzleQueryError } from 'drizzle-orm';

@Catch(DrizzleQueryError)
export class DrizzleQueryErrorFilter implements ExceptionFilter {
  catch(error: DrizzleQueryError) {
    // 👇 1
    if (!error.cause || !('code' in error.cause)) {
      throw new Error(error.message || 'Unknown database error');
    }

    // 👇 2
    const {
      cause: { code, message },
    } = error;

    // 👇 3
    switch (code) {
      case 'ER_DUP_ENTRY':
        if (message.includes('idx_username_unique')) {
          throw new ConflictException('A user with this name already exists');
        } else if (message.includes('idx_email_unique')) {
          throw new ConflictException(
            'There is already a user with this email address',
          );
        } else {
          throw new ConflictException('This item already exists');
        }
      case 'ER_NO_REFERENCED_ROW_2':
        if (message.includes('personages_user_id')) {
          throw new NotFoundException('No user with this id exists');
        } else if (message.includes('personages_verhaam_id')) {
          throw new NotFoundException('No story with this id exists');
        } else if (message.includes('verhalen_maker_id')) {
          throw new NotFoundException('No user with this id exists');
        } else if (message.includes('locaties_verhaal_id')) {
          throw new NotFoundException('No story with this id exists');
        } else if (message.includes('posts_locatie_id')) {
          throw new NotFoundException('No location with this id exists');
        } else if (message.includes('posts_personage_id')) {
          throw new NotFoundException('No character with this id exists');
        } else if (message.includes('personageRelaties_van_personage_id')) {
          throw new NotFoundException('No character with this id exists');
        } else if (message.includes('personageRelaties_naar_personage_id')) {
          throw new NotFoundException('No character with this id exists');
        }
        break;
    }

    throw error;
  }
}
