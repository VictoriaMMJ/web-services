import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join } from 'path';

export interface UploadConfig {
  destination: string;
  allowedMimes?: string[];
}

@Injectable()
export class UploadService {
  async replaceFile(
    oldFilename: string | null | undefined,
    destination: string,
  ): Promise<void> {
    if (oldFilename) {
      const oldPath = join(process.cwd(), destination, oldFilename);
      await fs.unlink(oldPath);
    }
  }

  /**
   * Validate file against config
   */
  validateFile(
    file: Express.Multer.File | undefined,
    config: UploadConfig,
  ): { valid: boolean; error?: string } {
    if (!file) {
      return { valid: false, error: 'No file provided' };
    }

    if (config.allowedMimes && !config.allowedMimes.includes(file.mimetype)) {
      return {
        valid: false,
        error: `Invalid file type. Allowed: ${config.allowedMimes.join(', ')}`,
      };
    }
    return { valid: true };
  }
}
