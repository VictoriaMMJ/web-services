import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import {
  createLocatieRequestDto,
  LocatieDetailResponseDto,
} from './locatie.dto';
import { locaties, verhalen } from '../drizzle/schema';
import { and, eq } from 'drizzle-orm';
import { Role } from '../auth/roles';

@Injectable()
export class LocatieService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) { }
  async getById(id: number): Promise<LocatieDetailResponseDto> {
    const locatie = await this.db.query.locaties.findFirst({
      columns: {
        id: true,
        naam: true,
        beschrijving: true,
      },
      where: eq(locaties.id, id),
      with: {
        verhaal: true,
      },
    });
    if (!locatie) {
      throw new NotFoundException('Er bestaat geen locatie met deze id');
    }
    return locatie;
  }

  async create(
    dto: createLocatieRequestDto,
    currentUser: number,
    roles: string[],
  ): Promise<LocatieDetailResponseDto> {
    // Check if the verhaal belongs to the current user
    const verhaal = await this.db.query.verhalen.findFirst({
      where: eq(verhalen.id, dto.verhaalId),
    });
    if (
      !verhaal ||
      (!roles.includes(Role.ADMIN) && verhaal.makerId !== currentUser)
    ) {
      throw new ForbiddenException(
        'Je hebt geen toestemming om een locatie aan te maken voor dit verhaal',
      );
    }

    const [newLocatie] = await this.db
      .insert(locaties)
      .values(dto)
      .$returningId();
    return this.getById(newLocatie.id);
  }

  async updateById(
    id: number,
    { naam, beschrijving, verhaalId }: createLocatieRequestDto,
    currentUser: number,
    roles: string[],
  ): Promise<LocatieDetailResponseDto> {
    // Check if the verhaal belongs to the current user
    const verhaal = await this.db.query.verhalen.findFirst({
      where: eq(verhalen.id, verhaalId),
    });
    if (
      !verhaal ||
      (!roles.includes(Role.ADMIN) && verhaal.makerId !== currentUser)
    ) {
      throw new ForbiddenException(
        'Je hebt geen toestemming om deze locatie bij te werken',
      );
    }

    await this.db
      .update(locaties)
      .set({ naam, beschrijving })
      .where(and(eq(locaties.id, id), eq(locaties.verhaalId, verhaalId)));
    return this.getById(id);
  }

  async deleteById(
    id: number,
    currentUser: number,
    roles: string[],
  ): Promise<void> {
    // First, get the locatie to check the verhaal
    const locatie = await this.db.query.locaties.findFirst({
      where: eq(locaties.id, id),
    });
    if (!locatie) {
      throw new NotFoundException('Er bestaat geen locatie met deze id');
    }

    // Check if the verhaal belongs to the current user
    const verhaal = await this.db.query.verhalen.findFirst({
      where: eq(verhalen.id, locatie.verhaalId),
    });
    if (
      !verhaal ||
      (!roles.includes(Role.ADMIN) && verhaal.makerId !== currentUser)
    ) {
      throw new ForbiddenException(
        'Je hebt geen toestemming om deze locatie te verwijderen',
      );
    }

    const [verwijderd] = await this.db
      .delete(locaties)
      .where(eq(locaties.id, id));
    if (verwijderd.affectedRows === 0) {
      throw new NotFoundException('Er bestaat geen locatie met deze id');
    }
  }
}
