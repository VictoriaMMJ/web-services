import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join } from 'path';

export interface UploadConfig {
  destination: string;
  allowedMimes?: string[];
  maxFileSize?: number; // in bytes
}

@Injectable()
export class UploadService {
  /**
   * Delete a file from disk if it exists
   */
  async deleteFile(filepath: string): Promise<void> {
    try {
      await fs.unlink(filepath);
    } catch (error) {
      // File doesn't exist, silently ignore
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw error;
      }
    }
  }

  /**
   * Delete old file when updating (optional)
   */
  async replaceFile(
    newFilename: string,
    oldFilename: string | null | undefined,
    destination: string,
  ): Promise<void> {
    if (oldFilename) {
      const oldPath = join(process.cwd(), destination, oldFilename);
      await this.deleteFile(oldPath);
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

    if (config.maxFileSize && file.size > config.maxFileSize) {
      return {
        valid: false,
        error: `File too large. Max size: ${(config.maxFileSize / 1024 / 1024).toFixed(2)}MB`,
      };
    }

    return { valid: true };
  }
}
