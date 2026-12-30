import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Book a call', description: 'Book a paid 30-minute creative consultation with Trevs Design.' };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }