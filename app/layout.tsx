import '@/app/ui/global.css'; // Chapter 2: Applies the global styles to the whole app through the root layout. (Fig. 2)
import { inter } from '@/app/ui/fonts'; // Chapter 3: Primary font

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
