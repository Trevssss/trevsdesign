import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Admin', description: 'Studio admin.' };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }