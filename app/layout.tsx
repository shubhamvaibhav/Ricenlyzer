import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Ricenlyzer — Rice plant health, clearer', description: 'A practical first look at rice crop health, powered by image analysis and agronomy guidance.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
