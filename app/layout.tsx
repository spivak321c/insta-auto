import type {Metadata} from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css'; // Global styles

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'InstaDM Automator | Turn Messages Into Sales',
  description: 'Stop losing customers because you reply late. Automate your Instagram DMs and turn messages into daily sales.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#0A0A0A] text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
