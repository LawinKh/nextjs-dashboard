import '@/app/ui/global.css'; // Chapter 2: Applies the global styles to the whole app through the root layout. (Fig. 2)

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
