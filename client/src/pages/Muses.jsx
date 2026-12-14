import { Helmet } from 'react-helmet-async';
import { getMuses } from '@/lib/api';
import { useFetch } from '@/hooks/useFetch';
import MusesListSection from '@/components/MusesListSection';

export default function Muses() {
  const { data: muses, loading } = useFetch(() => getMuses(), [], []);
  return (
    <>
      <Helmet>
        <title>Muses — Venusescort</title>
        <meta name="description" content="Creation is erotic. Eroticism is deliberate. A Muse holds both." />
      </Helmet>
      <MusesListSection muses={muses} loading={loading} />
    </>
  );
}
