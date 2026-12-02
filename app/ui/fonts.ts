// Chapter 3: Fonts are loaded via next/font, which self-hosts them and prevents layout shift.

import { Inter, Lusitana } from 'next/font/google';
 
export const inter = Inter({ subsets: ['latin'] });
// Chapter 3: Secondary font for headings and the logo, with regular and bold weights.
export const lusitana = Lusitana({
  weight: ['400', '700'],
  subsets: ['latin'],
});