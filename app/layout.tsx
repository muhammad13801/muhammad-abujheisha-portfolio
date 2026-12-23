import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Muhammad Rawhi AbuJheisha | Full-Stack Developer',
  description: 'Portfolio of Muhammad Rawhi AbuJheisha — Full-Stack Mobile & Web Developer building complete digital products.',
  metadataBase: new URL('https://muhammad-abujheisha.vercel.app'),
  openGraph: { title: 'Muhammad Rawhi AbuJheisha | Full-Stack Developer', description: 'Building useful digital products from interface to deployment.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
