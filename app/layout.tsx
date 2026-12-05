import '@/app/ui/global.css'; // Chapter 2: Applies the global styles to the whole app through the root layout. (Fig. 2)
import { inter } from '@/app/ui/fonts'; // Chapter 3: Primary font
import { Metadata } from 'next';

// Chapter 15: Default title, title template and description for every page.
export const metadata: Metadata = {
  title: {
    template: '%s | Acme Dashboard',
    default: 'Acme Dashboard',
  },
  description: 'The official Next.js Learn Dashboard built with App Router.',
  metadataBase: new URL('https://nextjs-dashboard-nine-gamma-51.vercel.app'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Chapter 3: Applied Inter to the body so every route uses it; antialiased smooths the text. */}
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}