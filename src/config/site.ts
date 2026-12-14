/**
 * Single source of truth for personal details and links.
 * Change a value here and it updates everywhere on the site.
 */
export const SITE = {
  name: 'Emre Akdağ',
  shortName: 'Emre',
  email: 'emreakdag278@gmail.com',
  university: 'Abdullah Gül University',
  department: 'Computer Engineering',
  // TODO(Emre): paste the exact URL from your LinkedIn profile (Türkçe karakter olmadan)
  linkedin: 'https://www.linkedin.com/in/emreakdağ',
  github: 'https://github.com/EmreA3810',
  instagram: 'https://www.instagram.com/emreakdag_41/',
  // Set to a file in /public (e.g. '/Emre_Akdag_CV.pdf') to show the Resume buttons.
  resumeUrl: '' as string,
} as const;
