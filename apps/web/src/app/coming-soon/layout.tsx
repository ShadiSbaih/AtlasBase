import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Roadmap & Preview',
  description: 'Upcoming features and developer tools across the AtlasBase cloud.',
};

export default function ComingSoonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
