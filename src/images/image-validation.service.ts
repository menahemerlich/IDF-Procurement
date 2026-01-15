import { Injectable } from '@nestjs/common';

@Injectable()
export class ImageValidationService {
  validate(itemId: string, file?: Express.Multer.File) {
    if (!file) {
      return {
        itemId,
        isValid: false,
        reason: 'Invalid file type',
      };
    }

    if (file.mimetype !== 'image/png') {
      return {
        itemId,
        isValid: false,
        reason: 'Invalid file type',
      };
    }

    const maxSize = 250 * 1024 * 1024; // 250MB
    if (file.size > maxSize) {
      return {
        itemId,
        isValid: false,
        reason: 'File is too large',
      };
    }

    return {
      itemId,
      isValid: true,
      reason: null,
    };
  }
}
