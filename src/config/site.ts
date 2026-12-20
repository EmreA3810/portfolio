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
  linkedin: 'https://www.linkedin.com/in/emreakdağ',
  github: 'https://github.com/EmreA3810',
  instagram: 'https://www.instagram.com/emreakdag_41/',
  /** Web3Forms access key for the contact form. It is a public key by design: it can only send mail to the address it was created for. */
  web3formsKey: 'a55e4a68-d34a-4733-aac5-8aa28fe48a70',
} as const;
