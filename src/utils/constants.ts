export const COLORS = ['Yellow', 'Rose', 'White', 'Black'];
export const CARATS = ['10k', '14k', '18k', '22k'];

export const DEFAULT_CATEGORIES = [
  'Ring',
  'Bracelets',
  'Bangles',
  'Neckless',
  'Chain',
  'Earrings',
  'Pendents',
  'Mangalsutra'
];

export const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`;
export const CLOUDINARY_UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

