import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import {
  CreatePersonageRequestDto,
  PersonageDetailResponseDto,
  PersonageListResponseDto,
  UpdatePersonageRequestDto,
} from './personage.dto';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import { personages } from '../drizzle/schema';
import { and, eq } from 'drizzle-orm';
import { UploadService } from '../upload/upload.service';
import { Role } from '../auth/roles';

@Injectable()
export class PersonageService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
    private readonly uploadService: UploadService,
  ) { }
  async getAll(): Promise<PersonageListResponseDto> {
    const items = await this.db.query.personages.findMany({
      columns: {
        id: true,
        firstName: true,
        lastName: true,
        foto: true,
        bio: true,
      },
      with: {
        gebruiker: {
          columns: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
        verhaal: true,
      },
    });
    return { items };
  }

  async getById(id: number): Promise<PersonageDetailResponseDto> {
    const personage = await this.db.query.personages.findFirst({
      columns: {
        id: true,
        firstName: true,
        lastName: true,
        foto: true,
        bio: true,
      },
      where: eq(personages.id, id),
      with: {
        gebruiker: {
          columns: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
        verhaal: true,
      },
    });

    if (!personage) {
      throw new NotFoundException('Er bestaat geen personage met deze id');
    }
    return personage;
  }

  async create(
    dto: CreatePersonageRequestDto,
    currentUser: number,
  ): Promise<PersonageDetailResponseDto> {
    const [newPersonage] = await this.db
      .insert(personages)
      .values({ ...dto, userId: currentUser })
      .$returningId();

    return this.getById(newPersonage.id);
  }
  async updateById(
    id: number,
    { firstName, lastName, foto, bio, verhaalId }: UpdatePersonageRequestDto,
    currentUser: number,
    roles: string[],
  ): Promise<PersonageDetailResponseDto> {
    // Get the old personage to retrieve the old foto filename
    const oldPersonage = await this.getById(id);

    const isAdmin = roles.includes(Role.ADMIN);
    if (!isAdmin && oldPersonage.gebruiker.id !== currentUser) {
      throw new ForbiddenException(
        'Je hebt geen toestemming om dit personage bij te werken',
      );
    }

    if (foto && oldPersonage.foto) {
      await this.uploadService.replaceFile(
        foto,
        oldPersonage.foto,
        './uploads/personages',
      );
    }
    await this.db
      .update(personages)
      .set({ firstName, lastName, foto, bio, verhaalId })
      .where(eq(personages.id, id));

    // If a new foto is provided, delete the old one

    return this.getById(id);
  }

  async deleteById(id: number, userId: number, roles: string[]): Promise<void> {
    const whereCondition = roles.includes(Role.ADMIN)
      ? eq(personages.id, id)
      : and(eq(personages.id, id), eq(personages.userId, userId));
    const [verwijderd] = await this.db.delete(personages).where(whereCondition);
    if (verwijderd.affectedRows === 0) {
      throw new NotFoundException('Er bestaat geen personage met deze id');
    }
  }

  async getPersonagesByVerhaalId(
    id: number,
  ): Promise<PersonageListResponseDto> {
    const items = await this.db.query.personages.findMany({
      columns: {
        id: true,
        firstName: true,
        lastName: true,
        foto: true,
        bio: true,
      },
      where: eq(personages.verhaalId, id),
      with: {
        gebruiker: {
          columns: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
        verhaal: true,
      },
    });
    return { items };
  }
}
