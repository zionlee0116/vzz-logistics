import type { Metadata } from 'next';
import Site from '../components/site';

export const metadata: Metadata = {
  alternates: { canonical: '/', languages: { en: '/', fr: '/fr/', 'x-default': '/' } },
};

export default function Home() {
  return <Site language="en" />;
}
