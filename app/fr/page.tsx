import type { Metadata } from 'next';
import Site from '../../components/site';

export const metadata: Metadata = {
  title: 'VZZ Logistics | Camions bennes au Cameroun',
  description: 'Demandez un camion benne pour le sable, le gravier, la pierre concassée, la terre et les matériaux de construction à travers le Cameroun.',
  alternates: { canonical: '/fr/', languages: { en: '/', fr: '/fr/', 'x-default': '/' } },
  openGraph: {
    title: 'VZZ Logistics — Faire avancer votre projet',
    description: 'Transport par camion benne et matériaux de construction au Cameroun.',
  },
};

export default function FrenchHome() {
  return <Site language="fr" />;
}
