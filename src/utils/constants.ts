
export const JOB_TYPES = {
  full_time: 'Full Time',
  part_time: 'Part Time',
  contract: 'Contract',
  internship: 'Internship'
} as const;

export const BUSINESS_CATEGORIES = [
  'Restaurant',
  'Hotel',
  'Tour Guide',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Services'
] as const;

export const CULTURAL_CATEGORIES = [
  'Temple',
  'Historical Site',
  'Museum',
  'Cultural Center',
  'Traditional Market',
  'Natural Site'
] as const;

export const CURRENCY = 'THB';
export const PHONE_REGEX = /^[0-9]{10}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
