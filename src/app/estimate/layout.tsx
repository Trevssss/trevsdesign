import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Estimate', description: 'Build a scoped estimate for your project in minutes.' };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }