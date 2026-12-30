import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Notes', description: 'Practical design guidance for Nigerian businesses.' };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }