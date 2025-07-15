import { z } from 'zod';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
];

export const qrCodeFileSchema = z.object({
  file: z
    .instanceof(File)
    .refine((file) => file.size > 0, 'Please select a file.')
    .refine(
      (file) => file.size <= MAX_FILE_SIZE,
      'File size must be less than 5MB',
    )
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
      'Only JPEG, PNG, GIF, and WebP images are supported',
    ),
});
