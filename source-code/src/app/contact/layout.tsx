import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact — AEV Studios · Start Your Project',
  description:
    'Get in touch with AEV Studios to build custom websites, AI automation workflows, and scalable digital growth systems.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
