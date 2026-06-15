import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'MyPortal',
  description: 'MyPortal - Төрийн үйлчилгээ, мэдээллийг нэг дороос',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mn">
      <body className="overscroll-none font-sans">{children}</body>
    </html>
  );
}
