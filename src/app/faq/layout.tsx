import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'FAQ', description: 'Common questions about working with Trevs Design.' };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }