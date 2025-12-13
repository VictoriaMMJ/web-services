import { Injectable, NotFoundException } from '@nestjs/common';
import { RelatieListResponseDto, RelatieResponseDto } from './personage.dto';
import {
  type DatabaseProvider,
  InjectDrizzle,
} from '../drizzle/drizzle.provider';
import { personageRelaties, personages } from '../drizzle/schema';
import { and, eq } from 'drizzle-orm';

@Injectable()
export class RelatieService {
  constructor(
    @InjectDrizzle()
    private readonly db: DatabaseProvider,
  ) {}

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
