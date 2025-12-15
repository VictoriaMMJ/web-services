import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import {
  CreatePersonageRequestDto,
  PersonageDetailResponseDto,
  PersonageListResponseDto,
  RelatieListResponseDto,
  RelatieResponseDto,
  UpdatePersonageRequestDto,
} from './personage.dto';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import { personageRelaties, personages } from '../drizzle/schema';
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
  async getAll(
  ): Promise<PersonageListResponseDto> {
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
    const isAdmin = roles.includes(Role.ADMIN);
    if (!isAdmin && id !== currentUser) {
      throw new ForbiddenException(
        'Je hebt geen toestemming om dit personage bij te werken',
      );
    }
    const oldPersonage = await this.getById(id);
    if (foto && oldPersonage.foto) {
      await this.uploadService.replaceFile(
        oldPersonage.foto,
        './uploads/personages',
      ); // we moeten de oude foto vervangen in uploads/personages. Als we dit niet doen, blijven er foto's die niet gebruikt zijn in uploads
    }
    await this.db
      .update(personages)
      .set({ firstName, lastName, foto, bio, verhaalId })
      .where(eq(personages.id, id));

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

  async getRelatiesFromPersonageID(
    personageId: number,
  ): Promise<RelatieListResponseDto> {
    const items = await this.db
      .select({
        vanPersonageId: personageRelaties.vanPersonageId,
        naarPersonageId: personageRelaties.naarPersonageId,
        relatieType: personageRelaties.relatieType,
      })
      .from(personageRelaties)
      .where(eq(personageRelaties.vanPersonageId, personageId));

    return { items };
  }

  async addRelation(
    vanId: number,
    naarId: number,
    relatieType: 'vijanden' | 'ouder' | 'siblings' | 'kind' | 'vrienden' | null,
  ): Promise<RelatieListResponseDto> {
    // Verify both personages exist
    const vanPersonage = await this.db.query.personages.findFirst({
      where: eq(personages.id, vanId),
    });
    const naarPersonage = await this.db.query.personages.findFirst({
      where: eq(personages.id, naarId),
    });

    if (!vanPersonage || !naarPersonage) {
      throw new NotFoundException('Een of beide personages bestaan niet');
    }

    await this.db.insert(personageRelaties).values({
      vanPersonageId: vanId,
      naarPersonageId: naarId,
      relatieType: relatieType,
    });

    return this.getRelatiesFromPersonageID(vanId);
  }

  async deleteRelation(
    vanId: number,
    naarId: number,
  ): Promise<RelatieListResponseDto> {
    const [verwijderd] = await this.db
      .delete(personageRelaties)
      .where(
        and(
          eq(personageRelaties.vanPersonageId, vanId),
          eq(personageRelaties.naarPersonageId, naarId),
        ),
      );

    if (verwijderd.affectedRows === 0) {
      throw new NotFoundException('Relatie bestaat niet');
    }

    return this.getRelatiesFromPersonageID(vanId);
  }

  async updateRelation(
    vanId: number,
    naarId: number,
    relatieType: 'vijanden' | 'ouder' | 'siblings' | 'kind' | 'vrienden' | null,
  ): Promise<RelatieResponseDto> {
    await this.db
      .update(personageRelaties)
      .set({ relatieType })
      .where(
        and(
          eq(personageRelaties.vanPersonageId, vanId),
          eq(personageRelaties.naarPersonageId, naarId),
        ),
      );

    const updated = await this.db
      .select()
      .from(personageRelaties)
      .where(
        and(
          eq(personageRelaties.vanPersonageId, vanId),
          eq(personageRelaties.naarPersonageId, naarId),
        ),
      );

    if (!updated.length) {
      throw new NotFoundException('Relatie bestaat niet');
    }

    return {
      vanPersonageId: updated[0].vanPersonageId,
      naarPersonageId: updated[0].naarPersonageId,
      relatieType: updated[0].relatieType,
    };
  }
}
