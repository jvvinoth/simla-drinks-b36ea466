import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'Simla Drinks - Refreshingly Crafted, Authentically Indian',
  description: 'Premium handcrafted sodas made with authentic Indian flavors, delivering refreshment to your doorstep in Mannargudi. Orange Soda, Paneer Soda, Lime Soda, and Ginger Soda available for home delivery and bulk orders.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
